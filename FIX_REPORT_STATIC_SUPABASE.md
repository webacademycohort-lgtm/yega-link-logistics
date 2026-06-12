# Static Supabase Conversion Report

This version removes the need to run the Node backend for client preview.

## Added

- `assets/js/supabase-direct.js`
- Static Supabase config in `assets/js/config.js`
- Direct Supabase booking submission
- Direct Supabase tracking lookup
- Direct Supabase admin login using Supabase Auth
- Direct Supabase admin dashboard data loading
- Static Supabase SQL schema with RLS policies
- GitHub setup guide

## Updated

- `booking.html`
- `tracking.html`
- `assets/js/booking.js`
- `assets/js/tracking.js`
- `admin/dashboard/public/login.html`
- `admin/dashboard/public/index.html`

## Backend status

The `backend/` folder is kept only for future expansion. You do not need to run `npm install` or `npm run dev` for this static Supabase preview.

## Next phase

When ready, convert to full PHP backend for production logic, stronger admin controls, payment verification, email notifications, and private server-side operations.
