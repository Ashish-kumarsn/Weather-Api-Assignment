// src/components/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="glass rounded-3xl p-12 flex flex-col items-center justify-center">
        {/* Animated Spinner */}
        <div className="relative w-20 h-20 mb-6">
          {/* Outer ring */}
          <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full"></div>
          
          {/* Spinning ring */}
          <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
          
          {/* Inner pulsing circle */}
          <div className="absolute inset-3 bg-purple-500/20 rounded-full animate-pulse"></div>
        </div>

        {/* Loading Text */}
        <h3 className="text-xl font-semibold text-white mb-2">
          Fetching Weather Data
        </h3>
        <p className="text-gray-400 text-sm">
          Please wait while we get the latest information...
        </p>

        {/* Animated Dots */}
        <div className="flex gap-2 mt-4">
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;