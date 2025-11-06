const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');  // Controllers se import

router.post('/', bookingController.createBooking);  // POST /api/bookings – Nayi booking create karne ke liye
router.get('/', bookingController.getBookings);  // GET /api/bookings – Sab bookings fetch karne ke liye
router.put('/:id/cancel', bookingController.cancelBooking);  // PUT /api/bookings/:id/cancel – Booking cancel karne ke liye

module.exports = router;