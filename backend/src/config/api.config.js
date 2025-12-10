// src/config/api.config.js
require('dotenv').config();

const config = {
  port: process.env.PORT || 5000,
  openWeatherApiKey: process.env.OPENWEATHER_API_KEY,
  openWeatherBaseUrl: 'https://api.openweathermap.org/data/2.5',
  cacheExpiry: 600, // 10 minutes in seconds
  apiTimeout: 10000, // 10 seconds
};

// Validate required environment variables
if (!config.openWeatherApiKey) {
  console.error('❌ Error: OPENWEATHER_API_KEY is missing in .env file');
  process.exit(1);
}

module.exports = config;