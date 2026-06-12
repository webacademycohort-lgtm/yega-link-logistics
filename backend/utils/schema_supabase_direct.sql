-- YEGA LINK LOGISTICS - Static Supabase Direct Schema
-- Run this file in Supabase SQL Editor when you want to use Supabase directly
-- without the Node/Express backend.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NULL,
  sender_name TEXT NOT NULL,
  sender_phone TEXT NOT NULL,
  sender_email TEXT,
  pickup_address TEXT NOT NULL,
  pickup_state TEXT NOT NULL,
  pickup_lga TEXT NOT NULL,
  receiver_name TEXT NOT NULL,
  receiver_phone TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  delivery_state TEXT NOT NULL,
  delivery_lga TEXT NOT NULL,
  package_type TEXT,
  package_weight NUMERIC(10,2),
  delivery_type TEXT DEFAULT 'express',
  special_instructions TEXT,
  status TEXT DEFAULT 'pending',
  total_amount NUMERIC(10,2),
  payment_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  tracking_number TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  current_location TEXT,
  estimated_delivery TIMESTAMPTZ,
  actual_delivery TIMESTAMPTZ,
  assigned_rider_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.shipment_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  location TEXT,
  notes TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'admin',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON public.bookings(created_at);
CREATE INDEX IF NOT EXISTS idx_shipments_booking_id ON public.shipments(booking_id);
CREATE INDEX IF NOT EXISTS idx_shipments_tracking_number ON public.shipments(tracking_number);
CREATE INDEX IF NOT EXISTS idx_tracking_shipment_id ON public.shipment_tracking(shipment_id);
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON public.admin_users(email);
CREATE INDEX IF NOT EXISTS idx_admin_users_auth_user_id ON public.admin_users(auth_user_id);

CREATE OR REPLACE VIEW public.public_tracking_search AS
SELECT
  s.id AS shipment_id,
  s.tracking_number,
  s.status,
  s.current_location,
  s.estimated_delivery,
  s.created_at,
  b.sender_name,
  b.receiver_name,
  b.pickup_state,
  b.delivery_state,
  b.package_weight,
  b.package_type
FROM public.shipments s
JOIN public.bookings b ON b.id = s.booking_id;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipment_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can create bookings" ON public.bookings;
DROP POLICY IF EXISTS "Public can create shipments" ON public.shipments;
DROP POLICY IF EXISTS "Public can create tracking rows" ON public.shipment_tracking;
DROP POLICY IF EXISTS "Admins can read bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admins can read shipments" ON public.shipments;
DROP POLICY IF EXISTS "Admins can read tracking" ON public.shipment_tracking;
DROP POLICY IF EXISTS "Admins can update bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admins can update shipments" ON public.shipments;
DROP POLICY IF EXISTS "Admin users can read own admin record" ON public.admin_users;

CREATE POLICY "Public can create bookings"
ON public.bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Public can create shipments"
ON public.shipments FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Public can create tracking rows"
ON public.shipment_tracking FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Admins can read bookings"
ON public.bookings FOR SELECT
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.admin_users au
  WHERE au.is_active = true
  AND (au.auth_user_id = auth.uid() OR lower(au.email) = lower(auth.jwt() ->> 'email'))
));

CREATE POLICY "Admins can read shipments"
ON public.shipments FOR SELECT
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.admin_users au
  WHERE au.is_active = true
  AND (au.auth_user_id = auth.uid() OR lower(au.email) = lower(auth.jwt() ->> 'email'))
));

CREATE POLICY "Admins can read tracking"
ON public.shipment_tracking FOR SELECT
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.admin_users au
  WHERE au.is_active = true
  AND (au.auth_user_id = auth.uid() OR lower(au.email) = lower(auth.jwt() ->> 'email'))
));

CREATE POLICY "Admins can update bookings"
ON public.bookings FOR UPDATE
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.admin_users au
  WHERE au.is_active = true
  AND (au.auth_user_id = auth.uid() OR lower(au.email) = lower(auth.jwt() ->> 'email'))
));

CREATE POLICY "Admins can update shipments"
ON public.shipments FOR UPDATE
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.admin_users au
  WHERE au.is_active = true
  AND (au.auth_user_id = auth.uid() OR lower(au.email) = lower(auth.jwt() ->> 'email'))
));

CREATE POLICY "Admin users can read own admin record"
ON public.admin_users FOR SELECT
TO authenticated
USING (is_active = true AND (auth_user_id = auth.uid() OR lower(email) = lower(auth.jwt() ->> 'email')));

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT ON public.bookings TO anon, authenticated;
GRANT INSERT ON public.shipments TO anon, authenticated;
GRANT INSERT ON public.shipment_tracking TO anon, authenticated;
GRANT SELECT ON public.public_tracking_search TO anon, authenticated;
GRANT SELECT, UPDATE ON public.bookings TO authenticated;
GRANT SELECT, UPDATE ON public.shipments TO authenticated;
GRANT SELECT ON public.shipment_tracking TO authenticated;
GRANT SELECT ON public.admin_users TO authenticated;

-- ADMIN SETUP:
-- 1. In Supabase dashboard, go to Authentication > Users and invite/create your admin email.
-- 2. After the auth user exists, run this with your real admin email:
-- INSERT INTO public.admin_users (auth_user_id, email, full_name, role, is_active)
-- SELECT id, email, 'Admin User', 'super_admin', true FROM auth.users WHERE email = 'admin@example.com'
-- ON CONFLICT (email) DO UPDATE SET auth_user_id = EXCLUDED.auth_user_id, is_active = true;
