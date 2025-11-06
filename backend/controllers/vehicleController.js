const Vehicle = require('../models/Vehicle');  // Models folder se import karo

// Get all vehicles
exports.getAllVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();  // Database se sab vehicles fetch karo
    res.status(200).json(vehicles);  // Response mein data bhejo
  } catch (error) {
    res.status(500).json({ message: 'Error fetching vehicles', error: error.message });
  }
};

// Create a new vehicle
exports.createVehicle = async (req, res) => {
  try {
    const newVehicle = new Vehicle(req.body);  // Request body se data lo
    await newVehicle.save();  // Database mein save karo
    res.status(201).json(newVehicle);  // Success response
  } catch (error) {
    res.status(400).json({ message: 'Error creating vehicle', error: error.message });
  }
};

// Update a vehicle (by ID)
exports.updateVehicle = async (req, res) => {
  try {
    const updatedVehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedVehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(200).json(updatedVehicle);
  } catch (error) {
    res.status(400).json({ message: 'Error updating vehicle', error: error.message });
  }
};

// Delete a vehicle (by ID)
exports.deleteVehicle = async (req, res) => {
  try {
    const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!deletedVehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(200).json({ message: 'Vehicle deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting vehicle', error: error.message });
  }
};