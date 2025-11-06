const Booking = require('../models/Booking');  // Models se import
const Vehicle = require('../models/Vehicle');  // Vehicle check ke liye

// Create a new booking (with availability check)
exports.createBooking = async (req, res) => {
  try {
    const { vehicleId, startDate, endDate, userId } = req.body;  // Request se data lo

    // Check vehicle availability (simple check: agar vehicle available hai)
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle || !vehicle.availability) {
      return res.status(400).json({ message: 'Vehicle is not available' });
    }

    // Basic date conflict check (real app mein advanced logic add karo)
    const existingBooking = await Booking.findOne({
      vehicleId,
      status: 'confirmed',
      $or: [
        { startDate: { $lte: endDate, $gte: startDate } },  // Overlapping dates
        { endDate: { $gte: startDate, $lte: endDate } },
      ],
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'Vehicle is already booked for these dates' });
    }

    const totalPrice = vehicle.pricePerDay * ((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));  // Simple price calculation

    const newBooking = new Booking({
      userId,
      vehicleId,
      startDate,
      endDate,
      totalPrice,
    });

    await newBooking.save();
    res.status(201).json(newBooking);  // Success response
  } catch (error) {
    res.status(400).json({ message: 'Error creating booking', error: error.message });
  }
};

// Get all bookings (for admin or user)
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('vehicleId').populate('userId');  // Vehicle and user details fetch karo
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
};

// Cancel a booking (by ID)
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status: 'cancelled' }, { new: true });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json(booking);
  } catch (error) {
    res.status(400).json({ message: 'Error cancelling booking', error: error.message });
  }
};