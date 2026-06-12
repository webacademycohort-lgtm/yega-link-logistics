const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (userId, email, role = 'user') => {
  return jwt.sign(
    {
      userId,
      email,
      role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Generate tracking number
const generateTrackingNumber = () => {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substr(2, 9).toUpperCase();
  return `YL${timestamp}${randomStr}`;
};

// Validate email
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number (Nigeria format)
const isValidPhone = (phone) => {
  const phoneRegex = /^(\+234|0)[789]\d{9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
  }).format(amount);
};

// Calculate delivery fee based on distance and package type
const calculateDeliveryFee = (distance, packageType, deliveryType) => {
  const baseRates = {
    documents: 1500,
    parcel: 2000,
    fragile: 3000,
    electronics: 3500,
    others: 2500,
  };

  const deliveryMultipliers = {
    same_day: 2.5,
    express: 1.8,
    standard: 1.0,
  };

  const baseRate = baseRates[packageType] || 2000;
  const distanceFee = Math.ceil((distance || 10) * 50);
  const deliveryMultiplier = deliveryMultipliers[deliveryType] || 1.0;

  return Math.round((baseRate + distanceFee) * deliveryMultiplier);
};

// Send email notification (placeholder)
const sendEmailNotification = async (email, subject, message) => {
  // Implement actual email sending using SMTP
  console.log(`Email sent to ${email}: ${subject}`);
  return { success: true, message: 'Email sent' };
};

// Send SMS notification (placeholder)
const sendSMSNotification = async (phone, message) => {
  // Implement actual SMS sending using third-party service
  console.log(`SMS sent to ${phone}: ${message}`);
  return { success: true, message: 'SMS sent' };
};

module.exports = {
  generateToken,
  generateTrackingNumber,
  isValidEmail,
  isValidPhone,
  formatCurrency,
  calculateDeliveryFee,
  sendEmailNotification,
  sendSMSNotification,
};
