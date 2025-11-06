const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');  // Path check kar le

router.get('/', vehicleController.getAllVehicles);
router.post('/', vehicleController.createVehicle);
router.put('/:id', vehicleController.updateVehicle);  // Yeh line error de rhi thi
router.delete('/:id', vehicleController.deleteVehicle);

module.exports = router;