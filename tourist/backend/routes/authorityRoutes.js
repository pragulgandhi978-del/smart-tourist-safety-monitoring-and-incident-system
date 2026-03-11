const express = require('express');
const authorityController = require('../controllers/authorityController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all authorities (public)
router.get('/agencies', authorityController.getAllAuthorities);
router.get('/by-department/:department', authorityController.getByDepartment);

// Admin routes
router.post('/add', authMiddleware, roleMiddleware(['admin']), authorityController.addAuthority);

// Authority and Admin routes
router.get('/dashboard/stats', authMiddleware, roleMiddleware(['authority', 'admin']), authorityController.getDashboardStats);
router.post('/incidents/:id/respond', authMiddleware, roleMiddleware(['authority', 'admin']), authorityController.respondToIncident);

module.exports = router;
