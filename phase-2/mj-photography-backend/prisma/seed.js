const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create categories
  const landscape = await prisma.category.create({
    data: {
      name: 'Landscape',
      slug: 'landscape',
      description: 'Beautiful landscapes and scenic photography'
    }
  });

  const nature = await prisma.category.create({
    data: {
      name: 'Nature',
      slug: 'nature',
      description: 'Wildlife and nature photography'
    }
  });

  const portrait = await prisma.category.create({
    data: {
      name: 'Portrait',
      slug: 'portrait',
      description: 'Portrait and people photography'
    }
  });

  const events = await prisma.category.create({
    data: {
      name: 'Events',
      slug: 'events',
      description: 'Event photography and coverage'
    }
  });

  console.log('✅ Categories created');

  // Create images
  await prisma.image.create({
    data: {
      title: 'Mountain Peak at Sunset',
      description: 'A stunning mountain landscape at golden hour',
      url: '/images/landscape/mountain.jpg',
      categoryId: landscape.id,
      likesCount: 45
    }
  });

  await prisma.image.create({
    data: {
      title: 'Forest Stream',
      description: 'Peaceful forest stream flowing through green trees',
      url: '/images/nature/stream.jpg',
      categoryId: nature.id,
      likesCount: 38
    }
  });

  await prisma.image.create({
    data: {
      title: 'Professional Portrait',
      description: 'Studio portrait photography',
      url: '/images/portrait/studio.jpg',
      categoryId: portrait.id,
      likesCount: 52
    }
  });

  console.log('✅ Images created');

  // Create services
  const portraitService = await prisma.service.create({
    data: {
      title: 'Portrait Session',
      description: 'Professional portrait photography session (1-2 hours)',
      price: 250,
      duration: 120
    }
  });

  const eventService = await prisma.service.create({
    data: {
      title: 'Event Coverage',
      description: 'Full event photography coverage (up to 8 hours)',
      price: 500,
      duration: 480
    }
  });

  const landscapeService = await prisma.service.create({
    data: {
      title: 'Landscape Photography',
      description: 'Scenic landscape photography session',
      price: 300,
      duration: 240
    }
  });

  const weddingService = await prisma.service.create({
    data: {
      title: 'Wedding Photography',
      description: 'Complete wedding day coverage (10 hours)',
      price: 1200,
      duration: 600
    }
  });

  console.log('✅ Services created');

  // Create test user
  const user = await prisma.user.create({
    data: {
      email: 'client@example.com',
      password: 'hashed_password_here',
      name: 'John Client'
    }
  });

  console.log('✅ Test user created');

  // Create sample booking
  await prisma.booking.create({
    data: {
      userId: user.id,
      serviceId: portraitService.id,
      eventDate: new Date('2025-12-20'),
      location: 'Studio Downtown',
      notes: 'Prefer morning session',
      status: 'pending',
      totalPrice: 250
    }
  });

  console.log('✅ Sample booking created');

  // Create contact message
  await prisma.contactMessage.create({
    data: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Wedding Photography Inquiry',
      message: 'Hi, I am interested in your wedding photography services. Can we schedule a consultation?',
      status: 'unread'
    }
  });

  console.log('✅ Contact message created');

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch(e => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
