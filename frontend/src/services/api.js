import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
    baseURL: import.meta.env.REACT_APP_API_URL || 'https://moviematrix-backend.onrender.com/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for logging
API.interceptors.request.use(
    (config) => {
        console.log('API Request:', config.method.toUpperCase(), config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
        // Server responded with error
        console.error('API Error:', error.response.status, error.response.data);
        } else if (error.request) {
        // No response received
        console.error('Network Error: No response from server');
        } else {
        // Request setup error
        console.error('Request Error:', error.message);
        }
        return Promise.reject(error);
    }
);

// API methods
export const movieAPI = {
    // Get all movies
    getMovies: async () => {
    const response = await API.get('/movies');
    return response.data;
    },

    // Get recommendations for a movie
    getRecommendations: async (movieName) => {
        const response = await API.post('/recommend', { movie: movieName });
        return response.data;
    },

    // Health check
    healthCheck: async () => {
        const response = await API.get('/health');
        return response.data;
    },
};

export default API;
