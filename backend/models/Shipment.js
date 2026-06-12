const { supabaseAdmin } = require('../config/supabase');

class Shipment {
  // Create a new shipment
  static async create(shipmentData) {
    try {
      const { data, error } = await supabaseAdmin
        .from('shipments')
        .insert([shipmentData])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get shipment by tracking number
  static async getByTrackingNumber(trackingNumber) {
    try {
      const { data, error } = await supabaseAdmin
        .from('shipments')
        .select(
          `
                    *,
                    bookings(*),
                    shipment_tracking(*)
                `
        )
        .eq('tracking_number', trackingNumber)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get shipment by ID
  static async getById(shipmentId) {
    try {
      const { data, error } = await supabaseAdmin
        .from('shipments')
        .select(
          `
                    *,
                    bookings(*),
                    shipment_tracking(*)
                `
        )
        .eq('id', shipmentId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Update shipment status
  static async updateStatus(shipmentId, status, location = null) {
    try {
      const { data, error } = await supabaseAdmin
        .from('shipments')
        .update({
          status,
          current_location: location,
          updated_at: new Date(),
        })
        .eq('id', shipmentId)
        .select();

      if (error) throw error;

      // Add tracking history
      await supabaseAdmin.from('shipment_tracking').insert([
        {
          shipment_id: shipmentId,
          status,
          location,
          timestamp: new Date(),
        },
      ]);

      return { success: true, data: data[0] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get all shipments (admin)
  static async getAll(filters = {}) {
    try {
      let query = supabaseAdmin.from('shipments').select(`
                    *,
                    bookings(sender_name, receiver_name)
                `);

      if (filters.status) {
        query = query.eq('status', filters.status);
      }

      const { data, error } = await query.order('created_at', {
        ascending: false,
      });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = Shipment;
