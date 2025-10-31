# Student Portfolio MERN Backend

## Overview

This is the backend part of the Student Portfolio Showcase project, built using Node.js, Express, and MongoDB. It provides user authentication functionality, allowing users to sign up and log in securely.

## Features

- User registration (signup)
- User login
- JWT-based authentication
- MongoDB for data storage

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/student-portfolio-mern.git
   cd student-portfolio-mern/backend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables
   - Copy `.env.example` to `.env` and fill in the required values.

4. Start the server
   ```bash
   npm start
   ```

### API Endpoints

- **POST /api/auth/signup**: Register a new user
- **POST /api/auth/login**: Log in an existing user

## Project Structure

```
backend/
├── package.json          # Backend dependencies and scripts
├── .env.example          # Environment variable template
├── README.md             # This file
└── src/
    ├── index.js         # Entry point for the backend application
    ├── config/
    │   └── db.js        # MongoDB connection configuration
    ├── models/
    │   └── User.js      # User model definition
    ├── routes/
    │   └── auth.js      # Authentication routes
    ├── controllers/
    │   └── authController.js # Logic for authentication
    └── middleware/
        └── authMiddleware.js  # Middleware for protected routes
```

## License

This project is developed for educational purposes as part of the PES University UE23CS341A curriculum.