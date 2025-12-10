// src/components/WeatherCard.jsx
import React from 'react';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  // Backend returns formatted data with this structure:
  // { city, country, weather: { main, description, icon }, temperature: { current, feels_like, min, max }, humidity, pressure, wind: { speed, deg }, clouds, etc. }
  
  const {
    city,
    country,
    weather: weatherData,
    temperature,
    humidity,
    pressure,
    wind,
    clouds,
    timestamp,
  } = weather;

  // Format date from timestamp
  const date = new Date(timestamp * 1000);
  const formattedDate = date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const formattedTime = date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Weather Card */}
      <div className="glass rounded-3xl p-8 hover:shadow-2xl transition-all duration-300">
        {/* Location & Date Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">
              {city}, {country}
            </h2>
            <p className="text-gray-400 text-sm">{formattedDate}</p>
            <p className="text-gray-500 text-xs">{formattedTime}</p>
          </div>
          
          {/* Weather Icon */}
          <div className="flex flex-col items-center">
            <img 
              src={`http://openweathermap.org/img/wn/${weatherData.icon}@4x.png`}
              alt={weatherData.description}
              className="w-32 h-32 drop-shadow-2xl"
            />
            <p className="text-gray-300 capitalize text-sm -mt-2">{weatherData.description}</p>
          </div>
        </div>

        {/* Temperature Display */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-start">
              <span className="text-7xl font-bold text-white">
                {Math.round(temperature.current)}
              </span>
              <span className="text-4xl text-purple-400 mt-2">°C</span>
            </div>
            <p className="text-2xl text-gray-400 mt-2 capitalize font-medium">
              {weatherData.main}
            </p>
          </div>

          {/* Feels Like */}
          <div className="text-right">
            <p className="text-gray-500 text-sm">Feels like</p>
            <p className="text-3xl text-gray-300 font-semibold">
              {Math.round(temperature.feels_like)}°C
            </p>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-700">
          {/* Humidity */}
          <div className="glass rounded-xl p-4 hover:bg-purple-600/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span className="text-gray-400 text-sm">Humidity</span>
            </div>
            <p className="text-2xl font-bold text-white">{humidity}%</p>
          </div>

          {/* Wind Speed */}
          <div className="glass rounded-xl p-4 hover:bg-purple-600/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <span className="text-gray-400 text-sm">Wind Speed</span>
            </div>
            <p className="text-2xl font-bold text-white">{wind.speed} m/s</p>
          </div>

          {/* Pressure */}
          <div className="glass rounded-xl p-4 hover:bg-purple-600/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="text-gray-400 text-sm">Pressure</span>
            </div>
            <p className="text-2xl font-bold text-white">{pressure} hPa</p>
          </div>

          {/* Cloudiness */}
          <div className="glass rounded-xl p-4 hover:bg-purple-600/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span className="text-gray-400 text-sm">Cloudiness</span>
            </div>
            <p className="text-2xl font-bold text-white">{clouds}%</p>
          </div>
        </div>

        {/* Min/Max Temperature */}
        <div className="flex items-center justify-center gap-8 mt-6 pt-6 border-t border-gray-700">
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-1">Min</p>
            <p className="text-xl font-semibold text-blue-400">
              {Math.round(temperature.min)}°C
            </p>
          </div>
          <div className="h-12 w-px bg-gray-700"></div>
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-1">Max</p>
            <p className="text-xl font-semibold text-red-400">
              {Math.round(temperature.max)}°C
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;