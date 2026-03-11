// Main event handlers

function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  login(email, password).then(result => {
    if (result.success) {
      token = result.token;
      currentUser = result.user;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));

      // Route to appropriate dashboard
      if (currentUser.role === 'tourist') {
        showModule('tourist-dashboard');
      } else if (currentUser.role === 'authority') {
        showModule('authority-dashboard');
      } else if (currentUser.role === 'admin') {
        showModule('admin-dashboard');
      }

      displayAlert('Login successful!', 'success');
    } else {
      displayAlert(result.message || 'Login failed', 'error');
    }
  });
}

function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const phone = document.getElementById('regPhone').value;
  const role = document.getElementById('regRole').value;

  register(name, email, password, phone, role).then(result => {
    if (result.success) {
      displayAlert('Registration successful! Please login.', 'success');
      document.getElementById('regName').value = '';
      document.getElementById('regEmail').value = '';
      document.getElementById('regPassword').value = '';
      document.getElementById('regPhone').value = '';
      document.getElementById('regRole').value = '';
      showModule('login');
    } else {
      displayAlert(result.message || 'Registration failed', 'error');
    }
  });
}

function handleLogout() {
  token = null;
  currentUser = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  showModule('login');
  displayAlert('Logged out successfully', 'success');
}

function handleSOS() {
  if (!currentUser) {
    displayAlert('Please login to send SOS', 'error');
    return;
  }

  reportIncident('Emergency', 'emergency', 'SOS Emergency Alert', null, null).then(result => {
    if (result.success) {
      displayAlert('🆘 SOS Alert sent to authorities!', 'success');
      showModule('tourist-dashboard');
    } else {
      displayAlert('Failed to send SOS alert', 'error');
    }
  });
}

function handleReportIncident(event) {
  event.preventDefault();

  if (!currentUser) {
    displayAlert('Please login to report incidents', 'error');
    return;
  }

  const location = document.getElementById('incLocation').value;
  const incident_type = document.getElementById('incType').value;
  const description = document.getElementById('incDescription').value;
  const latitude = document.getElementById('incLatitude').value || null;
  const longitude = document.getElementById('incLongitude').value || null;

  reportIncident(location, incident_type, description, latitude, longitude).then(result => {
    if (result.success) {
      displayAlert('Incident reported successfully!', 'success');
      document.getElementById('incLocation').value = '';
      document.getElementById('incType').value = '';
      document.getElementById('incDescription').value = '';
      document.getElementById('incLatitude').value = '';
      document.getElementById('incLongitude').value = '';
      showModule('tourist-dashboard');
    } else {
      displayAlert(result.message || 'Failed to report incident', 'error');
    }
  });
}

function handleShareLocation(event) {
  event.preventDefault();

  if (!currentUser) {
    displayAlert('Please login to share location', 'error');
    return;
  }

  const latitude = document.getElementById('locLatitude').value;
  const longitude = document.getElementById('locLongitude').value;
  const location_name = document.getElementById('locName').value;

  if (!latitude || !longitude) {
    displayAlert('Please provide location coordinates', 'error');
    return;
  }

  shareLocation(latitude, longitude, location_name).then(result => {
    if (result.success) {
      displayAlert('Location shared successfully!', 'success');
      document.getElementById('locName').value = '';
      document.getElementById('locLatitude').value = '';
      document.getElementById('locLongitude').value = '';
      showModule('tourist-dashboard');
    } else {
      displayAlert(result.message || 'Failed to share location', 'error');
    }
  });
}

function getGeolocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      document.getElementById('locLatitude').value = position.coords.latitude.toFixed(6);
      document.getElementById('locLongitude').value = position.coords.longitude.toFixed(6);
      displayAlert('Location retrieved successfully!', 'success');
    }, error => {
      displayAlert('Unable to get location: ' + error.message, 'error');
    });
  } else {
    displayAlert('Geolocation is not supported by your browser', 'error');
  }
}

function handleAddAuthority(event) {
  event.preventDefault();

  if (!currentUser || currentUser.role !== 'admin') {
    displayAlert('Only admins can add authorities', 'error');
    return;
  }

  const name = document.getElementById('authName').value;
  const department = document.getElementById('authDept').value;
  const contact = document.getElementById('authContact').value;
  const email = document.getElementById('authEmail').value;

  addAuthority(name, department, contact, email).then(result => {
    if (result.success) {
      displayAlert('Authority added successfully!', 'success');
      document.getElementById('authName').value = '';
      document.getElementById('authDept').value = '';
      document.getElementById('authContact').value = '';
      document.getElementById('authEmail').value = '';
      loadAuthoritiesList();
    } else {
      displayAlert(result.message || 'Failed to add authority', 'error');
    }
  });
}

function updateStatus(incidentId) {
  const newStatus = prompt('Enter new status (reported/in_progress/resolved):');
  if (newStatus) {
    updateIncidentStatus(incidentId, newStatus).then(result => {
      if (result.success) {
        displayAlert('Status updated successfully!', 'success');
        loadAllIncidents();
      } else {
        displayAlert('Failed to update status', 'error');
      }
    });
  }
}

// Check if user is already logged in on page load
window.addEventListener('load', () => {
  if (token && currentUser) {
    if (currentUser.role === 'tourist') {
      showModule('tourist-dashboard');
    } else if (currentUser.role === 'authority') {
      showModule('authority-dashboard');
    } else if (currentUser.role === 'admin') {
      showModule('admin-dashboard');
    }
  } else {
    showModule('login');
  }
});
