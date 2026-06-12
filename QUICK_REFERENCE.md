# Quick Reference - YEGA LINK LOGISTICS

## [Launch] Quick Start (5 Minutes)

### Terminal 1: Backend Server

```bash
cd backend
npm install
# Create .env with Supabase credentials
npm run dev
```

### Terminal 2: Frontend

```bash
# Open project folder with live server
# OR
npx live-server
```

### Terminal 3: Admin Dashboard (Optional)

```bash
cd admin/dashboard
npm install
npm run dev
```

---

## [Link] Important URLs

| Service         | URL                                                     | Purpose             |
| --------------- | ------------------------------------------------------- | ------------------- |
| Frontend        | http://localhost:8080                                   | Main website        |
| Backend API     | http://localhost:5000                                   | API server          |
| API Health      | http://localhost:5000/api/health                        | Check server status |
| Admin Login     | http://localhost:5000/admin/dashboard/public/login.html | Admin access        |
| Admin Dashboard | http://localhost:5000/admin/dashboard/public/index.html | Dashboard           |

---

## [Note] Environment Variables

### backend/.env Template

```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@yegalinklogistics.com
ADMIN_PASSWORD=password
ALLOWED_ORIGINS=http://localhost:8080,http://localhost:5000
```

---

## [Chart] API Quick Reference

### Public Endpoints

```
GET  /api/health
GET  /api/shipments/track/:trackingNumber
POST /api/bookings
```

### Protected Endpoints (Require Auth)

```
GET  /api/bookings/:bookingId
GET  /api/bookings/user/my-bookings
PUT  /api/shipments/:shipmentId/status
```

### Admin Endpoints (Require Admin Role)

```
POST /api/admin/login
GET  /api/admin/dashboard
GET  /api/bookings/admin/all
GET  /api/shipments/admin/all
GET  /api/shipments/admin/statistics
```

---

## [Target] Key Features

[Done] **Frontend**

- Professional icon system (Lucide SVG)
- Responsive design
- Real-time booking
- Live tracking
- Admin dashboard

[Done] **Backend**

- Express.js REST API
- JWT authentication
- Supabase PostgreSQL
- Error handling
- CORS enabled

[Done] **Database**

- Users, Bookings, Shipments
- Tracking history
- Admin users
- Settings table
- Indexed for performance

---

## [Key] Test Credentials

### Admin Login

- **Email**: admin@yegalinklogistics.com
- **Password**: (from .env ADMIN_PASSWORD)

### Demo Tracking Numbers

- YL202600001
- YL202600002
- Any number starting with YL + 8+ digits works

---

##  Common Issues & Fixes

| Issue                     | Solution                            |
| ------------------------- | ----------------------------------- |
| Port 5000 in use          | `lsof -i :5000` then kill process   |
| Supabase connection fails | Check .env credentials              |
| CORS error                | Add frontend URL to ALLOWED_ORIGINS |
| Admin login fails         | Verify JWT_SECRET is set            |
| Tracking returns empty    | Ensure shipment exists in database  |
| Icons not loading         | Check SVG in browser DevTools       |

---

## [Package] Dependencies

### Backend

- express: Web framework
- @supabase/supabase-js: Database client
- jsonwebtoken: Auth tokens
- cors: Cross-origin requests
- helmet: Security headers
- express-validator: Input validation

### Frontend

- No dependencies! (Pure HTML/CSS/JS)
- Uses Fetch API for HTTP calls

### Admin Dashboard

- Tailwind CSS: Styling
- FontAwesome: Icons

---

## [Security] Security Checklist

- [ ] JWT_SECRET changed to strong value
- [ ] ADMIN_PASSWORD set securely
- [ ] Database credentials in .env (not committed)
- [ ] CORS configured for your domain
- [ ] HTTPS enabled in production
- [ ] Database backups configured
- [ ] RLS policies reviewed

---

## [Phone] Support Steps

1. Check console errors (F12)
2. Check server logs
3. Verify .env configuration
4. Restart backend server
5. Clear browser cache
6. Check network tab for API calls
7. Test API with Postman/curl

---

## Next Steps

1. [Done] Set up Supabase
2. [Done] Configure backend .env
3. [Done] Start backend server
4. [Done] Test booking form
5. [Done] Test tracking
6. [Done] Configure admin dashboard
7. Deploy to production

---

**Last Updated**: June 7, 2026
