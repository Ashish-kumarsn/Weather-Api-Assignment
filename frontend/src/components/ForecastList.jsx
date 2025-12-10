// src/components/ForecastList.jsx
import React, { useState } from 'react';

const ForecastList = ({ forecast }) => {
  const [selectedDay, setSelectedDay] = useState(null);

  if (!forecast || !forecast.list || forecast.list.length === 0) {
    return null;
  }

  // Group forecast data by day
  const groupByDay = () => {
    const grouped = {};
    
    forecast.list.forEach((item) => {
      const date = item.dt_txt.split(' ')[0]; // Get YYYY-MM-DD
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(item);
    });
    
    return grouped;
  };

  const groupedForecast = groupByDay();
  const days = Object.keys(groupedForecast);

  // Format day name
  const formatDayName = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    }
  };

  // Format time from dt_txt
  const formatTime = (dt_txt) => {
    const time = dt_txt.split(' ')[1];
    const [hours] = time.split(':');
    const hour = parseInt(hours);
    if (hour === 0) return '12 AM';
    if (hour < 12) return `${hour} AM`;
    if (hour === 12) return '12 PM';
    return `${hour - 12} PM`;
  };

  // Calculate daily stats
  const getDailyStats = (dayData) => {
    const temps = dayData.map(item => item.temperature.temp);
    const minTemp = Math.round(Math.min(...temps));
    const maxTemp = Math.round(Math.max(...temps));
    
    // Get most common weather condition
    const weatherCounts = {};
    dayData.forEach(item => {
      const weather = item.weather.main;
      weatherCounts[weather] = (weatherCounts[weather] || 0) + 1;
    });
    const dominantWeather = Object.keys(weatherCounts).reduce((a, b) => 
      weatherCounts[a] > weatherCounts[b] ? a : b
    );
    
    // Get icon for the dominant weather (from midday if possible)
    const middayItem = dayData.find(item => {
      const time = item.dt_txt.split(' ')[1];
      return time.startsWith('12:');
    }) || dayData[Math.floor(dayData.length / 2)];
    
    return {
      minTemp,
      maxTemp,
      weather: dominantWeather,
      icon: middayItem.weather.icon,
      description: middayItem.weather.description
    };
  };

  return (
    <section className="section-container">
      {/* Header - Portfolio Style */}
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-5xl font-bold text-white">
          5-Day Forecast
        </h2>
        <p className="text-lg text-zinc-400">
          Detailed weather forecast for {forecast.city?.name}, {forecast.city?.country}
        </p>
      </div>

      {/* Forecast Cards Grid - Portfolio Style */}
      <div className="forecast-grid">
        {days.map((day) => {
          const dayData = groupedForecast[day];
          const stats = getDailyStats(dayData);
          const isSelected = selectedDay === day;

          return (
            <div
              key={day}
              className="weather-card"
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedDay(isSelected ? null : day)}
            >
              {/* Day Header */}
              <div className="mb-4 pb-4 border-b border-zinc-800">
                <h3 className="text-xl font-bold text-white mb-1">
                  {formatDayName(day)}
                </h3>
                <p className="text-sm text-zinc-500">
                  {new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              {/* Weather Icon & Description */}
              <div className="text-center mb-4">
                <img 
                  src={`http://openweathermap.org/img/wn/${stats.icon}@2x.png`}
                  alt={stats.description}
                  className="w-24 h-24 mx-auto mb-2"
                />
                <p className="text-zinc-300 capitalize font-medium">
                  {stats.description}
                </p>
              </div>

              {/* Temperature Display */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-center">
                  <p className="text-xs text-zinc-500 mb-1">High</p>
                  <p className="text-3xl font-bold text-red-400">
                    {stats.maxTemp}°
                  </p>
                </div>
                <div className="h-12 w-px bg-zinc-800"></div>
                <div className="text-center">
                  <p className="text-xs text-zinc-500 mb-1">Low</p>
                  <p className="text-3xl font-bold text-blue-400">
                    {stats.minTemp}°
                  </p>
                </div>
              </div>

             
            </div>
          );
        })}
      </div>

      {/* Detailed Hourly Forecast - Full Width */}
      {selectedDay && (
        <div className="mt-12 animate-fadeIn">
          <div className="weather-card p-8">
            <h4 className="text-2xl font-bold text-white mb-6">
              Hourly Forecast - {formatDayName(selectedDay)}
            </h4>

            {/* Hourly Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {groupedForecast[selectedDay].map((item, index) => (
                <div 
                  key={index}
                  className="weather-card p-4"
                >
                  {/* Time */}
                  <p className="text-zinc-400 text-sm font-semibold mb-3 text-center">
                    {formatTime(item.dt_txt)}
                  </p>

                  {/* Weather Icon */}
                  <img 
                    src={`http://openweathermap.org/img/wn/${item.weather.icon}@2x.png`}
                    alt={item.weather.description}
                    className="w-16 h-16 mx-auto mb-2"
                  />

                  {/* Temperature */}
                  <p className="text-white text-2xl font-bold text-center mb-3">
                    {Math.round(item.temperature.temp)}°
                  </p>

                  {/* Additional Info */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-zinc-500">
                      <span>Feels like</span>
                      <span className="text-zinc-300 font-semibold">
                        {Math.round(item.temperature.feels_like)}°
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-zinc-500">
                      <span>💧 Humidity</span>
                      <span className="text-zinc-300 font-semibold">{item.humidity}%</span>
                    </div>

                    <div className="flex items-center justify-between text-zinc-500">
                      <span>💨 Wind</span>
                      <span className="text-zinc-300 font-semibold">{item.wind.speed} m/s</span>
                    </div>

                    {item.pop > 0 && (
                      <div className="flex items-center justify-between text-zinc-500">
                        <span>🌧️ Rain</span>
                        <span className="text-purple-400 font-semibold">{Math.round(item.pop * 100)}%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Close Button */}
            <button
              onClick={() => setSelectedDay(null)}
              className="mt-8 w-full py-3 rounded-lg font-semibold transition-all"
              style={{
                background: 'rgba(168, 85, 247, 0.2)',
                color: '#c084fc',
                border: '1px solid rgba(168, 85, 247, 0.3)'
              }}
            >
              Close Hourly Details
            </button>
          </div>
        </div>
      )}

      {/* Summary Stats - Portfolio Style */}
      <div className="forecast-grid mt-12">
        <div className="weather-card text-center">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-zinc-500 text-sm mb-2">Total Data Points</p>
          <p className="text-3xl font-bold text-white">{forecast.list.length}</p>
        </div>

        <div className="weather-card text-center">
          <div className="text-4xl mb-3">📅</div>
          <p className="text-zinc-500 text-sm mb-2">Days Covered</p>
          <p className="text-3xl font-bold text-purple-400">{days.length}</p>
        </div>

        <div className="weather-card text-center">
          <div className="text-4xl mb-3">🌍</div>
          <p className="text-zinc-500 text-sm mb-2">Location</p>
          <p className="text-lg font-bold text-white">{forecast.city?.name}</p>
          <p className="text-sm text-zinc-500">{forecast.city?.country}</p>
        </div>
      </div>
    </section>
  );
};

export default ForecastList;