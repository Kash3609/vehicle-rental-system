const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  vehicleId: String,
  startDate: Date,
  endDate: Date,
  userId: String,
  status: { type: String, default: 'pending' },
  totalPrice: Number,
});

module.exports = mongoose.model('Booking', bookingSchema);