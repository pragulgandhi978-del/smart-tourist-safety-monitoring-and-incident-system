-- Smart Tourist Safety and Incident System - Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS smart_tourist_safety;
USE smart_tourist_safety;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    role ENUM('tourist', 'authority', 'admin') DEFAULT 'tourist',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Incidents Table
CREATE TABLE IF NOT EXISTS incidents (
    incident_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    location VARCHAR(255) NOT NULL,
    incident_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    status ENUM('reported', 'in_progress', 'resolved') DEFAULT 'reported',
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Authorities Table
CREATE TABLE IF NOT EXISTS authorities (
    authority_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    contact VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Locations Table (for live location sharing)
CREATE TABLE IF NOT EXISTS locations (
    location_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    location_name VARCHAR(255),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_incident_user ON incidents(user_id);
CREATE INDEX idx_incident_status ON incidents(status);
CREATE INDEX idx_incident_timestamp ON incidents(timestamp);
CREATE INDEX idx_location_user ON locations(user_id);
CREATE INDEX idx_location_timestamp ON locations(timestamp);

-- Insert sample data (optional)
-- Sample users
INSERT INTO users (name, email, password, phone, role) VALUES
('John Tourist', 'tourist@example.com', '$2a$10$example_hash', '9876543210', 'tourist'),
('Police Authority', 'police@example.com', '$2a$10$example_hash', '1234567890', 'authority'),
('Admin User', 'admin@example.com', '$2a$10$example_hash', '5555555555', 'admin');

-- Sample authorities
INSERT INTO authorities (name, department, contact, email) VALUES
('City Police', 'Police Department', '100', 'police@city.gov'),
('Fire Department', 'Emergency Services', '101', 'fire@city.gov'),
('Medical Emergency', 'Health Services', '102', 'medical@city.gov');

-- Sample incidents
INSERT INTO incidents (user_id, location, incident_type, description, latitude, longitude, status) VALUES
(1, 'Main Street', 'theft', 'Wallet stolen from bag', 40.7128, -74.0060, 'reported'),
(1, 'Central Park', 'accident', 'Minor car accident', 40.7829, -73.9654, 'in_progress');
