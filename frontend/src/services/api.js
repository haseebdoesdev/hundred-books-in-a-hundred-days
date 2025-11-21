import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: `${API_URL}/api`,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// API Methods
export const bookAPI = {
    // Fetch all books (public)
    getAllBooks: async () => {
        const response = await api.get('/books');
        return response.data;
    },

    // Update book status (admin only)
    updateBookStatus: async (bookId, status) => {
        const response = await api.put(`/books/${bookId}`, { status });
        return response.data;
    },

    // Reorder books within phase (admin only)
    reorderBooks: async (phase, bookIds) => {
        const response = await api.put('/books/reorder/phase', { phase, bookIds });
        return response.data;
    }
};

export const authAPI = {
    // Admin login
    login: async (password) => {
        const response = await api.post('/auth/login', { password });
        if (response.data.token) {
            localStorage.setItem('adminToken', response.data.token);
        }
        return response.data;
    },

    // Verify token
    verifyToken: async () => {
        try {
            const response = await api.get('/auth/verify');
            return response.data;
        } catch (error) {
            localStorage.removeItem('adminToken');
            throw error;
        }
    },

    // Logout
    logout: () => {
        localStorage.removeItem('adminToken');
    }
};

export default api;
