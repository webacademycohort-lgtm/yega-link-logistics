# YEGA LINK LOGISTICS - Fix Report

## Completed fixes

1. Removed visible emoji/symbol-based UI markers from public pages, scripts, backend logs, and documentation. Replaced UI items with Font Awesome/web icons or inline SVG icons.
2. Added a global frontend API configuration file: `assets/js/config.js`.
   - Live deployment now uses `https://yourdomain.com/api` automatically.
   - Local file testing falls back to `http://localhost:5000/api`.
3. Fixed Book Delivery LGA behavior.
   - Pickup and delivery LGAs now load automatically after state selection.
   - Added a local Nigeria LGA fallback so the dropdown still works even if the backend API is offline.
   - Expanded backend LGA data in `backend/utils/lgas.js`.
4. Fixed Supabase backend connection structure.
   - `backend/config/supabase.js` now validates required Supabase keys clearly.
   - Server-side database operations now use `SUPABASE_SERVICE_ROLE_KEY` through `supabaseAdmin`.
   - Guest bookings are supported by making `bookings.user_id` nullable in the schema.
5. Added corrected Supabase SQL schema.
   - New file: `backend/utils/schema.sql`.
   - The old typo file `backend/utils/shema.sql` was also updated for backward compatibility.
6. Added Admin Login link to the footer menu on public pages.
7. Improved booking form styling, LGA suggestions, loading spinner, notifications, and footer/admin link styles.
8. Replaced hardcoded frontend API URLs in booking, tracking, and admin dashboard pages.
9. Improved admin dashboard to load real booking and shipment counts from Supabase instead of showing demo numbers only.
10. Protected the admin seed endpoint with `ADMIN_SEED_KEY` when configured.

## Important Supabase setup

Run this SQL in Supabase SQL Editor:

```text
backend/utils/schema.sql
```

Then create/update backend `.env` using:

```text
backend/.env.example
```

Required keys:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your_anon_public_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_secret_key
ADMIN_EMAIL=admin@yegalinklogistics.com
ADMIN_PASSWORD=change-this-password
ADMIN_SEED_KEY=change-this-seed-key
JWT_SECRET=change-this-to-a-long-random-secret
ALLOWED_ORIGINS=https://yourdomain.com,http://localhost:3000,http://127.0.0.1:5500
```

## Admin URL

Footer admin link points to:

```text
admin/dashboard/public/login.html
```

## Backend start

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Test order

1. Start backend.
2. Open `/api/health`.
3. Run Supabase schema.
4. Seed admin with `POST /api/admin/seed` and header `x-seed-key: your ADMIN_SEED_KEY`.
5. Login through `admin/dashboard/public/login.html`.
6. Test Book Delivery state-to-LGA loading.
7. Submit a booking and confirm tracking number generation.
8. Track shipment from `tracking.html`.
