# Smart Tourist Safety and Incident System

A comprehensive digital platform designed to improve the safety of tourists while traveling by enabling them to report incidents, send emergency alerts, and share their location with authorities.

## 📋 Table of Contents
- [Project Description](#project-description)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [System Architecture](#system-architecture)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Database Design](#database-design)
- [Future Enhancements](#future-enhancements)
- [License](#license)

## 📝 Project Description

The Smart Tourist Safety and Incident System provides a centralized digital platform to help tourists report incidents quickly and efficiently. Tourists face challenges like theft, accidents, harassment, and getting lost in unfamiliar locations. This system bridges the gap between tourists and local authorities by enabling:

- Easy incident reporting
- Real-time location sharing
- Emergency SOS alerts
- Quick authority response
- Centralized incident management

## ✨ Features

### Tourist Module
- User Registration and Login
- SOS Emergency Button for quick alerts
- Report Incidents with detailed information
- Share Live Location with authorities
- View and track own incidents
- Emergency contacts list

### Authority Module
- Receive incident alerts in real-time
- View tourist locations
- Update incident status
- Respond to emergency requests
- Dashboard with incident statistics
- View incidents by status

### Admin Module
- Monitor all incidents in the system
- Manage user accounts
- Manage authority agencies
- Generate system reports
- Access comprehensive analytics

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Responsive Design

### Backend
- Node.js
- Express.js
- JWT Authentication
- Bcryptjs for password hashing
- CORS for cross-origin requests

### Database
- MySQL
- Connection pooling with mysql2

### Tools & Platforms
- Visual Studio Code
- Git & GitHub
- Postman (for API testing)
- XAMPP/Local MySQL Server

## 🏗️ System Architecture

```
Tourist Mobile/Web App
        |
        | Internet / API Request
        v
Application Server (Backend - Node.js/Express)
        |
        | Business Logic Processing
        v
Database Server (MySQL)
|--- Users Table
|--- Incidents Table
|--- Authorities Table
|--- Locations Table
        |
        v
Admin Dashboard & Authority Panel
```

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn package manager

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart_tourist_safety
JWT_SECRET=your-secret-key-change-this
NODE_ENV=development
```

5. Create database and run schema:
```bash
mysql -u root -p < ../database/schema.sql
```

6. Start the server:
```bash
npm start
# or for development with nodemon
npm run dev
```

### Frontend Setup

1. Open frontend folder:
```bash
cd frontend
```

2. Update API base URL in `public/js/api.js` if needed

3. Serve the frontend (using any web server or VS Code Live Server):
```bash
# Using Python
python -m http.server 8000

# Or use VS Code Live Server extension
```

4. Access the application at `http://localhost:8000`

## 🚀 Usage

### For Tourists
1. Register with your details
2. Login to your account
3. Use the SOS button for emergencies
4. Report incidents with location and description
5. Share your live location with authorities
6. Track your reported incidents

### For Authorities
1. Login with authority credentials
2. View dashboard statistics
3. See all reported incidents
4. Update incident status
5. Access emergency contacts
6. View incident map

### For Admins
1. Login with admin credentials
2. Manage user accounts
3. Add and manage authorities
4. Generate system reports
5. Monitor overall system health

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Incidents
- `POST /api/incidents/report` - Report incident (Protected)
- `GET /api/incidents/my-incidents` - Get user's incidents (Protected)
- `GET /api/incidents` - Get all incidents (Authority/Admin)
- `GET /api/incidents/:id` - Get incident details (Protected)
- `GET /api/incidents/status/:status` - Get incidents by status (Authority/Admin)
- `PUT /api/incidents/:id/status` - Update incident status (Authority/Admin)

### Authorities
- `GET /api/authority/agencies` - Get all authorities
- `GET /api/authority/by-department/:department` - Get by department
- `POST /api/authority/add` - Add new authority (Admin)
- `GET /api/authority/dashboard/stats` - Dashboard stats (Authority/Admin)
- `POST /api/authority/incidents/:id/respond` - Respond to incident (Authority/Admin)

### Location
- `POST /api/location/share` - Share location (Protected)
- `GET /api/location/user/:userId` - Get user location (Authority/Admin)
- `GET /api/location` - Get all locations (Admin)

## 🗄️ Database Design

### Users Table
```
- user_id (Primary Key)
- name
- email (Unique)
- password (hashed)
- phone
- role (tourist/authority/admin)
- created_at, updated_at
```

### Incidents Table
```
- incident_id (Primary Key)
- user_id (Foreign Key)
- location
- incident_type
- description
- latitude, longitude
- status (reported/in_progress/resolved)
- timestamp
```

### Authorities Table
```
- authority_id (Primary Key)
- name
- department
- contact
- email
- created_at
```

### Locations Table
```
- location_id (Primary Key)
- user_id (Foreign Key)
- latitude, longitude
- location_name
- timestamp
```

## 🔐 Security Features
- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control
- CORS protection
- SQL injection prevention with prepared statements
- Input validation and sanitization

## 🚀 Future Enhancements
- AI-based risk detection algorithms
- Multilingual support (English, Spanish, French, Mandarin)
- Voice-based SOS system
- Integration with government tourism departments
- Mobile app (React Native/Flutter)
- Real-time map integration (Google Maps API)
- SMS notifications for incidents
- Incident history analytics
- Predictive safety zones
- Machine learning for incident patterns

## 📄 License
This project is developed for educational purposes.

## 👤 Author
**Ragul Gandhi**
- B.Tech IT Student

## 📞 Contact & Support
For issues, feature requests, or contributions, please open an issue on GitHub or contact the development team.

## 🎓 Learning Outcomes
This project demonstrates:
- Full-stack web development
- RESTful API design
- Database management
- Authentication & authorization
- Frontend-backend integration
- Real-time incident management
- Role-based access control

---

**Last Updated:** March 2026
**Status:** Active Development
