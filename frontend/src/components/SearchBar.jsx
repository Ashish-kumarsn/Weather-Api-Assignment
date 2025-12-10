// src/components/SearchBar.jsx
import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setError('');
    onSearch(city.trim());
  };

  const popularCities = ['London', 'New York', 'Tokyo', 'Paris', 'Mumbai', 'Dubai'];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="glass rounded-2xl p-2 flex items-center gap-2 hover:shadow-xl transition-all duration-300">
          <div className="flex-1 flex items-center gap-3 px-4">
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
            
            <input
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setError('');
              }}
              placeholder="Search for a city..."
              className="flex-1 bg-transparent text-white text-lg outline-none placeholder-gray-500"
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <p className="text-red-400 text-sm mt-2 ml-4 animate-pulse">{error}</p>
      )}

      {/* Popular Cities */}
      <div className="mt-6">
        <p className="text-gray-400 text-sm mb-3 ml-2">Popular Cities:</p>
        <div className="flex flex-wrap gap-2">
          {popularCities.map((popularCity) => (
            <button
              key={popularCity}
              onClick={() => {
                setCity(popularCity);
                onSearch(popularCity);
              }}
              disabled={loading}
              className="glass px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {popularCity}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;