import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import FilterBar from './components/FilterBar';
import LoadingSpinner from './components/LoadingSpinner';
import { GridBackground } from './components/GridBackground';
import { weatherAPI } from './services/api';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [filteredForecast, setFilteredForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState('');

  // Fetch current weather
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    setCurrentCity(city);

    try {
      const data = await weatherAPI.getCurrentWeather(city);

      if (data.success) {
        setWeather(data.data);
        fetchForecast(city);
      }
    } catch (err) {
      setError(err.error?.message || err.message || 'Something went wrong');
      setWeather(null);
      setForecast(null);
      setFilteredForecast(null);
    } finally {
      setLoading(false);
    }
  };

  // Fetch forecast
  const fetchForecast = async (city) => {
    try {
      const data = await weatherAPI.getForecast(city);

      if (data.success) {
        setForecast(data.data);
        setFilteredForecast(null);
      }
    } catch (err) {
      console.error('Forecast error:', err);
      setForecast(null);
    }
  };

  // Apply filters to forecast
  const handleFilter = async (filters) => {
    if (!currentCity) return;

    if (Object.keys(filters).length === 0) {
      setFilteredForecast(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await weatherAPI.getFilteredForecast(currentCity, filters);

      if (data.success) {
        setFilteredForecast(data.data);
      }
    } catch (err) {
      setError(err.error?.message || err.message || 'Failed to apply filters');
    } finally {
      setLoading(false);
    }
  };

  const displayForecast = filteredForecast || forecast;

  return (
    <GridBackground className="min-h-screen">
      {/* Header Section */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
              Weather Forecast
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Get real-time weather updates and forecasts for any city worldwide
            </p>
          </div>

          {/* Search Bar */}
          <SearchBar onSearch={fetchWeather} loading={loading} />
        </div>
      </section>

      {/* Main Content */}
      <main className="pb-20">
        <div className="section-container">
          {/* Loading Spinner */}
          {loading && (
            <div className="animate-fadeIn">
              <LoadingSpinner />
            </div>
          )}

          {/* Error Message */}
          {error && !loading && (
            <div className="animate-fadeIn mb-8">
              <div className="weather-card p-6 border-red-500/30 bg-red-500/5">
                <div className="flex items-start gap-4">
                  <svg 
                    className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                  <div>
                    <h3 className="text-red-400 font-semibold mb-1">Error</h3>
                    <p className="text-zinc-300">{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Weather Card */}
          {weather && !loading && (
            <div className="animate-fadeIn mb-8">
              <WeatherCard weather={weather} />
            </div>
          )}

          {/* Filter Bar */}
          {forecast && !loading && (
            <div className="animate-fadeIn mb-8">
              <FilterBar onFilter={handleFilter} loading={loading} />
            </div>
          )}

          {/* Filtered Results Info */}
          {filteredForecast && !loading && (
            <div className="animate-fadeIn mb-8">
              <div className="weather-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <svg 
                      className="w-5 h-5 text-zinc-400" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                      />
                    </svg>
                    <p className="text-white font-medium">
                      Showing {filteredForecast.totalResults} filtered results
                    </p>
                  </div>
                  <button
                    onClick={() => setFilteredForecast(null)}
                    className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Forecast List */}
          {displayForecast && !loading && (
            <div className="animate-fadeIn">
              <ForecastList forecast={displayForecast} />
            </div>
          )}

          {/* Empty State */}
          {!weather && !loading && !error && (
            <div className="animate-fadeIn text-center py-20">
              <div className="weather-card p-12 max-w-2xl mx-auto">
                <svg 
                  className="w-20 h-20 text-zinc-700 mx-auto mb-6" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" 
                  />
                </svg>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Search for a city to get started
                </h3>
                <p className="text-zinc-400 mb-8">
                  Enter any city name above to view current weather and forecasts
                </p>
                
                {/* Quick City Buttons */}
                <div className="flex flex-wrap justify-center gap-3">
                  <span className="text-zinc-500 text-sm self-center">Popular cities:</span>
                  {['London', 'New York', 'Tokyo', 'Mumbai'].map((city) => (
                    <button
                      key={city}
                      onClick={() => fetchWeather(city)}
                      className="weather-card px-4 py-2 text-sm text-zinc-300 hover:text-white hover:border-zinc-600 transition-all"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8">
        <div className="section-container text-center">
          <p className="text-zinc-500 text-sm">
            Powered by OpenWeatherMap API • Made with React
          </p>
        </div>
      </footer>
    </GridBackground>
  );
}

export default App;