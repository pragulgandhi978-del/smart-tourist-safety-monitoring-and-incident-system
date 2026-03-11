const express = require('express');
const incidentController = require('../controllers/incidentController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Protected routes
router.post('/report', authMiddleware, incidentController.reportIncident);
router.get('/my-incidents', authMiddleware, incidentController.getUserIncidents);
router.get('/:id', authMiddleware, incidentController.getIncidentDetails);

// Admin and Authority routes
router.get('/', authMiddleware, roleMiddleware(['admin', 'authority']), incidentController.getAllIncidents);
router.get('/status/:status', authMiddleware, roleMiddleware(['admin', 'authority']), incidentController.getIncidentsByStatus);
router.put('/:id/status', authMiddleware, roleMiddleware(['admin', 'authority']), incidentController.updateIncidentStatus);

module.exports = router;
