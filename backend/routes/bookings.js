const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authenticate } = require('../middleware/auth');

// Create a new booking
router.post('/', bookingController.createBooking);

// Get local governments by state or all data
router.get('/lgas', bookingController.getLgas);

// Get user's bookings
router.get(
  '/user/my-bookings',
  authenticate,
  bookingController.getUserBookings
);

// Get all bookings (admin only)
router.get('/admin/all', bookingController.getAllBookings);

// Update booking status
router.put('/:bookingId/status', bookingController.updateBookingStatus);

// Get booking details
router.get('/:bookingId', bookingController.getBooking);

module.exports = router;
