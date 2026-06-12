const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or anon key. Check backend/.env.');
}

if (!supabaseServiceRoleKey) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY. The backend needs this key for server-side database operations.');
}

const clientOptions = {
  auth: { persistSession: false, autoRefreshToken: false },
};

const supabase = createClient(supabaseUrl, supabaseAnonKey, clientOptions);
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, clientOptions);

module.exports = { supabase, supabaseAdmin };
