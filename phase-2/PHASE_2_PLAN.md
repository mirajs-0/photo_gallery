# MJ Photography - Phase 2 Implementation Plan

## Project Overview
Convert the static HTML/CSS photography portfolio website to a modern React application with backend API integration, database management, and interactive features.

---

## Phase 1 Analysis

### Current Structure
- **Pages**: Home, Info, Gallery, Services, Contact
- **Styling**: Custom CSS with Font Awesome icons
- **Features**: Static gallery, contact form, service cards
- **Images**: Organized by category (landscape, nature, portrait, events)
- **Layout**: Responsive navigation header, hero sections, grid layouts

### Key Components to Migrate
1. **Navigation/Header** - Logo + navbar with active states
2. **Hero Sections** - Background images with text overlays
3. **Gallery Grids** - Image cards with links
4. **Service Cards** - Styled cards with descriptions
5. **Contact Form** - Email, name, subject, message fields
6. **Footer** - Social links and copyright
7. **Featured Works** - Category-based image previews

---

## Phase 2 Requirements & Implementation Plan

### 1. React Setup with Vite

**Tasks:**
- [ ] Initialize Vite React project
- [ ] Install dependencies: React Router, Axios, React Icons
- [ ] Set up project folder structure
- [ ] Configure environment variables for API endpoints
- [ ] Remove all static HTML files

**Structure:**
```
src/
├── components/
│   ├── common/
│   ├── pages/
│   └── interactive/
├── pages/
├── styles/
├── services/
└── App.jsx
```

---

### 2. Reusable Components (Required: Min 3)

#### ✅ Component 1: Navigation (Header)
- **Props**: `currentPage`, `onNavigate`
- **Features**: Active link highlighting, responsive design, logo
- **Reusable**: Used on all pages
- **Usage**: Main navigation across entire app

#### ✅ Component 2: ImageCard
- **Props**: `image`, `title`, `category`, `onClick`
- **Features**: Image display, hover effects, category badge
- **Reusable**: Gallery, featured works, service cards sections
- **Usage**: Multiple places - homepage featured, gallery grids, service showcase

#### ✅ Component 3: Button
- **Props**: `text`, `variant`, `size`, `onClick`, `href`
- **Features**: Primary/secondary/tertiary variants, different sizes
- **Reusable**: CTA buttons, form submission, navigation
- **Usage**: Throughout entire application

#### ✅ Component 4: HeroSection
- **Props**: `backgroundImage`, `title`, `subtitle`, `description`, `buttons`
- **Features**: Background overlay, text positioning
- **Reusable**: Home, contact, services, gallery pages
- **Usage**: Header sections across multiple pages

#### ✅ Component 5: Card
- **Props**: `title`, `content`, `image`, `children`
- **Features**: Generic card wrapper, flexible content
- **Reusable**: Service cards, info cards, testimonials
- **Usage**: Styling consistent cards across app

---

### 3. Interactive Components (Required: Min 2)

#### ✅ Interactive Component 1: ContactForm
- **Features**:
  - Form validation (name, email required; email format validation)
  - State management: `formData`, `errors`, `submitted`
  - Real-time input handling with `onChange`
  - Submit handler with API call
  - Error/success feedback messages
  - Reset form on successful submission
- **User Interaction**: Type, validate, submit form data to backend
- **API Integration**: POST to `/api/contact/messages`

#### ✅ Interactive Component 2: GalleryFilter
- **Features**:
  - Category filtering (All, Landscape, Nature, Portrait, Events)
  - State: `selectedCategory`, `filteredImages`
  - Real-time filtering on button click
  - Display image count per category
  - Sort options (newest, popular, title)
- **User Interaction**: Click category buttons to filter, select sorting
- **API Integration**: GET `/api/gallery/images?category=X&sort=Y`

#### ✅ Interactive Component 3: ImageUpload
- **Features**:
  - Drag-and-drop file upload
  - File preview before upload
  - Progress indicator
  - Error handling for file types/size
  - Success feedback
- **User Interaction**: Select or drag files, upload
- **API Integration**: POST `/api/images/upload` (multipart form data)

#### ✅ Interactive Component 4: ServiceBooking
- **Features**:
  - Select service type
  - Choose date (date picker)
  - Add package/options
  - Calculate price dynamically
  - Form submission with state management
- **User Interaction**: Select options, pick date, submit booking
- **API Integration**: POST `/api/bookings/create`

---

### 4. State & Props Management

**Strategy:**
- **Context API** for global state (user, theme, gallery data)
- **useState** for component-level state (form inputs, filters)
- **Props** for passing data and callbacks to reusable components
- **Custom Hooks** for shared logic (useForm, useFetch)

**Global State (Context):**
```javascript
- AuthContext: user, isAuthenticated
- GalleryContext: images, categories, filters
- ThemeContext: isDarkMode
```

**Component State Examples:**
```javascript
// ContactForm
const [formData, setFormData] = useState({...})
const [errors, setErrors] = useState({})

// GalleryFilter
const [selectedCategory, setSelectedCategory] = useState('all')
const [sortBy, setSortBy] = useState('newest')
```

---

### 5. React Router Setup

**Route Configuration:**
```javascript
/                    → Home
/info                → Info Page
/gallery             → Gallery (with filter)
/gallery/:category   → Gallery by category
/services            → Services
/services/:id        → Service Detail
/contact             → Contact Form
/admin               → Admin Dashboard (optional)
/portfolio/:id       → Portfolio/Project Detail
```

**Implementation:**
- Create separate route files for organization
- Use `<Link>` for navigation
- Use `useNavigate()` for programmatic navigation
- Implement not-found 404 page

---

### 6. Backend API Integration

**API Endpoints Required:**

#### Gallery/Images
- `GET /api/gallery/images` - Fetch all images
- `GET /api/gallery/images?category=X` - Filter by category
- `GET /api/gallery/images/:id` - Get image details
- `POST /api/images/upload` - Upload new image
- `GET /api/gallery/categories` - Get all categories

#### Services
- `GET /api/services` - Fetch all services
- `GET /api/services/:id` - Get service details
- `PUT /api/services/:id` - Update service (admin)

#### Contact/Messages
- `POST /api/contact/messages` - Submit contact form
- `GET /api/contact/messages` - Get all messages (admin)

#### Bookings
- `POST /api/bookings/create` - Create booking
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings/user/:userId` - Get user bookings

#### Comments/Reviews
- `POST /api/images/:id/comments` - Add comment to image
- `GET /api/images/:id/comments` - Get image comments
- `DELETE /api/comments/:id` - Delete comment

#### Admin
- `GET /api/admin/stats` - Get dashboard stats
- `PUT /api/images/:id` - Update image
- `DELETE /api/images/:id` - Delete image

**API Call Implementation:**
```javascript
// Using Axios in custom hook
const useFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}${endpoint}`)
      .then(res => setData(res.data))
      .catch(err => setError(err));
  }, [endpoint]);
  
  return { data, loading, error };
};
```

---

### 7. Database Design

**Database Tables (Minimum 5 + Join Table):**

#### Table 1: Users
```
users
├── user_id (PK)
├── username (UNIQUE)
├── email (UNIQUE)
├── password_hash
├── profile_image
├── bio
├── is_admin (BOOLEAN)
├── created_at
└── updated_at
```

#### Table 2: Images
```
images
├── image_id (PK)
├── user_id (FK → users)
├── category_id (FK → categories)
├── title
├── description
├── image_url
├── thumbnail_url
├── file_size
├── dimensions (width x height)
├── tags
├── featured (BOOLEAN)
├── view_count
├── likes_count
├── created_at
└── updated_at
```

#### Table 3: Categories
```
categories
├── category_id (PK)
├── name (Landscape, Nature, Portrait, Events, etc.)
├── slug (landscape, nature, portrait, etc.)
├── description
├── icon_url
├── display_order
└── created_at
```

#### Table 4: Services
```
services
├── service_id (PK)
├── name (Portrait Photography, Event Photography, etc.)
├── description
├── base_price
├── duration_hours
├── includes_text
├── image_url
├── is_active (BOOLEAN)
├── created_at
└── updated_at
```

#### Table 5: Bookings
```
bookings
├── booking_id (PK)
├── user_id (FK → users)
├── service_id (FK → services)
├── booking_date
├── event_date
├── location
├── notes
├── total_price
├── status (pending, confirmed, completed, cancelled)
├── created_at
└── updated_at
```

#### Table 6: ContactMessages
```
contact_messages
├── message_id (PK)
├── name
├── email
├── subject
├── message
├── phone (OPTIONAL)
├── is_read (BOOLEAN)
├── created_at
└── replied_at (NULLABLE)
```

#### Table 7: ImageComments (JOIN TABLE - Many-to-Many between Images & Users)
```
image_comments
├── comment_id (PK)
├── image_id (FK → images) [Many]
├── user_id (FK → users) [Many]
├── comment_text
├── rating (1-5 stars) (OPTIONAL)
├── helpful_count
├── is_approved (BOOLEAN)
├── created_at
└── updated_at
```

**Relationships:**
- Users → Images (1:M) - One user uploads many images
- Categories → Images (1:M) - One category has many images
- Users → Bookings (1:M) - One user has many bookings
- Services → Bookings (1:M) - One service has many bookings
- **Images ↔ Comments** (M:M via image_comments join table)
- Users → Comments (1:M) - One user writes many comments

---

### 8. Git Version Control

**Commit Strategy:**
- [ ] Initial project setup with Vite
- [ ] Create component structure and reusable components
- [ ] Implement React Router
- [ ] Build interactive components
- [ ] API integration setup
- [ ] Database models and migrations
- [ ] Backend API endpoints
- [ ] Error handling and validation
- [ ] Testing and refinement
- [ ] Deployment configuration

**Branch Strategy:**
```
main (production)
├── develop (development)
├── feature/react-migration
├── feature/gallery-filter
├── feature/contact-form
├── feature/backend-api
└── feature/database-setup
```

---

### 9. Implementation Checklist

#### Phase 2A: Frontend Setup
- [ ] Create Vite React project
- [ ] Install dependencies
- [ ] Set up folder structure
- [ ] Create reusable components (5)
- [ ] Set up React Router
- [ ] Migrate all pages from HTML
- [ ] Implement styling (copy CSS to modules)
- [ ] Create responsive layout

#### Phase 2B: Interactive Components
- [ ] ContactForm with validation
- [ ] GalleryFilter with state
- [ ] ImageUpload with drag-drop
- [ ] ServiceBooking interactive form
- [ ] Form error handling and feedback

#### Phase 2C: Backend Setup
- [ ] Choose backend stack (Node.js/Express, Python/Flask, etc.)
- [ ] Set up database (PostgreSQL, MySQL, MongoDB)
- [ ] Create database tables with relationships
- [ ] Implement API endpoints

#### Phase 2D: Integration & Testing
- [ ] Connect React to API
- [ ] Set up environment variables
- [ ] Test all API calls
- [ ] Error handling
- [ ] Loading states
- [ ] User feedback (toasts, modals)

#### Phase 2E: Finalization
- [ ] Code review and refactoring
- [ ] Performance optimization
- [ ] SEO considerations
- [ ] Documentation
- [ ] Deploy to GitHub Pages / hosting

---

## Database Schema Diagram

**Note:** Create a draw.io diagram showing:
- All 7 tables with columns
- Primary Keys (PK)
- Foreign Keys (FK)
- Relationships (1:M, M:M)
- Join table: image_comments
- Cardinality indicators

---

## Technology Stack

**Frontend:**
- React 18+
- Vite
- React Router v6
- Axios for API calls
- React Icons
- CSS Modules / Tailwind CSS

**Backend (Suggested):**
- Node.js + Express OR
- Python + Flask/Django
- PostgreSQL or MySQL

**Deployment:**
- Frontend: Vercel, Netlify
- Backend: Heroku, Railway, Render
- Database: PostgreSQL hosting (Render, Railway)
- GitHub repository for version control

---

## Submission Requirements

1. ✅ GitHub repository link (public)
2. ✅ No static HTML files - fully React-based
3. ✅ At least 5 reusable components
4. ✅ At least 4 interactive components
5. ✅ React Router for navigation
6. ✅ Backend API integration
7. ✅ Database with 7 tables (5 main + 1 join table)
8. ✅ Database schema diagram (draw.io screenshot)
9. ✅ Regular Git commits throughout
10. ✅ Live demo link (optional but recommended)

---

## Next Steps

1. Initialize React + Vite project
2. Set up folder structure and basic routing
3. Create reusable components
4. Build interactive components
5. Set up backend and database
6. Connect frontend to API
7. Test and refine
8. Deploy and submit

