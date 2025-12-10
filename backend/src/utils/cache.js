// src/utils/cache.js
const NodeCache = require('node-cache');
const fs = require('fs');
const path = require('path');
const config = require('../config/api.config');

// In-memory cache
const memoryCache = new NodeCache({ 
  stdTTL: config.cacheExpiry,
  checkperiod: 120 
});

// File-based cache path
const CACHE_FILE = path.join(__dirname, '../../cache/weather_cache.json');

class CacheManager {
  
  // Get data from memory cache
  getFromMemory(key) {
    return memoryCache.get(key);
  }

  // Set data in memory cache
  setInMemory(key, value, ttl = config.cacheExpiry) {
    return memoryCache.set(key, value, ttl);
  }

  // Save cache to file
  saveToFile() {
    try {
      const cacheData = memoryCache.keys().reduce((acc, key) => {
        acc[key] = {
          value: memoryCache.get(key),
          timestamp: Date.now()
        };
        return acc;
      }, {});

      // Ensure cache directory exists
      const cacheDir = path.dirname(CACHE_FILE);
      if (!fs.existsSync(cacheDir)) {
        fs.mkdirSync(cacheDir, { recursive: true });
      }

      fs.writeFileSync(CACHE_FILE, JSON.stringify(cacheData, null, 2));
      console.log('✓ Cache saved to file');
    } catch (error) {
      console.error('⚠ Failed to save cache to file:', error.message);
    }
  }

  // Load cache from file
  loadFromFile() {
    try {
      if (fs.existsSync(CACHE_FILE)) {
        const fileData = fs.readFileSync(CACHE_FILE, 'utf8');
        const cacheData = JSON.parse(fileData);
        
        Object.entries(cacheData).forEach(([key, data]) => {
          const age = (Date.now() - data.timestamp) / 1000;
          if (age < config.cacheExpiry) {
            memoryCache.set(key, data.value);
          }
        });
        
        console.log('✓ Cache loaded from file');
      }
    } catch (error) {
      console.error('⚠ Failed to load cache from file:', error.message);
    }
  }

  // Clear all cache
  clearAll() {
    memoryCache.flushAll();
    if (fs.existsSync(CACHE_FILE)) {
      fs.unlinkSync(CACHE_FILE);
    }
    console.log('✓ All cache cleared');
  }

  // Get cache stats
  getStats() {
    return {
      keys: memoryCache.keys().length,
      hits: memoryCache.getStats().hits,
      misses: memoryCache.getStats().misses
    };
  }
}

module.exports = new CacheManager();