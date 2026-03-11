const Incident = require('../models/Incident');

// Report a new incident
exports.reportIncident = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { location, incident_type, description, latitude, longitude } = req.body;

    // Validate input
    if (!location || !incident_type || !description) {
      return res.status(400).json({
        success: false,
        message: 'Location, incident type, and description are required'
      });
    }

    const result = await Incident.create({
      user_id,
      location,
      incident_type,
      description,
      latitude,
      longitude
    });

    res.status(201).json({
      success: true,
      message: 'Incident reported successfully',
      incidentId: result.insertId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error reporting incident',
      error: error.message
    });
  }
};

// Get all incidents (Admin/Authority)
exports.getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.findAll();
    res.json({
      success: true,
      count: incidents.length,
      incidents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching incidents',
      error: error.message
    });
  }
};

// Get user's incidents
exports.getUserIncidents = async (req, res) => {
  try {
    const userId = req.user.userId;
    const incidents = await Incident.findByUserId(userId);

    res.json({
      success: true,
      count: incidents.length,
      incidents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching incidents',
      error: error.message
    });
  }
};

// Get incident details
exports.getIncidentDetails = async (req, res) => {
  try {
    const incidentId = req.params.id;
    const incident = await Incident.findById(incidentId);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }

    res.json({
      success: true,
      incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching incident details',
      error: error.message
    });
  }
};

// Update incident status
exports.updateIncidentStatus = async (req, res) => {
  try {
    const incidentId = req.params.id;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    await Incident.updateStatus(incidentId, status);

    res.json({
      success: true,
      message: 'Incident status updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating incident status',
      error: error.message
    });
  }
};

// Get incidents by status
exports.getIncidentsByStatus = async (req, res) => {
  try {
    const status = req.params.status;
    const incidents = await Incident.findByStatus(status);

    res.json({
      success: true,
      count: incidents.length,
      incidents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching incidents',
      error: error.message
    });
  }
};
