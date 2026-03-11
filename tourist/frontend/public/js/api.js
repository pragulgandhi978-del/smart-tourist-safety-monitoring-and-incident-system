const API_BASE_URL = 'http://localhost:3000/api';

let token = localStorage.getItem('token');
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

// Authentication API calls
async function register(name, email, password, phone, role) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password, phone, role })
    });
    return await response.json();
  } catch (error) {
    console.error('Registration error:', error);
    return { success: false, message: 'Registration failed' };
  }
}

async function login(email, password) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });
    return await response.json();
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Login failed' };
  }
}

async function getUserProfile() {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  } catch (error) {
    console.error('Profile fetch error:', error);
    return { success: false };
  }
}

// Incident API calls
async function reportIncident(location, incident_type, description, latitude, longitude) {
  try {
    const response = await fetch(`${API_BASE_URL}/incidents/report`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ location, incident_type, description, latitude, longitude })
    });
    return await response.json();
  } catch (error) {
    console.error('Report incident error:', error);
    return { success: false, message: 'Failed to report incident' };
  }
}

async function getUserIncidents() {
  try {
    const response = await fetch(`${API_BASE_URL}/incidents/my-incidents`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  } catch (error) {
    console.error('Fetch incidents error:', error);
    return { success: false, incidents: [] };
  }
}

async function getAllIncidents() {
  try {
    const response = await fetch(`${API_BASE_URL}/incidents`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  } catch (error) {
    console.error('Fetch all incidents error:', error);
    return { success: false, incidents: [] };
  }
}

async function updateIncidentStatus(incidentId, status) {
  try {
    const response = await fetch(`${API_BASE_URL}/incidents/${incidentId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    return await response.json();
  } catch (error) {
    console.error('Update status error:', error);
    return { success: false };
  }
}

// Location API calls
async function shareLocation(latitude, longitude, location_name) {
  try {
    const response = await fetch(`${API_BASE_URL}/location/share`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ latitude, longitude, location_name })
    });
    return await response.json();
  } catch (error) {
    console.error('Share location error:', error);
    return { success: false, message: 'Failed to share location' };
  }
}

// Authority API calls
async function getAuthorities() {
  try {
    const response = await fetch(`${API_BASE_URL}/authority/agencies`);
    return await response.json();
  } catch (error) {
    console.error('Fetch authorities error:', error);
    return { success: false, authorities: [] };
  }
}

async function getDashboardStats() {
  try {
    const response = await fetch(`${API_BASE_URL}/authority/dashboard/stats`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return { success: false, stats: {} };
  }
}

async function addAuthority(name, department, contact, email) {
  try {
    const response = await fetch(`${API_BASE_URL}/authority/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name, department, contact, email })
    });
    return await response.json();
  } catch (error) {
    console.error('Add authority error:', error);
    return { success: false };
  }
}

async function respondToIncident(incidentId, response, action) {
  try {
    const res = await fetch(`${API_BASE_URL}/authority/incidents/${incidentId}/respond`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ response, action })
    });
    return await res.json();
  } catch (error) {
    console.error('Respond to incident error:', error);
    return { success: false };
  }
}
