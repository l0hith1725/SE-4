import axios from 'axios';

const API_ROOT = process.env.REACT_APP_API_URL || 'http://localhost:5001';

// Function to handle user signup
export const signup = async (userData) => {
    try {
        const response = await axios.post(`${API_ROOT}/api/auth/signup`, userData);
        return response.data;
    } catch (error) {
        throw (error.response && error.response.data) || { message: error.message };
    }
};

// Function to handle user login
export const login = async (userData) => {
    try {
        const response = await axios.post(`${API_ROOT}/api/auth/login`, userData);
        return response.data;
    } catch (error) {
        throw (error.response && error.response.data) || { message: error.message };
    }
};