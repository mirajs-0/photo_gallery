# MJ Photography Backend

Backend API for MJ Photography built with Node.js, Express, and Prisma.

## Quick Start

### Prerequisites
- Node.js v16+
- PostgreSQL 12+

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure PostgreSQL
# Create a PostgreSQL database named 'mj_photography'
# Update DATABASE_URL in .env file

# 3. Run database migrations
npm run db:migrate

# 4. Seed test data
npm run db:seed

# 5. Start development server
npm run dev
```

Server will be available at `http://localhost:5000`

## Available Scripts

```bash
npm run dev              # Start dev server with auto-reload
npm run start           # Start production server
npm run db:migrate      # Run Prisma migrations
npm run db:seed        # Populate database with test data
npm run db:studio      # Open Prisma Studio GUI
```

## Database Schema

The application uses 7 main tables:

- **Users** - Application users
- **Categories** - Image categories (Landscape, Nature, Portrait, Events)
- **Images** - Gallery images with metadata
- **Services** - Photography services offered
- **Bookings** - Service bookings from clients
- **ContactMessages** - Contact form submissions
- **ImageComments** - Comments on images (many-to-many join table)

## API Endpoints

### Gallery
- `GET /api/gallery/images` - List all images with optional filtering
- `GET /api/gallery/images/:id` - Get single image
- `GET /api/gallery/categories` - Get all categories

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get single service

### Bookings
- `POST /api/bookings/create` - Create new booking
- `GET /api/bookings/:id` - Get booking details

### Contact
- `POST /api/contact/messages` - Submit contact form
- `GET /api/contact/messages` - Get all messages (admin)

### Images
- `GET /api/images/:id/comments` - Get image comments
- `POST /api/images/:id/comments` - Add comment to image
- `POST /api/images/upload` - Upload new image (placeholder)

### Utility
- `GET /api/health` - Server health check

## Environment Variables

```
DATABASE_URL=postgresql://user:password@localhost:5432/mj_photography
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_here
UPLOAD_DIR=./uploads/images
MAX_FILE_SIZE=5242880
```

## Database Setup on Windows

### Using PostgreSQL Installer

```powershell
# 1. Download and install PostgreSQL from postgresql.org
# 2. Note the port (default 5432) and master password

# 3. Create database
psql -U postgres
# Enter master password when prompted

CREATE DATABASE mj_photography;
\l  # List databases to verify
\q  # Exit
```

### Connection String
```
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/mj_photography"
```

## Prisma Studio

Visual database management:

```bash
npm run db:studio
```

Opens interactive GUI at `http://localhost:5555`

## Testing Endpoints

Use Postman or curl to test:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all images
curl http://localhost:5000/api/gallery/images

# Get services
curl http://localhost:5000/api/services

# Create booking
curl -X POST http://localhost:5000/api/bookings/create \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": 1,
    "eventDate": "2025-12-20",
    "location": "Studio"
  }'
```
