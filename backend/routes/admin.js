const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authorizeAdmin } = require('../middleware/auth');

// Admin login
router.post('/login', adminController.adminLogin);

// Seed default admin user into Supabase (use once)
router.post('/seed', (req, res, next) => {
  const seedKey = process.env.ADMIN_SEED_KEY;
  if (seedKey && req.headers['x-seed-key'] !== seedKey) {
    return res.status(403).json({ error: 'Invalid seed key' });
  }
  next();
}, adminController.seedAdmin);

// Get dashboard data
router.get('/dashboard', authorizeAdmin, adminController.getDashboardData);

module.exports = router;
