# Supabase Setup Guide

## Step 1: Create Supabase Account

1. Visit [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with email or GitHub
4. Verify email

## Step 2: Create a New Project

1. Click "New project"
2. Fill in project details:
   - **Name**: yega-link-logistics
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Select closest to your location (e.g., eu-west-1 for Europe)
3. Click "Create new project"
4. Wait for project to be created (~2-3 minutes)

## Step 3: Get Your Credentials

1. Go to **Project Settings** (gear icon, bottom left)
2. Click **API** tab
3. Copy and save:
   - **Project URL** → `SUPABASE_URL`
   - **anon public** → `SUPABASE_ANON_KEY`
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

## Step 4: Create Database Tables

### Option A: Using SQL Editor (Recommended)

1. Go to **SQL Editor** in left sidebar
2. Click **New query**
3. Copy entire SQL from below
4. Click **Run**

### SQL Schema

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for customer accounts)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    password_hash VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    sender_name VARCHAR(255) NOT NULL,
    sender_phone VARCHAR(20) NOT NULL,
    sender_email VARCHAR(255),
    pickup_address TEXT NOT NULL,
    receiver_name VARCHAR(255) NOT NULL,
    receiver_phone VARCHAR(20) NOT NULL,
    delivery_address TEXT NOT NULL,
    package_type VARCHAR(50) NOT NULL,
    package_weight DECIMAL(10, 2),
    delivery_type VARCHAR(50) NOT NULL,
    special_instructions TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    total_amount DECIMAL(10, 2),
    payment_status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shipments table
CREATE TABLE IF NOT EXISTS shipments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    tracking_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    current_location VARCHAR(255),
    estimated_delivery TIMESTAMP,
    actual_delivery TIMESTAMP,
    assigned_rider_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shipment tracking history
CREATE TABLE IF NOT EXISTS shipment_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shipment_id UUID NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL,
    location VARCHAR(255),
    notes TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    permissions JSONB,
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Settings table
CREATE TABLE IF NOT EXISTS settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(255) UNIQUE NOT NULL,
    value JSONB,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_shipments_booking_id ON shipments(booking_id);
CREATE INDEX IF NOT EXISTS idx_shipments_tracking_number ON shipments(tracking_number);
CREATE INDEX IF NOT EXISTS idx_shipments_status ON shipments(status);
CREATE INDEX IF NOT EXISTS idx_tracking_shipment_id ON shipment_tracking(shipment_id);

-- Insert sample data for testing
INSERT INTO bookings (sender_name, sender_phone, pickup_address, receiver_name, receiver_phone, delivery_address, package_type, delivery_type, status)
VALUES
  ('John Adebayo', '+2348012345678', 'Abuja', 'Sarah Okonkwo', '+2348087654321', 'Lagos', 'parcel', 'express', 'pending'),
  ('Tech Hub Ltd', '+2348019876543', 'Lokoja', 'Michael Eze', '+2348043210987', 'Lagos', 'electronics', 'standard', 'delivered');

-- Insert sample shipments
INSERT INTO shipments (booking_id, tracking_number, status, current_location, estimated_delivery)
VALUES
  ((SELECT id FROM bookings LIMIT 1), 'YL202600001', 'in_transit', 'Lokoja Hub', CURRENT_TIMESTAMP + INTERVAL '1 day'),
  ((SELECT id FROM bookings OFFSET 1 LIMIT 1), 'YL202600002', 'delivered', 'Lagos - Ikeja', CURRENT_TIMESTAMP);
```

## Step 5: Enable Row Level Security (Optional but Recommended)

1. Go to **Authentication** in left sidebar
2. Click **Policies**
3. For each table, set up RLS policies:

```sql
-- Example: Allow users to read their own bookings
CREATE POLICY "Users can read own bookings"
ON bookings
FOR SELECT
USING (auth.uid() = user_id);

-- Example: Allow admins to read all bookings
CREATE POLICY "Admins can read all bookings"
ON bookings
FOR SELECT
USING (auth.jwt() ->> 'role' = 'admin');
```

## Step 6: Test Connection

### Using curl

```bash
# Test connection
curl -H "apikey: YOUR_ANON_KEY" \
  "https://YOUR_PROJECT.supabase.co/rest/v1/bookings?select=*&limit=1"
```

### Using your backend

```bash
cd backend
npm install
# Add credentials to .env
npm run dev
# Visit http://localhost:5000/api/health
```

## Step 7: Configure Backend .env

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY

JWT_SECRET=your-super-secret-key-minimum-32-characters
JWT_EXPIRE=7d

ADMIN_EMAIL=admin@yegalinklogistics.com
ADMIN_PASSWORD=SecurePassword123!

ALLOWED_ORIGINS=http://localhost:8080,http://localhost:5000
```

## Troubleshooting

### "Invalid API key"

- Check your anon key
- Ensure it's copied exactly
- Don't include `Bearer` prefix

### "Connection refused"

- Verify Supabase project is active
- Check internet connection
- Verify PROJECT URL is correct

### Tables not created

- Execute SQL one section at a time
- Check for error messages
- Ensure extensions are enabled

### RLS blocking reads

- Disable RLS for testing: Settings → Authentication → RLS
- Re-enable after testing with proper policies

## Next Steps

1. [Done] Credentials saved in backend/.env
2. [Done] Tables created in Supabase
3. [Done] Sample data inserted
4. [Done] RLS configured
5. Start backend server: `npm run dev`
6. Test API endpoints
7. Deploy admin dashboard

## Security Tips

[Secure] **Always:**

- Keep Service Role Key secret
- Use environment variables for credentials
- Enable RLS in production
- Backup database regularly
- Use strong admin passwords
- Enable two-factor authentication on Supabase account

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth#row-level-security)
- [Supabase React Example](https://supabase.com/docs/guides/with-react)
