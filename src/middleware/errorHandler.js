function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  if (err.status === 404) {
    return res.status(404).json({
      error: err.message || 'Country not found'
    });
  }

  if (err.status === 400) {
    return res.status(400).json({
      error: err.message || 'Validation failed',
      ...(err.details && { details: err.details })
    });
  }

  if (err.status === 503 || err.message.includes('API timeout') || err.message.includes('Could not fetch data')) {
    return res.status(503).json({
      error: 'External data source unavailable',
      details: err.message
    });
  }

  return res.status(500).json({
    error: 'Internal server error'
  });
}

module.exports = errorHandler;