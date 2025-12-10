// src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`🌐 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Weather API functions
export const weatherAPI = {
  // Get current weather for a city
  getCurrentWeather: async (city) => {
    try {
      const response = await api.get(`/weather/${city}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: { message: 'Failed to fetch weather data' } };
    }
  },

  // Get forecast for a city
  getForecast: async (city) => {
    try {
      const response = await api.get(`/forecast/${city}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: { message: 'Failed to fetch forecast data' } };
    }
  },

  // Get filtered forecast
  getFilteredForecast: async (city, filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.date) params.append('date', filters.date);
      if (filters.minTemp) params.append('minTemp', filters.minTemp);
      if (filters.maxTemp) params.append('maxTemp', filters.maxTemp);
      if (filters.weather) params.append('weather', filters.weather);
      if (filters.limit) params.append('limit', filters.limit);

      const response = await api.get(`/forecast/${city}/filter?${params.toString()}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: { message: 'Failed to fetch filtered forecast' } };
    }
  },

  // Get weather for multiple cities
  getMultipleCities: async (cities) => {
    try {
      const response = await api.post('/weather/multiple', { cities });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: { message: 'Failed to fetch multiple cities' } };
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: { message: 'Backend is not responding' } };
    }
  },
};

export default api;