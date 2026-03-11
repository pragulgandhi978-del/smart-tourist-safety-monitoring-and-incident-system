const pool = require('../config/database');

class Incident {
  // Create a new incident
  static async create(incidentData) {
    const { user_id, location, incident_type, description, latitude, longitude } = incidentData;
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'INSERT INTO incidents (user_id, location, incident_type, description, latitude, longitude, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [user_id, location, incident_type, description, latitude, longitude, 'reported']
      );
      return result;
    } finally {
      connection.release();
    }
  }

  // Get all incidents
  static async findAll() {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM incidents ORDER BY timestamp DESC'
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Get incident by ID
  static async findById(incidentId) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM incidents WHERE incident_id = ?',
        [incidentId]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }

  // Get incidents by user ID
  static async findByUserId(userId) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM incidents WHERE user_id = ? ORDER BY timestamp DESC',
        [userId]
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Update incident status
  static async updateStatus(incidentId, status) {
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'UPDATE incidents SET status = ? WHERE incident_id = ?',
        [status, incidentId]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  // Get incidents by status
  static async findByStatus(status) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM incidents WHERE status = ? ORDER BY timestamp DESC',
        [status]
      );
      return rows;
    } finally {
      connection.release();
    }
  }
}

module.exports = Incident;
