const Shipment = require('../models/Shipment');

// Track shipment by tracking number
exports.trackShipment = async (req, res) => {
  try {
    const { trackingNumber } = req.params;

    if (!trackingNumber) {
      return res.status(400).json({ error: 'Tracking number is required' });
    }

    const result = await Shipment.getByTrackingNumber(trackingNumber);

    if (!result.success || !result.data) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    res.json({
      success: true,
      shipment: result.data,
      history: result.data.shipment_tracking || [],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get shipment details (admin)
exports.getShipment = async (req, res) => {
  try {
    const { shipmentId } = req.params;

    const result = await Shipment.getById(shipmentId);

    if (!result.success) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    res.json(result.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update shipment status (admin/rider)
exports.updateShipmentStatus = async (req, res) => {
  try {
    const { shipmentId } = req.params;
    const { status, location, notes } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const result = await Shipment.updateStatus(shipmentId, status, location);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json({
      success: true,
      shipment: result.data,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all shipments (admin)
exports.getAllShipments = async (req, res) => {
  try {
    const { status } = req.query;

    const filters = {};
    if (status) filters.status = status;

    const result = await Shipment.getAll(filters);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json({
      count: result.data.length,
      shipments: result.data,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get shipment statistics (admin)
exports.getStatistics = async (req, res) => {
  try {
    const allResult = await Shipment.getAll();

    if (!allResult.success) {
      return res.status(500).json({ error: allResult.error });
    }

    const shipments = allResult.data;
    const stats = {
      total: shipments.length,
      pending: shipments.filter((s) => s.status === 'pending').length,
      picked_up: shipments.filter((s) => s.status === 'picked_up').length,
      in_transit: shipments.filter((s) => s.status === 'in_transit').length,
      out_for_delivery: shipments.filter((s) => s.status === 'out_for_delivery')
        .length,
      delivered: shipments.filter((s) => s.status === 'delivered').length,
    };

    res.json({
      success: true,
      statistics: stats,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
