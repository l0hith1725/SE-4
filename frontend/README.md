# Frontend README.md

# Student Portfolio MERN Application - Frontend

This is the frontend part of the Student Portfolio Showcase application built using React. The application allows users to sign up, log in, and manage their portfolios in a LinkedIn-like interface.

## 📦 Project Structure

The frontend project is structured as follows:

```
frontend/
├── public/
│   └── index.html         # Main HTML file
├── src/
│   ├── components/        # Contains reusable components
│   │   ├── Login.js       # Login component
│   │   └── Signup.js      # Signup component
│   ├── pages/             # Contains page components
│   │   └── Home.js        # Home page component
│   ├── services/          # API service for backend communication
│   │   └── api.js         # API calls for authentication
│   ├── styles.css         # CSS styles for the application
│   ├── App.js             # Main App component
│   └── index.js           # Entry point for the React application
├── .env.example            # Environment variables template
└── package.json            # Frontend dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed on your machine.

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the development server, run:
```bash
npm start
```
This will launch the application in your default web browser at `http://localhost:3000`.

### Environment Variables

Create a `.env` file in the `frontend` directory based on the `.env.example` template. You will need to set the following variables:

- `REACT_APP_API_URL`: The URL of the backend API.

### Features

- User authentication with email and password.
- User registration for new accounts.
- Responsive design styled to resemble LinkedIn.

## 🛠️ Development

### Components

- **Login.js**: Handles user login.
- **Signup.js**: Handles user registration.
- **Home.js**: Displays the home page after login.

### API Service

The `api.js` file contains functions to interact with the backend for user authentication.

## 📄 License

This project is developed for educational purposes as part of the PES University UE23CS341A curriculum.

---

**Course:** UE23CS341A  
**Institution:** PES University  
**Academic Year:** 2025  
**Semester:** 5th Sem