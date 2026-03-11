const pool = require('../config/database');

class User {
  // Create a new user
  static async create(userData) {
    const { name, email, password, phone, role } = userData;
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
        [name, email, password, phone, role || 'tourist']
      );
      return result;
    } finally {
      connection.release();
    }
  }

  // Find user by email
  static async findByEmail(email) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }

  // Find user by ID
  static async findById(userId) {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM users WHERE user_id = ?',
        [userId]
      );
      return rows[0];
    } finally {
      connection.release();
    }
  }

  // Get all users
  static async findAll() {
    const connection = await pool.getConnection();
    
    try {
      const [rows] = await connection.execute('SELECT * FROM users');
      return rows;
    } finally {
      connection.release();
    }
  }

  // Update user
  static async update(userId, userData) {
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'UPDATE users SET name = ?, phone = ? WHERE user_id = ?',
        [userData.name, userData.phone, userId]
      );
      return result;
    } finally {
      connection.release();
    }
  }

  // Delete user
  static async delete(userId) {
    const connection = await pool.getConnection();
    
    try {
      const [result] = await connection.execute(
        'DELETE FROM users WHERE user_id = ?',
        [userId]
      );
      return result;
    } finally {
      connection.release();
    }
  }
}

module.exports = User;
