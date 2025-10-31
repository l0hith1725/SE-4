# Student Portfolio MERN Application

**Project Overview:**
This project is a Student Portfolio Showcase application built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to create accounts, log in, and showcase their projects in a LinkedIn-like interface.

## Project Structure

```
student-portfolio-mern/
├── frontend/            # Frontend React application
│   ├── package.json     # Frontend dependencies and scripts
│   ├── .env.example      # Environment variables for frontend
│   ├── README.md        # Frontend documentation
│   ├── public/          # Public assets
│   │   └── index.html   # Main HTML file
│   └── src/             # Source code for frontend
│       ├── index.js     # Entry point for React app
│       ├── App.js       # Main App component
│       ├── components/   # Reusable components
│       │   ├── Login.js  # Login component
│       │   └── Signup.js # Signup component
│       ├── pages/       # Page components
│       │   └── Home.js   # Home page component
│       ├── services/     # API service functions
│       │   └── api.js    # API calls for authentication
│       └── styles.css    # CSS styles for the application
├── backend/             # Backend Node.js application
│   ├── package.json      # Backend dependencies and scripts
│   ├── .env.example       # Environment variables for backend
│   ├── README.md         # Backend documentation
│   └── src/              # Source code for backend
│       ├── index.js      # Entry point for backend app
│       ├── config/       # Configuration files
│       │   └── db.js     # MongoDB connection configuration
│       ├── models/       # Mongoose models
│       │   └── User.js    # User model
│       ├── routes/       # API routes
│       │   └── auth.js    # Authentication routes
│       ├── controllers/  # Controller functions
│       │   └── authController.js # Authentication logic
│       └── middleware/   # Middleware functions
│           └── authMiddleware.js # Authentication middleware
├── .gitignore            # Files to ignore in Git
└── README.md             # Main project documentation
```

## Getting Started

### Prerequisites
- Node.js and npm installed
- MongoDB installed and running (or use MongoDB Atlas)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/student-portfolio-mern.git
   cd student-portfolio-mern
   ```

2. Set up the backend:
   - Navigate to the backend directory:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Create a `.env` file based on `.env.example` and configure your MongoDB connection string.
   - Start the backend server:
     ```
     npm start
     ```

3. Set up the frontend:
   - Open a new terminal and navigate to the frontend directory:
     ```
     cd frontend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Create a `.env` file based on `.env.example` and configure your API URL.
   - Start the frontend application:
     ```
     npm start
     ```

### Features
- User authentication (signup and login)
- LinkedIn-themed UI
- User-friendly interface for showcasing projects

### License
This project is developed for educational purposes as part of the PES University UE23CS341A curriculum.