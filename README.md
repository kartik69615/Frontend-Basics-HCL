# Healthcare Portal Frontend

A comprehensive React-based healthcare portal application with secure authentication, patient dashboards, provider views, and wellness goal tracking.

## Features

### 1. Secure Authentication System
- Login and registration for patients and healthcare providers
- JWT-based session management with expiration
- Password security measures
- Role-based access control

### 2. Patient Dashboard
- Wellness goals progress tracking (steps, sleep, water intake)
- Preventive care reminders
- Health tip of the day

### 3. Profile Management
- View and edit profile information
- Health information fields (allergies, medications)
- Emergency contact information

### 4. Healthcare Provider View
- View assigned patients
- Patient compliance status tracking
- Detailed patient goals and preventive care information

### 5. Public Health Information Page
- General health information
- Privacy policy and data usage information

### 6. Goal Tracker
- Log daily wellness goals (steps, sleep, water)
- Track progress over time
- View goal history

### 7. Privacy & Security Measures
- User action logging for data access
- Consent checkbox during registration
- Secure token management

## Project Structure

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Navbar/
│   │   └── ProtectedRoute/
│   ├── context/            # React Context providers
│   │   └── AuthContext.js
│   ├── pages/              # Page components
│   │   ├── Dashboard/
│   │   ├── Goals/
│   │   ├── HealthInfo/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Profile/
│   │   ├── Provider/
│   │   └── Register/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### For Patients:
1. Register or login as a patient
2. Access your dashboard to view wellness goals and reminders
3. Update your profile with health information
4. Log daily goals in the Goal Tracker
5. View public health information

### For Healthcare Providers:
1. Register or login as a healthcare provider
2. View assigned patients and their compliance status
3. Click on patients to see detailed goals and preventive care information

## Reusable Components

All UI components are designed to be reusable:
- **Button**: Customizable button with variants (primary, secondary, success, danger)
- **Input**: Form input with label, error handling, and validation
- **Card**: Container component for content sections
- **Modal**: Popup modal for displaying detailed information
- **Navbar**: Navigation bar with role-based menu items

## Security Features

- JWT token-based authentication
- Token expiration handling
- User action logging for security auditing
- Protected routes based on user roles
- Data access logging

## Technologies Used

- React 18.2.0
- React Router DOM 6.20.0
- CSS3 for styling
- LocalStorage for data persistence (demo purposes)

## Notes

- This is a frontend-only implementation
- Authentication uses mock JWT tokens (replace with real API calls in production)
- Data is stored in localStorage (replace with backend API in production)
- Security logging is done via console.log (replace with proper logging service in production)

## Future Enhancements

- Connect to backend API
- Implement real JWT token validation
- Add data visualization charts
- Implement real-time notifications
- Add file upload for medical documents
- Enhance mobile responsiveness

