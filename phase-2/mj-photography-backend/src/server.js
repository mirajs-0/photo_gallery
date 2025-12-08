require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Multer setup for image uploads
const uploadDir = path.join(__dirname, '..', 'uploads', 'images');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.test(ext)) cb(null, true);
    else cb(new Error('Only image files are allowed (jpg, jpeg, png, webp)'));
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// ==================== GALLERY ROUTES ====================

// Get all images with optional filtering
app.get('/api/gallery/images', async (req, res) => {
  try {
    const { category, sort } = req.query;
    
    let where = {};
    if (category && category !== 'all') {
      const cat = await prisma.category.findUnique({
        where: { slug: category }
      });
      if (cat) where.categoryId = cat.id;
    }

    let orderBy = { uploadedAt: 'desc' };
    if (sort === 'popular') orderBy = { likesCount: 'desc' };
    if (sort === 'title') orderBy = { title: 'asc' };

    const images = await prisma.image.findMany({
      where,
      orderBy,
      include: { category: true }
    });

    res.json(images);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch images' });
  }
});

// Get single image
app.get('/api/gallery/images/:id', async (req, res) => {
  try {
    const image = await prisma.image.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        category: true,
        comments: {
          include: { user: true }
        }
      }
    });

    if (!image) return res.status(404).json({ error: 'Image not found' });
    res.json(image);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch image' });
  }
});

// Get all categories
app.get('/api/gallery/categories', async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: { select: { images: true } }
      }
    });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// ==================== SERVICES ROUTES ====================

// Get all services
app.get('/api/services', async (req, res) => {
  try {
    const services = await prisma.service.findMany();
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Get single service
app.get('/api/services/:id', async (req, res) => {
  try {
    const service = await prisma.service.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// ==================== BOOKINGS ROUTES ====================

// Create booking
app.post('/api/bookings/create', async (req, res) => {
  try {
    const { userId, serviceId, eventDate, location, notes } = req.body;

    // Validate required fields
    if (!serviceId || !eventDate || !location) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get service for pricing
    const service = await prisma.service.findUnique({
      where: { id: parseInt(serviceId) }
    });

    if (!service) return res.status(404).json({ error: 'Service not found' });

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: userId || 1, // Use provided userId or default to 1
        serviceId: parseInt(serviceId),
        eventDate: new Date(eventDate),
        location,
        notes: notes || null,
        totalPrice: service.price,
        status: 'pending'
      },
      include: { service: true }
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Get booking by ID
app.get('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        user: true,
        service: true
      }
    });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

// ==================== CONTACT ROUTES ====================

// Create contact message
app.post('/api/contact/messages', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const contactMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
        status: 'unread'
      }
    });

    res.status(201).json(contactMessage);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create contact message' });
  }
});

// Get all contact messages
app.get('/api/contact/messages', async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// ==================== IMAGE COMMENTS ROUTES ====================

// Get comments for an image
app.get('/api/images/:id/comments', async (req, res) => {
  try {
    const comments = await prisma.imageComment.findMany({
      where: { imageId: parseInt(req.params.id) },
      include: { user: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// Create comment on image
app.post('/api/images/:id/comments', async (req, res) => {
  try {
    const { userId, comment, rating } = req.body;

    if (!userId || !comment) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const imageComment = await prisma.imageComment.create({
      data: {
        imageId: parseInt(req.params.id),
        userId,
        comment,
        rating: rating ? parseInt(rating) : null
      },
      include: { user: true }
    });

    res.status(201).json(imageComment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create comment' });
  }
});

// ==================== IMAGE UPLOAD ROUTES ====================

// Ensure upload directory exists
const fs = require('fs');
const imagesUploadDir = path.join(__dirname, '..', 'uploads', 'images');
if (!fs.existsSync(imagesUploadDir)) {
  fs.mkdirSync(imagesUploadDir, { recursive: true });
}

// Image upload: accepts `image` file field and optional `title`, `description`, `categorySlug`
app.post('/api/images/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const { title, description, categorySlug } = req.body;

    // Resolve category
    let category = null;
    if (categorySlug) {
      category = await prisma.category.findUnique({ where: { slug: categorySlug } });
    }
    if (!category) {
      // fallback to first category or create 'uncategorized'
      category = await prisma.category.findFirst();
      if (!category) {
        category = await prisma.category.create({ data: { name: 'Uncategorized', slug: 'uncategorized' } });
      }
    }

    const imageUrl = `/uploads/images/${req.file.filename}`;

    const image = await prisma.image.create({
      data: {
        title: title || req.file.originalname,
        description: description || null,
        url: imageUrl,
        categoryId: category.id
      },
    });

    res.status(201).json({ image, message: 'Image uploaded' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📝 API Health: http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  process.exit(0);
});
