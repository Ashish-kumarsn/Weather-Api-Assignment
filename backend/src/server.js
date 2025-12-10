// src/server.js
const express = require('express');
const cors = require('cors');
const config = require('./config/api.config');
const weatherRoutes = require('./routes/weatherRoutes');
const { errorMiddleware } = require('./utils/errorHandler');
const cache = require('./utils/cache');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Load cache from file on startup
cache.loadFromFile();

// API Routes
app.use('/api', weatherRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Weather API Integration - GLOBAL TREND Internship',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      currentWeather: 'GET /api/weather/:city',
      forecast: 'GET /api/forecast/:city',
      filteredForecast: 'GET /api/forecast/:city/filter?date=YYYY-MM-DD&minTemp=10&maxTemp=30&weather=Clear&limit=5',
      weatherByTimestamp: 'GET /api/forecast/:city/:timestamp',
      multipleCities: 'POST /api/weather/multiple (Body: {"cities": ["London", "Paris"]})',
      cacheStats: 'GET /api/cache/stats',
      clearCache: 'DELETE /api/cache/clear'
    },
    documentation: 'Check README.md for detailed usage'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Endpoint not found',
      path: req.path,
      timestamp: new Date().toISOString()
    }
  });
});

// Error handling middleware (must be last)
app.use(errorMiddleware);

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n⚠ Shutting down gracefully...');
  cache.saveToFile();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n⚠ Shutting down gracefully...');
  cache.saveToFile();
  process.exit(0);
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log('\n🚀 ================================');
  console.log(`   Weather API Server Running`);
  console.log(`   Port: ${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Time: ${new Date().toLocaleString()}`);
  console.log('================================\n');
  console.log(`📡 API available at: http://localhost:${PORT}`);
  console.log(`📚 Documentation: http://localhost:${PORT}\n`);
});