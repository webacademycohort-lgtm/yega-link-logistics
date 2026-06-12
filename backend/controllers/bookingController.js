const Booking = require('../models/Booking');
const Shipment = require('../models/Shipment');
const LGA_MAPPING = require('../utils/lgas');
const { v4: uuidv4 } = require('uuid');

function generateTrackingNumber() {
  const now = new Date();
  const dateCode = `${now.getFullYear().toString().slice(2)}${String(
    now.getMonth() + 1
  ).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  const uuidCode = uuidv4().replace(/-/g, '').slice(0, 4).toUpperCase();
  return `YL${dateCode}${randomCode}${uuidCode}`;
}

async function createShipmentWithUniqueTracking(bookingId) {
  const maxAttempts = 8;
  let attempt = 0;

  while (attempt < maxAttempts) {
    const trackingNumber = generateTrackingNumber();
    console.log(
      `[TRACKING] Attempt ${attempt + 1} generating tracking number ${trackingNumber} for booking ${bookingId}`
    );

    const shipmentResult = await Shipment.create({
      booking_id: bookingId,
      tracking_number: trackingNumber,
      status: 'pending',
    });

    if (shipmentResult.success) {
      console.log(
        `[TRACKING] Successfully created shipment ${shipmentResult.data.id} with tracking number ${trackingNumber}`
      );
      return { success: true, data: shipmentResult.data, trackingNumber };
    }

    const lowerError = shipmentResult.error?.toLowerCase() || '';
    if (
      lowerError.includes('unique') ||
      lowerError.includes('duplicate key') ||
      lowerError.includes('23505')
    ) {
      attempt += 1;
      continue;
    }

    return { success: false, error: shipmentResult.error };
  }

  return {
    success: false,
    error:
      'Unable to generate a unique tracking number after several attempts. Please try again.',
  };
}

// Create a new booking
exports.createBooking = async (req, res) => {
  try {
    const {
      sender_name,
      sender_phone,
      sender_email,
      pickup_state,
      pickup_lga,
      pickup_address,
      receiver_name,
      receiver_phone,
      delivery_state,
      delivery_lga,
      delivery_address,
      package_type,
      package_weight,
      delivery_type,
      special_instructions,
    } = req.body;

    // Validation
    if (
      !sender_name ||
      !sender_phone ||
      !pickup_state ||
      !pickup_lga ||
      !pickup_address ||
      !receiver_name ||
      !receiver_phone ||
      !delivery_state ||
      !delivery_lga ||
      !delivery_address
    ) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const bookingData = {
      user_id: req.userId || null,
      sender_name,
      sender_phone,
      sender_email,
      pickup_state,
      pickup_lga,
      pickup_address,
      receiver_name,
      receiver_phone,
      delivery_state,
      delivery_lga,
      delivery_address,
      package_type,
      package_weight: parseFloat(package_weight) || null,
      delivery_type,
      special_instructions,
      status: 'pending',
    };

    const result = await Booking.create(bookingData);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    const shipmentResult = await createShipmentWithUniqueTracking(
      result.data.id
    );
    if (!shipmentResult.success) {
      return res.status(500).json({ error: shipmentResult.error });
    }

    return res.status(201).json({
      success: true,
      booking: result.data,
      shipment: shipmentResult.data,
      tracking_number: shipmentResult.trackingNumber,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get local governments by state or all LGA data
exports.getLgas = (req, res) => {
  try {
    const stateQuery = req.query.state;
    if (stateQuery) {
      const normalizedState = Object.keys(LGA_MAPPING).find(
        (state) => state.toLowerCase() === stateQuery.toLowerCase()
      );

      if (!normalizedState) {
        return res.status(404).json({
          error: 'State not found',
          state: stateQuery,
          lgas: [],
        });
      }

      return res.json({
        state: normalizedState,
        lgas: LGA_MAPPING[normalizedState],
      });
    }

    return res.json({ data: LGA_MAPPING });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get booking details
exports.getBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const result = await Booking.getById(bookingId);

    if (!result.success) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(result.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user's bookings
exports.getUserBookings = async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const result = await Booking.getByUserId(req.userId);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json(result.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all bookings (admin)
exports.getAllBookings = async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }

    const result = await Booking.getAll(filters);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json({
      count: result.data.length,
      bookings: result.data,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update booking status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const result = await Booking.updateStatus(bookingId, status);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json({
      success: true,
      booking: result.data,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
