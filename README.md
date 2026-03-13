# Healthcare Management System - Frontend

React-based frontend for the Healthcare Management System.

## Features
- User authentication (Login/Register)
- Role-based dashboards (Patient, Doctor, Admin)
- Appointment booking with calendar
- Medical history viewing
- Protected routes with JWT authentication

## Tech Stack
- React 18
- React Router v6
- Material-UI
- Axios for API calls
- React Calendar

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm start
```

The app will open at http://localhost:3000

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests

## Known Issues

- 17 npm vulnerabilities in development dependencies (react-scripts)
- These are dev-time only and don't affect production builds
- Consider migrating to Vite for better security and performance

## API Integration

The frontend connects to the Spring Boot backend at `http://localhost:8086/api` by default.
Configure via `REACT_APP_API_URL` in `.env` file.
