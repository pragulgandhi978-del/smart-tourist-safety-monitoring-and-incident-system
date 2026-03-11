// UI Module Functions

function showModule(moduleName) {
  // Hide all modules
  const modules = document.querySelectorAll('.module');
  modules.forEach(module => {
    module.classList.add('hidden');
  });

  // Show selected module
  const selectedModule = document.getElementById(moduleName);
  if (selectedModule) {
    selectedModule.classList.remove('hidden');

    // Load data for specific modules
    if (moduleName === 'view-incidents') {
      loadUserIncidents();
    } else if (moduleName === 'view-all-incidents') {
      loadAllIncidents();
    } else if (moduleName === 'authority-dashboard') {
      loadDashboardStats();
      loadAuthorities();
    } else if (moduleName === 'manage-authorities') {
      loadAuthoritiesList();
    } else if (moduleName === 'tourist-dashboard') {
      displayTouristDashboard();
    }
  }
}

function displayTouristDashboard() {
  if (!currentUser || currentUser.role !== 'tourist') {
    showModule('login');
  }
}

async function loadUserIncidents() {
  const result = await getUserIncidents();
  const container = document.getElementById('incidentslist');

  if (result.success && result.incidents.length > 0) {
    container.innerHTML = result.incidents.map(incident => `
      <div class="incident-card">
        <h3>${incident.incident_type.toUpperCase()}</h3>
        <p><strong>Location:</strong> ${incident.location}</p>
        <p><strong>Description:</strong> ${incident.description}</p>
        <p><strong>Date:</strong> ${new Date(incident.timestamp).toLocaleString()}</p>
        <span class="status-badge status-${incident.status}">${incident.status.toUpperCase()}</span>
      </div>
    `).join('');
  } else {
    container.innerHTML = '<p>No incidents reported yet.</p>';
  }
}

async function loadAllIncidents() {
  const result = await getAllIncidents();
  const container = document.getElementById('allIncidentsList');

  if (result.success && result.incidents.length > 0) {
    container.innerHTML = result.incidents.map(incident => `
      <div class="incident-card">
        <h3>${incident.incident_type.toUpperCase()}</h3>
        <p><strong>Location:</strong> ${incident.location}</p>
        <p><strong>Description:</strong> ${incident.description}</p>
        <p><strong>Date:</strong> ${new Date(incident.timestamp).toLocaleString()}</p>
        <p><strong>Reporter ID:</strong> ${incident.user_id}</p>
        <span class="status-badge status-${incident.status}">${incident.status.toUpperCase()}</span>
        <button onclick="updateStatus(${incident.incident_id})">Update Status</button>
      </div>
    `).join('');
  } else {
    container.innerHTML = '<p>No incidents found.</p>';
  }
}

async function loadDashboardStats() {
  const result = await getDashboardStats();
  const container = document.getElementById('dashStats');

  if (result.success) {
    container.innerHTML = `
      <div class="stat-card">
        <h3>${result.stats.totalIncidents || 0}</h3>
        <p>Total Incidents</p>
      </div>
      <div class="stat-card">
        <h3>${result.stats.reportedIncidents || 0}</h3>
        <p>Reported</p>
      </div>
      <div class="stat-card">
        <h3>${result.stats.inProgressIncidents || 0}</h3>
        <p>In Progress</p>
      </div>
      <div class="stat-card">
        <h3>${result.stats.resolvedIncidents || 0}</h3>
        <p>Resolved</p>
      </div>
    `;
  }
}

async function loadAuthorities() {
  const result = await getAuthorities();
  const container = document.getElementById('contactsList');

  if (result.success && result.authorities.length > 0) {
    container.innerHTML = result.authorities.map(auth => `
      <div class="authority-card">
        <h3>${auth.name}</h3>
        <p><strong>Department:</strong> ${auth.department}</p>
        <p><strong>Contact:</strong> ${auth.contact}</p>
        <p><strong>Email:</strong> ${auth.email || 'N/A'}</p>
      </div>
    `).join('');
  }
}

async function loadAuthoritiesList() {
  const result = await getAuthorities();
  const container = document.getElementById('authoritiesList');

  if (result.success && result.authorities.length > 0) {
    container.innerHTML = result.authorities.map(auth => `
      <div class="authority-card">
        <h3>${auth.name}</h3>
        <p><strong>Department:</strong> ${auth.department}</p>
        <p><strong>Contact:</strong> ${auth.contact}</p>
        <p><strong>Email:</strong> ${auth.email || 'N/A'}</p>
      </div>
    `).join('');
  }
}

function getStatusBadgeClass(status) {
  const statusMap = {
    'reported': 'status-reported',
    'in_progress': 'status-in-progress',
    'resolved': 'status-resolved'
  };
  return statusMap[status] || 'status-reported';
}

function displayAlert(message, type = 'info') {
  alert(message);
}
