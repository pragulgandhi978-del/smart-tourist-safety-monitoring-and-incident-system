const pool = require('../config/database');

class Authority {
  // Create a new authority
  static async create(authorityData) {
    const { name, department, contact, email } = authorityData;
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'INSERT INTO authorities (name, department, contact, email) VALUES (?, ?, ?, ?)',
        [name, department, contact, email]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  // Get all authorities
  static async findAll() {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute('SELECT * FROM authorities');
      return rows;
    } finally {
      connection.release();
    }
  }

  // Get authority by ID
  static async findById(authorityId) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM authorities WHERE authority_id = ?',
        [authorityId]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }

  // Get authorities by department
  static async findByDepartment(department) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM authorities WHERE department = ?',
        [department]
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Update authority
  static async update(authorityId, authorityData) {
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'UPDATE authorities SET name = ?, contact = ?, email = ? WHERE authority_id = ?',
        [authorityData.name, authorityData.contact, authorityData.email, authorityId]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  // Delete authority
  static async delete(authorityId) {
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'DELETE FROM authorities WHERE authority_id = ?',
        [authorityId]
      );
      return result;
    } finally {
      connection.release();
    }
  }
}

module.exports = Authority;
