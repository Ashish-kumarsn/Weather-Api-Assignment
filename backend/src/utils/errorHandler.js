// src/utils/errorHandler.js

class APIError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
  }
}

const handleAPIError = (error) => {
  // Network timeout
  if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
    return new APIError('Request timeout - API took too long to respond', 408, {
      type: 'TIMEOUT',
      originalError: error.message
    });
  }

  // Network failure
  if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
    return new APIError('Network error - Unable to reach API server', 503, {
      type: 'NETWORK_ERROR',
      originalError: error.message
    });
  }

  // API response errors
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;

    switch (status) {
      case 400:
        return new APIError('Bad request - Invalid parameters', 400, {
          type: 'BAD_REQUEST',
          apiMessage: data.message || 'Invalid request'
        });
      
      case 401:
        return new APIError('Unauthorized - Invalid API key', 401, {
          type: 'UNAUTHORIZED',
          apiMessage: 'Check your API key configuration'
        });
      
      case 404:
        return new APIError('Resource not found', 404, {
          type: 'NOT_FOUND',
          apiMessage: data.message || 'City or resource not found'
        });
      
      case 429:
        return new APIError('Rate limit exceeded - Too many requests', 429, {
          type: 'RATE_LIMIT',
          apiMessage: 'Please try again later'
        });
      
      case 500:
      case 502:
      case 503:
        return new APIError('External API server error', status, {
          type: 'SERVER_ERROR',
          apiMessage: 'OpenWeather API is experiencing issues'
        });
      
      default:
        return new APIError(`API error: ${status}`, status, {
          type: 'API_ERROR',
          apiMessage: data.message || 'Unknown error'
        });
    }
  }

  // Invalid or malformed response
  if (error.message.includes('JSON') || error.message.includes('parse')) {
    return new APIError('Invalid response format from API', 502, {
      type: 'INVALID_RESPONSE',
      originalError: error.message
    });
  }

  // Generic error
  return new APIError('An unexpected error occurred', 500, {
    type: 'UNKNOWN_ERROR',
    originalError: error.message
  });
};

const errorMiddleware = (err, req, res, next) => {
  const error = err.isOperational ? err : handleAPIError(err);
  
  console.error('❌ Error:', {
    message: error.message,
    status: error.statusCode,
    details: error.details,
    path: req.path,
    timestamp: new Date().toISOString()
  });

  res.status(error.statusCode).json({
    success: false,
    error: {
      message: error.message,
      details: error.details,
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = {
  APIError,
  handleAPIError,
  errorMiddleware
};