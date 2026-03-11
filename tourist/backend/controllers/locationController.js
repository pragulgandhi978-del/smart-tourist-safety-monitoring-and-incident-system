const pool = require('../config/database');

// Share live location
exports.shareLocation = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { latitude, longitude, location_name } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }

    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'INSERT INTO locations (user_id, latitude, longitude, location_name) VALUES (?, ?, ?, ?)',
        [user_id, latitude, longitude, location_name]
      );

      res.status(201).json({
        success: true,
        message: 'Location shared successfully',
        locationId: result.insertId
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sharing location',
      error: error.message
    });
  }
};

// Get user location
exports.getUserLocation = async (req, res) => {
  try {
    const userId = req.params.userId;
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM locations WHERE user_id = ? ORDER BY timestamp DESC LIMIT 1',
        [userId]
      );

      if (!rows.length) {
        return res.status(404).json({
          success: false,
          message: 'No location found'
        });
      }

      res.json({
        success: true,
        location: rows[0]
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching location',
      error: error.message
    });
  }
};

// Get all locations
exports.getAllLocations = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM locations ORDER BY timestamp DESC'
      );

      res.json({
        success: true,
        count: rows.length,
        locations: rows
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching locations',
      error: error.message
    });
  }
};
