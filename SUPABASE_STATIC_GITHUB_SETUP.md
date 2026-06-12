# YEGA LINK LOGISTICS - Static Supabase + GitHub Setup

This build does not require:

```bash
cd backend
npm install
npm run dev
```

It can run as a static frontend on GitHub Pages, Netlify, Vercel, or normal cPanel hosting while Supabase handles data storage and admin authentication.

## 1. Create Supabase project

Create a Supabase project and copy:

- Project URL
- anon public key

Do not use the service role key in frontend files.

## 2. Run SQL

Open Supabase SQL Editor and run:

```text
backend/utils/schema_supabase_direct.sql
```

## 3. Add admin user

In Supabase:

1. Go to Authentication > Users.
2. Create/invite the admin email.
3. Copy or use the email in this SQL:

```sql
INSERT INTO public.admin_users (auth_user_id, email, full_name, role, is_active)
SELECT id, email, 'Yega Link Admin', 'super_admin', true
FROM auth.users
WHERE email = 'your-admin-email@example.com'
ON CONFLICT (email) DO UPDATE
SET auth_user_id = EXCLUDED.auth_user_id,
    full_name = EXCLUDED.full_name,
    role = EXCLUDED.role,
    is_active = true;
```

## 4. Configure frontend

Open:

```text
assets/js/config.js
```

Replace:

```js
supabaseUrl: 'PASTE_SUPABASE_PROJECT_URL_HERE',
supabaseAnonKey: 'PASTE_SUPABASE_ANON_KEY_HERE',
```

with your real Supabase values.

## 5. Upload to GitHub

Upload all files except unnecessary old backend dependencies. This package can be pushed as-is.

Recommended GitHub Pages settings:

- Repository: public or private
- Settings > Pages
- Source: Deploy from branch
- Branch: main
- Folder: /root

Your client can then open the GitHub Pages link.

## 6. Test

Test these pages:

```text
booking.html
tracking.html
admin/dashboard/public/login.html
admin/dashboard/public/index.html
```

## Important security note

This direct Supabase setup is suitable for preview/MVP. Because it is frontend-only, public booking inserts are allowed by RLS. For the final production backend, move booking creation and shipment creation into PHP or Supabase Edge Functions so secret logic stays server-side.
