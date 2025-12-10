// src/utils/helpers.js

// Format temperature
export const formatTemp = (temp) => {
  return `${Math.round(temp)}°C`;
};

// Format date from timestamp
export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
};

// Format time from timestamp
export const formatTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

// Format date and time together
export const formatDateTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('en-US', { 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

// Get weather icon URL
export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

// Get weather icon emoji
export const getWeatherEmoji = (condition) => {
  const emojiMap = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Smoke': '💨',
    'Haze': '🌫️',
    'Dust': '🌪️',
    'Fog': '🌁',
    'Sand': '🌪️',
    'Ash': '🌋',
    'Squall': '💨',
    'Tornado': '🌪️',
  };
  return emojiMap[condition] || '🌈';
};

// Convert wind direction from degrees
export const getWindDirection = (deg) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
};

// Format wind speed
export const formatWindSpeed = (speed) => {
  return `${Math.round(speed * 3.6)} km/h`; // Convert m/s to km/h
};

// Get air quality description
export const getAirQualityText = (aqi) => {
  if (aqi <= 50) return { text: 'Good', color: 'text-green-400' };
  if (aqi <= 100) return { text: 'Moderate', color: 'text-yellow-400' };
  if (aqi <= 150) return { text: 'Unhealthy for Sensitive', color: 'text-orange-400' };
  if (aqi <= 200) return { text: 'Unhealthy', color: 'text-red-400' };
  if (aqi <= 300) return { text: 'Very Unhealthy', color: 'text-purple-400' };
  return { text: 'Hazardous', color: 'text-red-600' };
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Get time of day
export const getTimeOfDay = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  if (hour < 21) return 'evening';
  return 'night';
};

// Check if time is daytime
export const isDaytime = (sunrise, sunset, current = Date.now() / 1000) => {
  return current >= sunrise && current <= sunset;
};

// Format visibility
export const formatVisibility = (visibility) => {
  const km = visibility / 1000;
  return `${km.toFixed(1)} km`;
};

// Get weather background gradient based on condition
export const getWeatherGradient = (condition) => {
  const gradients = {
    'Clear': 'from-blue-900 via-blue-700 to-cyan-500',
    'Clouds': 'from-gray-800 via-gray-600 to-gray-400',
    'Rain': 'from-gray-900 via-blue-900 to-gray-700',
    'Thunderstorm': 'from-gray-900 via-purple-900 to-gray-800',
    'Snow': 'from-blue-100 via-blue-200 to-white',
    'Mist': 'from-gray-500 via-gray-400 to-gray-300',
  };
  return gradients[condition] || 'from-gray-900 via-gray-800 to-gray-700';
};

// Debounce function for search
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Local storage helpers
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
};