const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { supabaseAdmin } = require('../config/supabase');

async function findAdminUserByEmail(email) {
  try {
    const { data, error } = await supabaseAdmin
      .from('admin_users')
      .select('id, email, password_hash, role, full_name, is_active')
      .eq('email', email)
      .single();

    if (error) {
      const errorText = error.message || error.details || '';
      if (
        errorText.toLowerCase().includes('relation') ||
        errorText.toLowerCase().includes('does not exist') ||
        errorText.toLowerCase().includes('undefined_table')
      ) {
        return null;
      }
      throw error;
    }

    return data;
  } catch (error) {
    return null;
  }
}

async function createOrUpdateDefaultAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@yegalinklogistics.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'password';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  try {
    const { data, error } = await supabaseAdmin
      .from('admin_users')
      .upsert(
        [
          {
            email: adminEmail,
            password_hash: hashedPassword,
            full_name: 'System Administrator',
            role: 'admin',
            is_active: true,
            updated_at: new Date(),
          },
        ],
        { onConflict: 'email' }
      )
      .select('id, email, role');

    if (error) {
      const errorText = error.message || error.details || '';
      if (
        errorText.toLowerCase().includes('relation') ||
        errorText.toLowerCase().includes('does not exist') ||
        errorText.toLowerCase().includes('undefined_table')
      ) {
        return {
          success: false,
          error: 'Admin table is not available in Supabase',
        };
      }
      return { success: false, error: error.message };
    }

    return { success: true, data: data[0] };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Admin login
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const jwtSecret = process.env.JWT_SECRET || 'yegalink-dev-secret';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@yegalinklogistics.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'password';

    const adminUser = await findAdminUserByEmail(email);

    if (adminUser) {
      const passwordMatches = await bcrypt.compare(
        password,
        adminUser.password_hash
      );
      if (!passwordMatches) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        {
          userId: adminUser.id,
          email: adminUser.email,
          role: adminUser.role || 'admin',
        },
        jwtSecret,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
      );

      return res.json({
        success: true,
        token,
        user: { email: adminUser.email, role: adminUser.role || 'admin' },
      });
    }

    // Fallback to env credentials when admin_users table is not present or user is not found
    if (email === adminEmail && password === adminPassword) {
      const token = jwt.sign(
        {
          userId: 'admin-1',
          email,
          role: 'admin',
        },
        jwtSecret,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
      );

      return res.json({
        success: true,
        token,
        user: { email, role: 'admin' },
      });
    }

    res.status(401).json({ error: 'Invalid credentials' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.seedAdmin = async (req, res) => {
  try {
    const result = await createOrUpdateDefaultAdmin();
    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    return res.json({
      success: true,
      message: 'Default admin user seeded successfully',
      admin: result.data,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get admin dashboard data from Supabase
exports.getDashboardData = async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const [bookingsCount, shipmentsCount, deliveredTodayCount, pendingCount, recentBookings] = await Promise.all([
      supabaseAdmin.from('bookings').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('shipments').select('id', { count: 'exact', head: true }),
      supabaseAdmin
        .from('shipments')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'delivered')
        .gte('updated_at', todayStart.toISOString()),
      supabaseAdmin
        .from('bookings')
        .select('id', { count: 'exact', head: true })
        .in('status', ['pending', 'picked_up', 'in_transit', 'out_for_delivery']),
      supabaseAdmin
        .from('bookings')
        .select('id, sender_name, receiver_name, status, total_amount, created_at')
        .order('created_at', { ascending: false })
        .limit(8),
    ]);

    const firstError = [bookingsCount, shipmentsCount, deliveredTodayCount, pendingCount, recentBookings].find((item) => item.error);
    if (firstError?.error) throw firstError.error;

    res.json({
      success: true,
      data: {
        totalBookings: bookingsCount.count || 0,
        totalShipments: shipmentsCount.count || 0,
        deliveredToday: deliveredTodayCount.count || 0,
        pendingDeliveries: pendingCount.count || 0,
        recentBookings: recentBookings.data || [],
        systemStatus: 'operational',
        lastUpdated: new Date(),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
