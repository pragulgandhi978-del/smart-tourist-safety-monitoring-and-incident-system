const express = require('express');
const locationController = require('../controllers/locationController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Share live location (Protected)
router.post('/share', authMiddleware, locationController.shareLocation);

// Get user location (Protected - Authority/Admin can view others)
router.get('/user/:userId', authMiddleware, roleMiddleware(['authority', 'admin']), locationController.getUserLocation);

// Get all locations (Admin only)
router.get('/', authMiddleware, roleMiddleware(['admin']), locationController.getAllLocations);

module.exports = router;
