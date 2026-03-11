const Authority = require('../models/Authority');
const Incident = require('../models/Incident');

// Get all authorities
exports.getAllAuthorities = async (req, res) => {
  try {
    const authorities = await Authority.findAll();
    res.json({
      success: true,
      count: authorities.length,
      authorities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching authorities',
      error: error.message
    });
  }
};

// Get authority by department
exports.getByDepartment = async (req, res) => {
  try {
    const department = req.params.department;
    const authorities = await Authority.findByDepartment(department);

    res.json({
      success: true,
      count: authorities.length,
      authorities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching authorities',
      error: error.message
    });
  }
};

// Add new authority (Admin only)
exports.addAuthority = async (req, res) => {
  try {
    const { name, department, contact, email } = req.body;

    if (!name || !department || !contact) {
      return res.status(400).json({
        success: false,
        message: 'Name, department, and contact are required'
      });
    }

    const result = await Authority.create({
      name,
      department,
      contact,
      email
    });

    res.status(201).json({
      success: true,
      message: 'Authority added successfully',
      authorityId: result.insertId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding authority',
      error: error.message
    });
  }
};

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const allIncidents = await Incident.findAll();
    const reportedIncidents = await Incident.findByStatus('reported');
    const inProgressIncidents = await Incident.findByStatus('in_progress');
    const resolvedIncidents = await Incident.findByStatus('resolved');

    res.json({
      success: true,
      stats: {
        totalIncidents: allIncidents.length,
        reportedIncidents: reportedIncidents.length,
        inProgressIncidents: inProgressIncidents.length,
        resolvedIncidents: resolvedIncidents.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics',
      error: error.message
    });
  }
};

// Respond to incident
exports.respondToIncident = async (req, res) => {
  try {
    const incidentId = req.params.id;
    const { response, action } = req.body;

    if (!response) {
      return res.status(400).json({
        success: false,
        message: 'Response is required'
      });
    }

    // Update incident status
    await Incident.updateStatus(incidentId, action || 'in_progress');

    res.json({
      success: true,
      message: 'Response sent successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error responding to incident',
      error: error.message
    });
  }
};
