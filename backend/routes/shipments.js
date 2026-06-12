const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipmentController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

// Track shipment by tracking number (public)
router.get('/track/:trackingNumber', shipmentController.trackShipment);

// Get shipment details (admin)
router.get('/:shipmentId', authorizeAdmin, shipmentController.getShipment);

// Get all shipments (admin)
router.get('/admin/all', authorizeAdmin, shipmentController.getAllShipments);

// Get shipment statistics (admin)
router.get(
  '/admin/statistics',
  authorizeAdmin,
  shipmentController.getStatistics
);

// Update shipment status (admin/rider)
router.put(
  '/:shipmentId/status',
  authenticate,
  shipmentController.updateShipmentStatus
);

module.exports = router;
