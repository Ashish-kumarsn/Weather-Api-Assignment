// src/controllers/weatherController.js
const weatherService = require('../services/weatherService');
const cache = require('../utils/cache');
const { APIError } = require('../utils/errorHandler');

class WeatherController {
  
  // Get current weather for a city
  async getCurrentWeather(req, res, next) {
    try {
      const { city } = req.params;

      if (!city || city.trim() === '') {
        throw new APIError('City name is required', 400, {
          type: 'VALIDATION_ERROR',
          field: 'city'
        });
      }

      const data = await weatherService.getCurrentWeather(city);

      res.json({
        success: true,
        data,
        message: data.fromCache ? 'Data retrieved from cache' : 'Data fetched from API'
      });
    } catch (error) {
      next(error);
    }
  }

  // Get forecast for a city
  async getForecast(req, res, next) {
    try {
      const { city } = req.params;

      if (!city || city.trim() === '') {
        throw new APIError('City name is required', 400, {
          type: 'VALIDATION_ERROR',
          field: 'city'
        });
      }

      const data = await weatherService.getForecast(city);

      res.json({
        success: true,
        data,
        message: data.fromCache ? 'Data retrieved from cache' : 'Data fetched from API'
      });
    } catch (error) {
      next(error);
    }
  }

  // Get filtered forecast with query parameters
  async getFilteredForecast(req, res, next) {
    try {
      const { city } = req.params;
      const { 
        date, 
        minTemp, 
        maxTemp, 
        weather, 
        limit 
      } = req.query;

      if (!city || city.trim() === '') {
        throw new APIError('City name is required', 400);
      }

      const forecastData = await weatherService.getForecast(city);
      let filteredList = forecastData.list;

      // Filter by date (YYYY-MM-DD format)
      if (date) {
        filteredList = filteredList.filter(item => 
          item.dt_txt.startsWith(date)
        );
      }

      // Filter by minimum temperature
      if (minTemp) {
        const min = parseFloat(minTemp);
        filteredList = filteredList.filter(item => 
          item.temperature.temp >= min
        );
      }

      // Filter by maximum temperature
      if (maxTemp) {
        const max = parseFloat(maxTemp);
        filteredList = filteredList.filter(item => 
          item.temperature.temp <= max
        );
      }

      // Filter by weather condition (e.g., Clear, Rain, Clouds)
      if (weather) {
        filteredList = filteredList.filter(item => 
          item.weather.main.toLowerCase() === weather.toLowerCase()
        );
      }

      // Limit results
      if (limit) {
        const limitNum = parseInt(limit);
        filteredList = filteredList.slice(0, limitNum);
      }

      res.json({
        success: true,
        data: {
          city: forecastData.city,
          filters: { date, minTemp, maxTemp, weather, limit },
          totalResults: filteredList.length,
          list: filteredList,
          fromCache: forecastData.fromCache
        },
        message: 'Filtered forecast data'
      });
    } catch (error) {
      next(error);
    }
  }

  // Get detailed weather for specific timestamp
  async getWeatherByTimestamp(req, res, next) {
    try {
      const { city, timestamp } = req.params;

      if (!city || !timestamp) {
        throw new APIError('City and timestamp are required', 400);
      }

      const forecastData = await weatherService.getForecast(city);
      const weatherItem = forecastData.list.find(item => 
        item.dt === parseInt(timestamp)
      );

      if (!weatherItem) {
        throw new APIError('Weather data not found for this timestamp', 404, {
          type: 'NOT_FOUND',
          timestamp
        });
      }

      res.json({
        success: true,
        data: {
          city: forecastData.city,
          weather: weatherItem,
          fromCache: forecastData.fromCache
        },
        message: 'Detailed weather data'
      });
    } catch (error) {
      next(error);
    }
  }

  // Get weather for multiple cities
  async getMultipleCities(req, res, next) {
    try {
      const { cities } = req.body;

      if (!cities || !Array.isArray(cities) || cities.length === 0) {
        throw new APIError('Cities array is required', 400, {
          type: 'VALIDATION_ERROR',
          field: 'cities'
        });
      }

      if (cities.length > 10) {
        throw new APIError('Maximum 10 cities allowed per request', 400);
      }

      const results = await weatherService.getMultipleCitiesWeather(cities);

      res.json({
        success: true,
        data: results,
        message: `Fetched weather for ${results.filter(r => r.success).length}/${cities.length} cities`
      });
    } catch (error) {
      next(error);
    }
  }

  // Get cache statistics
  async getCacheStats(req, res, next) {
    try {
      const stats = cache.getStats();
      
      res.json({
        success: true,
        data: stats,
        message: 'Cache statistics'
      });
    } catch (error) {
      next(error);
    }
  }

  // Clear cache
  async clearCache(req, res, next) {
    try {
      cache.clearAll();
      
      res.json({
        success: true,
        message: 'Cache cleared successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  // Health check
  async healthCheck(req, res) {
    res.json({
      success: true,
      message: 'Weather API is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  }
}

module.exports = new WeatherController();