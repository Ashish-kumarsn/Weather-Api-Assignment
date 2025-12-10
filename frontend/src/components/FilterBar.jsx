// src/components/FilterBar.jsx
import React, { useState } from 'react';

const FilterBar = ({ onFilter, loading }) => {
  const [filters, setFilters] = useState({
    date: '',
    minTemp: '',
    maxTemp: '',
    weather: '',
    limit: ''
  });

  const [isExpanded, setIsExpanded] = useState(false);

  // Weather condition options
  const weatherConditions = [
    'Clear',
    'Clouds',
    'Rain',
    'Drizzle',
    'Thunderstorm',
    'Snow',
    'Mist',
    'Fog',
    'Haze'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleApplyFilters = () => {
    // Remove empty filters
    const activeFilters = Object.entries(filters).reduce((acc, [key, value]) => {
      if (value !== '') {
        acc[key] = value;
      }
      return acc;
    }, {});

    onFilter(activeFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      date: '',
      minTemp: '',
      maxTemp: '',
      weather: '',
      limit: ''
    });
    onFilter({});
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  // Get today's date in YYYY-MM-DD format for min date
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get max date (5 days from now)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 5);
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      {/* Filter Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="glass rounded-2xl p-4 w-full flex items-center justify-between hover:bg-purple-600/10 transition-all duration-300 group"
      >
        <div className="flex items-center gap-3">
          <svg 
            className="w-6 h-6 text-purple-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" 
            />
          </svg>
          <span className="text-white font-semibold">Advanced Filters</span>
          {hasActiveFilters && (
            <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
              Active
            </span>
          )}
        </div>
        
        <svg 
          className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 9l-7 7-7-7" 
          />
        </svg>
      </button>

      {/* Expanded Filter Panel */}
      {isExpanded && (
        <div className="glass rounded-2xl p-6 mt-4 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Date Filter */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Date
              </label>
              <input
                type="date"
                name="date"
                value={filters.date}
                onChange={handleInputChange}
                min={getTodayDate()}
                max={getMaxDate()}
                disabled={loading}
                className="w-full glass rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-gray-500 text-xs">Filter by specific date</p>
            </div>

            {/* Min Temperature Filter */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Min Temperature (°C)
              </label>
              <input
                type="number"
                name="minTemp"
                value={filters.minTemp}
                onChange={handleInputChange}
                placeholder="e.g., 20"
                disabled={loading}
                className="w-full glass rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-gray-500 text-xs">Show temps above this</p>
            </div>

            {/* Max Temperature Filter */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
                Max Temperature (°C)
              </label>
              <input
                type="number"
                name="maxTemp"
                value={filters.maxTemp}
                onChange={handleInputChange}
                placeholder="e.g., 30"
                disabled={loading}
                className="w-full glass rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-gray-500 text-xs">Show temps below this</p>
            </div>

            {/* Weather Condition Filter */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
                Weather Condition
              </label>
              <select
                name="weather"
                value={filters.weather}
                onChange={handleInputChange}
                disabled={loading}
                className="w-full glass rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="" className="bg-zinc-900">All Conditions</option>
                {weatherConditions.map((condition) => (
                  <option key={condition} value={condition} className="bg-zinc-900">
                    {condition}
                  </option>
                ))}
              </select>
              <p className="text-gray-500 text-xs">Filter by weather type</p>
            </div>

            {/* Limit Results Filter */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Limit Results
              </label>
              <input
                type="number"
                name="limit"
                value={filters.limit}
                onChange={handleInputChange}
                placeholder="e.g., 10"
                min="1"
                max="40"
                disabled={loading}
                className="w-full glass rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-gray-500 text-xs">Max number of results</p>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-medium">Quick Presets</label>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setFilters(prev => ({ ...prev, weather: 'Clear' }));
                  }}
                  disabled={loading}
                  className="glass rounded-lg px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300 disabled:opacity-50 text-left"
                >
                  ☀️ Clear Days Only
                </button>
                <button
                  onClick={() => {
                    setFilters(prev => ({ ...prev, weather: 'Rain' }));
                  }}
                  disabled={loading}
                  className="glass rounded-lg px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all duration-300 disabled:opacity-50 text-left"
                >
                  🌧️ Rainy Days Only
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-700">
            <button
              onClick={handleApplyFilters}
              disabled={loading || !hasActiveFilters}
              className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50"
            >
              {loading ? 'Applying...' : 'Apply Filters'}
            </button>
            
            <button
              onClick={handleClearFilters}
              disabled={loading || !hasActiveFilters}
              className="bg-zinc-800 hover:bg-zinc-700 disabled:bg-gray-800 disabled:cursor-not-allowed text-gray-300 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Clear All
            </button>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="mt-4 p-4 bg-purple-600/10 rounded-xl border border-purple-600/30">
              <p className="text-purple-400 text-sm font-medium mb-2">Active Filters:</p>
              <div className="flex flex-wrap gap-2">
                {filters.date && (
                  <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-lg text-xs">
                    📅 Date: {filters.date}
                  </span>
                )}
                {filters.minTemp && (
                  <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-lg text-xs">
                    🌡️ Min: {filters.minTemp}°C
                  </span>
                )}
                {filters.maxTemp && (
                  <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-lg text-xs">
                    🌡️ Max: {filters.maxTemp}°C
                  </span>
                )}
                {filters.weather && (
                  <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-lg text-xs">
                    ☁️ {filters.weather}
                  </span>
                )}
                {filters.limit && (
                  <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-lg text-xs">
                    📊 Limit: {filters.limit}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;