import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    if (error.response) {
      const message = error.response.data?.error || error.response.data?.message || 'Server error';
      throw new Error(message);
    } else if (error.request) {
      throw new Error('Network error. Please check your connection.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

// Get recent task (max 5, incomplete only)

export const getTasks = async () => {
  try {
    const response = await api.get('/task');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching task:', error);
    throw error;
  }
};

// Create a new task

export const createTask = async (taskData) => {
  try {
    const response = await api.post('/task', taskData);
    return response.data.data;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
};

// Mark task as completed

export const completeTask = async (taskId) => {
  try {
    const response = await api.put(`/task/${taskId}`);
    return response.data.data;
  } catch (error) {
    console.error('Error completing task:', error);
    throw error;
  }
};

// Get all task (for testing)

export const getAllTasks = async () => {
  try {
    const response = await api.get('/task/all');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching all task:', error);
    throw error;
  }
};

export default api;