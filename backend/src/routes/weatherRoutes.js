// src/routes/weatherRoutes.js
const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

// Health check
router.get('/health', weatherController.healthCheck);

// Current weather endpoints
router.get('/weather/:city', weatherController.getCurrentWeather);

// Forecast endpoints
router.get('/forecast/:city', weatherController.getForecast);

// Filtered forecast with query parameters
// Example: /api/forecast/London/filter?date=2024-12-15&minTemp=10&weather=Clear&limit=5
router.get('/forecast/:city/filter', weatherController.getFilteredForecast);

// Get specific weather by timestamp
// Example: /api/forecast/London/1702656000
router.get('/forecast/:city/:timestamp', weatherController.getWeatherByTimestamp);

// Multiple cities weather (POST request)
// Body: { "cities": ["London", "Paris", "Tokyo"] }
router.post('/weather/multiple', weatherController.getMultipleCities);

// Cache management
router.get('/cache/stats', weatherController.getCacheStats);
router.delete('/cache/clear', weatherController.clearCache);

module.exports = router;