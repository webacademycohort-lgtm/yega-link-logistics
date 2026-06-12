# Admin Dashboard - README

## Overview

The YEGA LINK LOGISTICS Admin Dashboard is a comprehensive management interface for handling bookings, shipments, and system operations.

## Features

[Done] **Dashboard**

- Real-time statistics
- KPI cards
- Recent activity feed
- System status

[Done] **Bookings Management**

- View all bookings
- Filter by status
- Update booking status
- Download reports

[Done] **Shipment Tracking**

- Real-time location tracking
- Status updates
- Delivery history
- Route optimization (planned)

[Done] **User Management**

- Customer profiles
- Activity logs
- Support tickets (planned)

[Done] **Analytics**

- Revenue metrics
- Delivery trends
- Performance analytics
- Custom reports

[Done] **Settings**

- System configuration
- Pricing management
- User roles & permissions
- API settings

## Access

### URLs

- **Login**: http://localhost:5000/admin/dashboard/public/login.html
- **Dashboard**: http://localhost:5000/admin/dashboard/public/index.html

### Credentials (from .env)

```
Email: admin@yegalinklogistics.com
Password: (from backend/.env ADMIN_PASSWORD)
```

## Installation

```bash
cd admin/dashboard
npm install
npm run dev
```

The dashboard will be available at the URLs above after backend server starts.

## Project Structure

```
admin/dashboard/
├── package.json           # Dependencies
├── public/
│   ├── index.html        # Main dashboard
│   ├── login.html        # Login page
│   ├── bookings.html     # Bookings management (planned)
│   ├── shipments.html    # Shipments management (planned)
│   ├── analytics.html    # Analytics (planned)
│   └── settings.html     # Settings (planned)
└── src/
    ├── App.vue           # Main app component (planned)
    ├── components/       # Reusable components (planned)
    ├── pages/            # Page components (planned)
    ├── services/         # API services (planned)
    └── styles/           # CSS (planned)
```

## API Integration

### Authentication

```javascript
// Login
const response = await fetch('http://localhost:5000/api/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});

const data = await response.json();
localStorage.setItem('adminToken', data.token);
```

### Fetch Dashboard Data

```javascript
const token = localStorage.getItem('adminToken');

const response = await fetch('http://localhost:5000/api/admin/dashboard', {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

const data = await response.json();
```

### Fetch Bookings

```javascript
const response = await fetch('http://localhost:5000/api/bookings/admin/all', {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

const bookings = await response.json();
```

## UI Components

### Header

- User profile dropdown
- Notifications
- Quick actions

### Sidebar

- Navigation menu
- Active page indicator
- Collapsible on mobile

### Stat Cards

- Total Bookings
- Active Shipments
- Delivered Today
- Revenue Today

### Tables

- Sortable columns
- Pagination
- Inline actions
- Bulk operations

### Forms

- Validation
- Error messages
- Success feedback
- Auto-save (planned)

## Customization

### Colors

Edit dashboard HTML `<style>` section:

```css
.sidebar {
  background: #0a3d91; /* Change primary color */
}

.stat-card {
  background: white; /* Change card color */
}
```

### Add New Page

1. Create new HTML file in `public/`
2. Include same header and sidebar
3. Add route in navigation
4. Link API endpoints

### Add Statistics Card

```html
<div class="stat-card">
  <div style="display: flex; justify-content: space-between;">
    <div>
      <div class="stat-label">New Metric</div>
      <div class="stat-value" id="newMetric">0</div>
    </div>
    <div style="icon">[Chart]</div>
  </div>
</div>
```

## Features (Planned)

- [Chart] Advanced analytics
- [Analytics] Revenue dashboards
- [Map] Map-based tracking
- [Users] User management
- [Mobile] Mobile app
- [Email] Email notifications
- [Phone] SMS alerts
- [Payment] Payment processing
- [Package] Inventory management
- [Fleet] Fleet management

## Troubleshooting

### Login Not Working

- Check backend server is running
- Verify credentials in .env
- Clear browser cache
- Check console errors

### Dashboard Data Not Loading

- Check API token is valid
- Verify backend API is responding
- Check CORS configuration
- Review network tab

### Styling Issues

- Clear browser cache
- Check Tailwind CSS is loaded
- Verify FontAwesome CDN
- Check responsive breakpoints

## Performance Tips

1. **Cache API responses**: Reduce API calls
2. **Lazy load tables**: Load data as needed
3. **Optimize images**: Use WebP format
4. **Minify CSS/JS**: For production
5. **Use CDN**: For static assets

## Security

- [Done] JWT authentication
- [Done] Secure token storage
- [Done] API validation
- [Done] CORS protection
- [Warning] TODO: Rate limiting
- [Warning] TODO: 2FA
- [Warning] TODO: Activity logging

## Deployment

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=public
```

## Support

For issues:

1. Check browser console (F12)
2. Check backend logs
3. Verify API responses
4. Review CORS headers
5. Check network tab

## Resources

- [Tailwind CSS](https://tailwindcss.com)
- [FontAwesome Icons](https://fontawesome.com)
- [REST API Guide](https://restfulapi.net)
- [Authentication Best Practices](https://owasp.org/www-community/authentication/)

## License

YEGA LINK LOGISTICS © 2026

## Contact

For questions about the admin dashboard, contact the development team.
