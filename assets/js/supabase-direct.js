/* YEGA LINK LOGISTICS - Direct Supabase helper
   Uses Supabase anon key only. Suitable for client preview and static deployment.
*/
(function () {
  const cfg = window.YEGA_CONFIG || {};
  const hasConfig = Boolean(
    cfg.supabaseUrl && cfg.supabaseAnonKey &&
    !String(cfg.supabaseUrl).includes('PASTE_') &&
    !String(cfg.supabaseAnonKey).includes('PASTE_') &&
    window.supabase
  );

  const client = hasConfig ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;

  function isEnabled() {
    return Boolean(cfg.useSupabaseDirect && client);
  }

  function requireClient() {
    if (!isEnabled()) {
      throw new Error('Supabase is not configured. Update assets/js/config.js with your Supabase URL and anon key.');
    }
    return client;
  }

  function generateTrackingNumber() {
    const year = new Date().getFullYear();
    const random = Math.floor(100000 + Math.random() * 900000);
    return `YL${year}${random}`;
  }

  function estimateAmount(booking) {
    const weight = Math.max(Number(booking.package_weight || 0), 1);
    const type = String(booking.delivery_type || 'express').toLowerCase();
    const base = type.includes('same') ? 3500 : type.includes('standard') ? 1800 : 2500;
    return Math.round(base + (weight * 350));
  }

  async function createBookingAndShipment(bookingData) {
    const supa = requireClient();
    const total = estimateAmount(bookingData);
    const trackingNumber = generateTrackingNumber();

    const bookingPayload = {
      sender_name: bookingData.sender_name,
      sender_phone: bookingData.sender_phone,
      sender_email: bookingData.sender_email || null,
      pickup_address: bookingData.pickup_address,
      pickup_state: bookingData.pickup_state,
      pickup_lga: bookingData.pickup_lga,
      receiver_name: bookingData.receiver_name,
      receiver_phone: bookingData.receiver_phone,
      delivery_address: bookingData.delivery_address,
      delivery_state: bookingData.delivery_state,
      delivery_lga: bookingData.delivery_lga,
      package_type: bookingData.package_type || null,
      package_weight: Number(bookingData.package_weight || 0),
      delivery_type: bookingData.delivery_type || 'express',
      special_instructions: bookingData.special_instructions || null,
      total_amount: total,
      status: 'pending',
      payment_status: 'pending'
    };

    // Static-site safe insert: use a Supabase RPC function instead of direct table insert.
    // This avoids public frontend RLS insert errors while keeping table policies protected.
    const { data: rpcResult, error: bookingError } = await supa
      .rpc('create_public_booking', { p_booking: bookingPayload });

    if (bookingError) throw bookingError;
    if (!rpcResult || rpcResult.success === false) {
      throw new Error((rpcResult && rpcResult.error) || 'Booking failed. Please try again.');
    }

    return {
      success: true,
      booking: rpcResult.booking,
      shipment: rpcResult.shipment,
      tracking_number: rpcResult.tracking_number || trackingNumber,
      total_amount: rpcResult.total_amount || total
    };
  }

  async function trackShipment(trackingNumber) {
    const supa = requireClient();
    const code = String(trackingNumber || '').trim().toUpperCase();

    const { data: viewData, error: viewError } = await supa
      .from('public_tracking_search')
      .select('*')
      .eq('tracking_number', code)
      .maybeSingle();

    if (!viewError && viewData) return viewData;

    const { data: shipment, error } = await supa
      .from('shipments')
      .select('id, tracking_number, status, current_location, estimated_delivery, created_at')
      .eq('tracking_number', code)
      .maybeSingle();

    if (error) throw error;
    if (!shipment) return null;
    return shipment;
  }

  async function getTrackingHistory(shipmentId) {
    const supa = requireClient();
    if (!shipmentId) return [];
    const { data, error } = await supa
      .from('shipment_tracking')
      .select('*')
      .eq('shipment_id', shipmentId)
      .order('timestamp', { ascending: false });
    if (error) return [];
    return data || [];
  }

  async function adminSignIn(email, password) {
    const supa = requireClient();
    const { data, error } = await supa.auth.signInWithPassword({ email, password });
    if (error) throw error;

    const { data: admin, error: adminError } = await supa
      .from('admin_users')
      .select('id,email,full_name,role,is_active')
      .eq('email', email)
      .maybeSingle();

    if (adminError) throw adminError;
    if (!admin || admin.is_active === false) {
      await supa.auth.signOut();
      throw new Error('This email is not authorized as an admin. Add it to admin_users in Supabase.');
    }
    return { session: data.session, user: data.user, admin };
  }

  async function getCurrentAdmin() {
    const supa = requireClient();
    const { data: sessionData } = await supa.auth.getSession();
    const session = sessionData && sessionData.session;
    if (!session) return null;
    const email = session.user.email;
    const { data: admin } = await supa
      .from('admin_users')
      .select('id,email,full_name,role,is_active')
      .eq('email', email)
      .maybeSingle();
    if (!admin || admin.is_active === false) return null;
    return { session, admin };
  }

  async function adminSignOut() {
    if (client) await client.auth.signOut();
  }

  async function getAllAdminData() {
    const supa = requireClient();
    const { data: bookings, error: bookingsError } = await supa
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });
    if (bookingsError) throw bookingsError;

    const { data: shipments, error: shipmentsError } = await supa
      .from('shipments')
      .select('*')
      .order('created_at', { ascending: false });
    if (shipmentsError) throw shipmentsError;

    const { data: tracking, error: trackingError } = await supa
      .from('shipment_tracking')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(500);
    if (trackingError) throw trackingError;

    const allBookings = bookings || [];
    const allShipments = shipments || [];
    const shipmentByBookingId = new Map(allShipments.map((shipment) => [shipment.booking_id, shipment]));
    const joinedBookings = allBookings.map((booking) => ({
      ...booking,
      shipment: shipmentByBookingId.get(booking.id) || null,
      tracking_number: shipmentByBookingId.get(booking.id)?.tracking_number || ''
    }));

    return {
      bookings: joinedBookings,
      shipments: allShipments,
      tracking: tracking || []
    };
  }

  function getStatsFromData(bookings, shipments) {
    const today = new Date().toISOString().slice(0, 10);
    const statusOf = (value) => String(value || '').toLowerCase().replace(/-/g, '_');
    const active = shipments.filter((shipment) => !['delivered', 'cancelled'].includes(statusOf(shipment.status)));
    const deliveredToday = shipments.filter((shipment) => statusOf(shipment.status) === 'delivered' && String(shipment.updated_at || shipment.actual_delivery || '').startsWith(today));
    const pending = bookings.filter((booking) => statusOf(booking.status) === 'pending');
    const totalRevenue = bookings.reduce((sum, booking) => sum + Number(booking.total_amount || 0), 0);
    const paidRevenue = bookings
      .filter((booking) => statusOf(booking.payment_status) === 'paid')
      .reduce((sum, booking) => sum + Number(booking.total_amount || 0), 0);
    return {
      totalBookings: bookings.length,
      totalShipments: shipments.length,
      activeShipments: active.length,
      deliveredToday: deliveredToday.length,
      pendingDeliveries: pending.length,
      totalRevenue,
      paidRevenue
    };
  }

  async function loadAdminDashboard() {
    const data = await getAllAdminData();
    return {
      ...getStatsFromData(data.bookings, data.shipments),
      recentBookings: data.bookings.slice(0, 10),
      bookings: data.bookings,
      shipments: data.shipments,
      tracking: data.tracking
    };
  }

  async function updateBookingStatus(bookingId, status, paymentStatus) {
    const supa = requireClient();
    const payload = { updated_at: new Date().toISOString() };
    if (status) payload.status = status;
    if (paymentStatus) payload.payment_status = paymentStatus;
    const { data, error } = await supa
      .from('bookings')
      .update(payload)
      .eq('id', bookingId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function updateShipmentStatus(shipmentId, status, location, estimatedDelivery) {
    const supa = requireClient();
    const payload = { updated_at: new Date().toISOString() };
    if (status) payload.status = status;
    if (location !== undefined) payload.current_location = location;
    if (estimatedDelivery !== undefined) payload.estimated_delivery = estimatedDelivery || null;
    if (status === 'delivered') payload.actual_delivery = new Date().toISOString();
    const { data, error } = await supa
      .from('shipments')
      .update(payload)
      .eq('id', shipmentId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function addTrackingEvent(shipmentId, status, location, notes) {
    const supa = requireClient();
    const payload = {
      shipment_id: shipmentId,
      status,
      location: location || null,
      notes: notes || null
    };
    const { data, error } = await supa
      .from('shipment_tracking')
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async function getBookingsForExport() {
    const data = await getAllAdminData();
    return data.bookings;
  }

  window.YegaSupabase = {
    client,
    isEnabled,
    createBookingAndShipment,
    trackShipment,
    getTrackingHistory,
    adminSignIn,
    getCurrentAdmin,
    adminSignOut,
    loadAdminDashboard,
    getAllAdminData,
    updateBookingStatus,
    updateShipmentStatus,
    addTrackingEvent,
    getBookingsForExport
  };
})();
