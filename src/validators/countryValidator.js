class CountryValidator {
  validateCountryData(data) {
    const errors = {};

    if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
      errors.name = 'is required';
    }

    if (!data.population || typeof data.population !== 'number' || data.population <= 0) {
      errors.population = 'is required';
    }

    if (!data.currency_code || typeof data.currency_code !== 'string' || data.currency_code.trim() === '') {
      errors.currency_code = 'is required';
    }

    if (Object.keys(errors).length > 0) {
      const validationError = new Error('Validation failed');
      validationError.status = 400;
      validationError.details = errors;
      throw validationError;
    }

    return true;
  }
}

module.exports = new CountryValidator();