// src/services/weatherService.js
const axios = require('axios');
const config = require('../config/api.config');
const cache = require('../utils/cache');
const { handleAPIError } = require('../utils/errorHandler');

class WeatherService {
  constructor() {
    this.baseUrl = config.openWeatherBaseUrl;
    this.apiKey = config.openWeatherApiKey;
    this.timeout = config.apiTimeout;
  }

  // Create axios instance with timeout
  createAxiosInstance() {
    return axios.create({
      baseURL: this.baseUrl,
      timeout: this.timeout,
      params: {
        appid: this.apiKey,
        units: 'metric' // Celsius temperature
      }
    });
  }

  // Fetch current weather by city name
  async getCurrentWeather(city) {
    const cacheKey = `current_${city.toLowerCase()}`;
    
    // Check cache first
    const cachedData = cache.getFromMemory(cacheKey);
    if (cachedData) {
      console.log(`✓ Cache hit for current weather: ${city}`);
      return { ...cachedData, fromCache: true };
    }

    try {
      console.log(`🌐 Fetching current weather for: ${city}`);
      const api = this.createAxiosInstance();
      const response = await api.get('/weather', {
        params: { q: city }
      });

      // Validate response data
      if (!response.data || !response.data.main) {
        throw new Error('Invalid response structure from API');
      }

      const weatherData = this.formatCurrentWeather(response.data);
      
      // Store in cache
      cache.setInMemory(cacheKey, weatherData);
      cache.saveToFile();

      return { ...weatherData, fromCache: false };
    } catch (error) {
      throw handleAPIError(error);
    }
  }

  // Fetch 5-day weather forecast
  async getForecast(city) {
    const cacheKey = `forecast_${city.toLowerCase()}`;
    
    // Check cache
    const cachedData = cache.getFromMemory(cacheKey);
    if (cachedData) {
      console.log(`✓ Cache hit for forecast: ${city}`);
      return { ...cachedData, fromCache: true };
    }

    try {
      console.log(`🌐 Fetching forecast for: ${city}`);
      const api = this.createAxiosInstance();
      const response = await api.get('/forecast', {
        params: { q: city }
      });

      // Validate response
      if (!response.data || !response.data.list) {
        throw new Error('Invalid forecast response structure');
      }

      const forecastData = this.formatForecast(response.data);
      
      // Store in cache
      cache.setInMemory(cacheKey, forecastData);
      cache.saveToFile();

      return { ...forecastData, fromCache: false };
    } catch (error) {
      throw handleAPIError(error);
    }
  }

  // Format current weather data
  formatCurrentWeather(data) {
    return {
      city: data.name,
      country: data.sys?.country || 'N/A',
      coordinates: {
        lat: data.coord?.lat,
        lon: data.coord?.lon
      },
      weather: {
        main: data.weather?.[0]?.main || 'N/A',
        description: data.weather?.[0]?.description || 'N/A',
        icon: data.weather?.[0]?.icon || '01d'
      },
      temperature: {
        current: data.main?.temp || 0,
        feels_like: data.main?.feels_like || 0,
        min: data.main?.temp_min || 0,
        max: data.main?.temp_max || 0
      },
      humidity: data.main?.humidity || 0,
      pressure: data.main?.pressure || 0,
      wind: {
        speed: data.wind?.speed || 0,
        deg: data.wind?.deg || 0
      },
      visibility: data.visibility || 0,
      clouds: data.clouds?.all || 0,
      timestamp: data.dt,
      sunrise: data.sys?.sunrise,
      sunset: data.sys?.sunset,
      timezone: data.timezone,
      fetchedAt: new Date().toISOString()
    };
  }

  // Format forecast data
  formatForecast(data) {
    return {
      city: {
        name: data.city?.name || 'N/A',
        country: data.city?.country || 'N/A',
        coordinates: {
          lat: data.city?.coord?.lat,
          lon: data.city?.coord?.lon
        },
        population: data.city?.population || 0,
        timezone: data.city?.timezone || 0
      },
      list: data.list.map(item => ({
        dt: item.dt,
        dt_txt: item.dt_txt,
        temperature: {
          temp: item.main?.temp || 0,
          feels_like: item.main?.feels_like || 0,
          temp_min: item.main?.temp_min || 0,
          temp_max: item.main?.temp_max || 0
        },
        weather: {
          main: item.weather?.[0]?.main || 'N/A',
          description: item.weather?.[0]?.description || 'N/A',
          icon: item.weather?.[0]?.icon || '01d'
        },
        humidity: item.main?.humidity || 0,
        pressure: item.main?.pressure || 0,
        wind: {
          speed: item.wind?.speed || 0,
          deg: item.wind?.deg || 0
        },
        clouds: item.clouds?.all || 0,
        visibility: item.visibility || 10000,
        pop: item.pop || 0 // Probability of precipitation
      })),
      totalRecords: data.cnt || 0,
      fetchedAt: new Date().toISOString()
    };
  }

  // Get weather for multiple cities
  async getMultipleCitiesWeather(cities) {
    const results = await Promise.allSettled(
      cities.map(city => this.getCurrentWeather(city))
    );

    return results.map((result, index) => ({
      city: cities[index],
      success: result.status === 'fulfilled',
      data: result.status === 'fulfilled' ? result.value : null,
      error: result.status === 'rejected' ? result.reason.message : null
    }));
  }
}

module.exports = new WeatherService();