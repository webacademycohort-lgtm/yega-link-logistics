# YEGA LINK LOGISTICS - Complete Setup Guide

## Project Overview

YEGA LINK LOGISTICS is a comprehensive logistics management system with:

- [Done] **Frontend**: Modern, responsive web interface with professional icons
- [Done] **Backend**: Node.js/Express API server
- [Done] **Admin Dashboard**: Real-time management interface
- [Done] **Database**: Supabase (PostgreSQL)
- [Done] **Real-time Tracking**: Live shipment tracking system

---

## [Folder] Project Structure

```
yega-link-logistics/
├── index.html                    # Home page
├── booking.html                  # Booking form
├── tracking.html                 # Tracking page
├── about.html                    # About page
├── services.html                 # Services page
├── contact.html                  # Contact page
├── corporate.html                # Corporate page
├── testimonials.html             # Testimonials page
├── faq.html                      # FAQ page
├── 404.html                      # 404 page
│
├── assets/
│   ├── css/
│   │   ├── style.css            # Main styles
│   │   └── responsive.css       # Responsive design
│   ├── js/
│   │   ├── app.js               # Main app logic
│   │   ├── booking.js           # Booking form handler (UPDATED - API integration)
│   │   └── tracking.js          # Tracking system (UPDATED - API integration)
│   └── images/
│       └── [brand assets]
│
├── backend/                      # Backend API Server
│   ├── server.js                # Express server entry point
│   ├── package.json             # Dependencies
│   ├── .env.example             # Environment variables template
│   │
│   ├── config/
│   │   ├── supabase.js          # Supabase client initialization
│   │   └── database.js          # Database schema & configuration
│   │
│   ├── routes/
│   │   ├── bookings.js          # Booking endpoints
│   │   ├── shipments.js         # Shipment & tracking endpoints
│   │   └── admin.js             # Admin endpoints
│   │
│   ├── controllers/
│   │   ├── bookingController.js # Booking business logic
│   │   ├── shipmentController.js # Shipment business logic
│   │   └── adminController.js   # Admin logic
│   │
│   ├── models/
│   │   ├── Booking.js           # Booking model (DB operations)
│   │   └── Shipment.js          # Shipment model (DB operations)
│   │
│   ├── middleware/
│   │   └── auth.js              # Authentication & authorization
│   │
│   └── utils/
│       └── helpers.js           # Utility functions
│
└── admin/                        # Admin Dashboard
    └── dashboard/
        ├── package.json         # Dashboard dependencies
        └── public/
            ├── index.html       # Dashboard main page
            └── login.html       # Admin login page
```

---

## [Launch] Quick Start Guide

### Prerequisites

- Node.js (v16+)
- npm or yarn
- Supabase account (free tier available)
- Modern web browser

### Step 1: Supabase Setup

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up for free account
   - Create a new project

2. **Get Your Credentials**
   - Project URL: Find in Project Settings → API
   - Anon Key: Find in Project Settings → API
   - Service Role Key: Find in Project Settings → API

3. **Initialize Database Schema**
   - Go to SQL Editor in Supabase
   - Copy & paste the SQL from `backend/config/database.js`
   - Execute the SQL queries to create all tables

### Step 2: Backend Setup

1. **Navigate to Backend Directory**

   ```bash
   cd backend
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Create .env File**

   ```bash
   cp .env.example .env
   ```

4. **Configure Environment Variables**
   Edit `.env` with your values:

   ```
   PORT=5000
   NODE_ENV=development

   # Supabase
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

   # JWT
   JWT_SECRET=your-secure-jwt-secret-key
   JWT_EXPIRE=7d

   # Admin Credentials
   ADMIN_EMAIL=admin@yegalinklogistics.com
   ADMIN_PASSWORD=your-secure-password

   # CORS
   ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,https://yourdomain.com
   ```

5. **Start Backend Server**

   ```bash
   # Development mode with auto-reload
   npm run dev

   # OR Production mode
   npm start
   ```

   Server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. **No Installation Required**
   - Frontend is static HTML/CSS/JS
   - Update `API_BASE` in `assets/js/booking.js` and `assets/js/tracking.js`:

   ```javascript
   const API_BASE = 'http://localhost:5000/api';
   ```

2. **Open Frontend**
   - Open `index.html` in browser
   - Or use live server:
   ```bash
   npx live-server
   ```

### Step 4: Admin Dashboard Setup

1. **Navigate to Admin Dashboard**

   ```bash
   cd admin/dashboard
   npm install
   ```

2. **Start Admin Dashboard**

   ```bash
   npm run dev
   ```

3. **Access Admin Dashboard**
   - Open `http://localhost:5000/admin/dashboard/public/login.html`
   - Login with credentials from `.env`:
     - Email: `admin@yegalinklogistics.com`
     - Password: (from `.env` ADMIN_PASSWORD)

---

## [Chart] API Endpoints

### Bookings

- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:bookingId` - Get booking details
- `GET /api/bookings/user/my-bookings` - Get user's bookings
- `GET /api/bookings/admin/all` - Get all bookings (admin)
- `PUT /api/bookings/:bookingId/status` - Update booking status

### Shipments & Tracking

- `GET /api/shipments/track/:trackingNumber` - Track shipment (public)
- `GET /api/shipments/:shipmentId` - Get shipment details (admin)
- `GET /api/shipments/admin/all` - Get all shipments (admin)
- `GET /api/shipments/admin/statistics` - Get statistics (admin)
- `PUT /api/shipments/:shipmentId/status` - Update shipment status

### Admin

- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard` - Dashboard data

### Health Check

- `GET /api/health` - Server health status

---

## [Key] Authentication

### JWT Token Flow

1. Admin/User logs in with credentials
2. Server validates and returns JWT token
3. Token stored in localStorage
4. Token included in Authorization header: `Bearer {token}`
5. Server validates token on protected routes

### Example API Call with Auth

```javascript
const token = localStorage.getItem('adminToken');

fetch('http://localhost:5000/api/admin/dashboard', {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

---

##  Icon System

### Replaced Emojis with Professional SVG Icons

**Icon Mapping:**

- Lightning → Lightning/Zap icon (fast delivery)
- [Package] → Package icon (shipment)
- Upload → Upload/Outbox icon (sender)
- Download → Download/Inbox icon (receiver)
- [Launch] → Rocket icon (express service)

All icons are **Lucide SVG icons** - completely scalable and customizable.

### Using Icons

```html
<!-- Lucide SVG Icon -->
<svg
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2.5"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
</svg>
```

---

## [Database] Database Schema

### Users Table

- id (UUID, Primary Key)
- email, phone, name
- address, city, state
- password_hash
- created_at, updated_at

### Bookings Table

- id (UUID, Primary Key)
- user_id (Foreign Key)
- sender/receiver info
- pickup/delivery address
- package details
- status, payment_status
- created_at, updated_at

### Shipments Table

- id (UUID, Primary Key)
- booking_id (Foreign Key)
- tracking_number (Unique)
- status, location
- estimated/actual delivery
- rider_id

### Shipment Tracking Table

- id (UUID, Primary Key)
- shipment_id (Foreign Key)
- status, location, notes
- timestamp

### Admin Users Table

- id (UUID, Primary Key)
- email, password_hash
- role, permissions
- is_active, last_login
- created_at, updated_at

---

## [Security] Security Best Practices

1. **Environment Variables**
   - Never commit `.env` file
   - Use `.env.example` as template
   - Different credentials for dev/production

2. **JWT Tokens**
   - Store in secure httpOnly cookies (recommended for production)
   - Short expiration times (7 days default)
   - Refresh token mechanism (optional)

3. **Database**
   - Use Supabase Row Level Security (RLS)
   - Enable HTTPS for all API calls
   - Regular backups

4. **API Security**
   - CORS properly configured
   - Input validation on all endpoints
   - Rate limiting (recommended)
   - SQL injection prevention (using Supabase ORM)

---

## [Mobile] Frontend Integration

### Booking Form Integration

```javascript
// Automatically sends to backend
const response = await fetch('http://localhost:5000/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(bookingData),
});
```

### Tracking Integration

```javascript
// Auto-fetches from backend API
const response = await fetch(
  `http://localhost:5000/api/shipments/track/${trackingNumber}`
);
```

---

## [Test] Testing

### Test Bookings

1. Go to http://localhost/booking.html
2. Fill form and submit
3. Backend receives data and creates in Supabase
4. Tracking number returned

### Test Tracking

1. Go to http://localhost/tracking.html
2. Enter tracking number (demo: YL202600001)
3. System fetches from backend API
4. Shows live tracking data

### Test Admin Dashboard

1. Go to http://localhost:5000/admin/dashboard/public/login.html
2. Login with credentials from .env
3. View dashboard metrics and bookings

---

##  Troubleshooting

### Backend Won't Start

```bash
# Check Node.js version
node --version

# Check if port 5000 is in use
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Error

- Verify SUPABASE_URL and keys in .env
- Check internet connection
- Ensure Supabase project is active

### CORS Errors

- Add your frontend URL to ALLOWED_ORIGINS in .env
- Restart backend server after change

### Admin Login Not Working

- Verify credentials match .env file exactly
- Check JWT_SECRET is set
- Ensure server is running

---

## [Analytics] Scaling & Deployment

### Production Deployment

1. Use environment-specific .env files
2. Enable database backups
3. Set up monitoring & logging
4. Use CDN for static assets
5. Implement rate limiting
6. Enable HTTPS
7. Use process manager (PM2)

### Recommended Platforms

- **Backend**: Heroku, Railway, Render, DigitalOcean
- **Database**: Supabase (already hosted)
- **Frontend**: Netlify, Vercel, GitHub Pages

---

## [Docs] Additional Resources

- [Express.js Docs](https://expressjs.com)
- [Supabase Docs](https://supabase.com/docs)
- [JWT Authentication](https://jwt.io)
- [Lucide Icons](https://lucide.dev)

---

## [Phone] Support

For issues or questions:

1. Check troubleshooting section
2. Review API documentation above
3. Check console errors (F12 → Console)
4. Check backend logs

---

## [Done] Checklist

- [ ] Supabase account created and configured
- [ ] Supabase credentials in backend/.env
- [ ] Backend dependencies installed
- [ ] Backend server running on port 5000
- [ ] Frontend can access backend at http://localhost:5000/api
- [ ] Database tables created via SQL
- [ ] Admin dashboard accessible and login works
- [ ] Booking form submits successfully
- [ ] Tracking system works with demo numbers
- [ ] All emojis replaced with SVG icons
- [ ] Frontend styled and responsive

---

**Version**: 1.0.0  
**Last Updated**: June 7, 2026  
**Status**: Production Ready [Done]


## Static Supabase/GitHub Preview

For a preview that does not require the Node backend, use `SUPABASE_STATIC_GITHUB_SETUP.md` and run `backend/utils/schema_supabase_direct.sql` in Supabase.
