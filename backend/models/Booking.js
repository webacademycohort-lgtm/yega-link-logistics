const { supabaseAdmin } = require('../config/supabase');

class Booking {
  // Create a new booking
  static async create(bookingData) {
    try {
      const { data, error } = await supabaseAdmin
        .from('bookings')
        .insert([bookingData])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get booking by ID
  static async getById(bookingId) {
    try {
      const { data, error } = await supabaseAdmin
        .from('bookings')
        .select('*')
        .eq('id', bookingId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get all bookings for a user
  static async getByUserId(userId) {
    try {
      const { data, error } = await supabaseAdmin
        .from('bookings')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Update booking status
  static async updateStatus(bookingId, status) {
    try {
      const { data, error } = await supabaseAdmin
        .from('bookings')
        .update({ status, updated_at: new Date() })
        .eq('id', bookingId)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get all bookings (admin)
  static async getAll(filters = {}) {
    try {
      let query = supabaseAdmin.from('bookings').select('*');

      if (filters.status) {
        query = query.eq('status', filters.status);
      }

      if (filters.startDate && filters.endDate) {
        query = query
          .gte('created_at', filters.startDate)
          .lte('created_at', filters.endDate);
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

module.exports = Booking;
