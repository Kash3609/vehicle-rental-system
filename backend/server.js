const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const vehicleRoutes = require('./routes/vehicleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

dotenv.config();  // .env file load karo

const app = express();
app.use(cors({
  origin: 'http://localhost:3000',  // Frontend ka URL allow karo
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));  // CORS enable karo frontend ke liye
app.use(express.json());  // JSON data handle karne ke liye

// MongoDB connect karo
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes use karo
app.use('/api/vehicles', vehicleRoutes);  // Vehicles ke endpoints
app.use('/api/bookings', bookingRoutes);  // Bookings ke endpoints

// Root route test ke liye
app.get('/', (req, res) => {
  res.send('Backend is running! Welcome to Vehicle Rental System');
});

const port = process.env.PORT || 5001;  // Port set karo
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});