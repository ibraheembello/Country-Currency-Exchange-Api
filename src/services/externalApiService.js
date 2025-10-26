const axios = require('axios');
require('dotenv').config();

class ExternalApiService {
  constructor() {
    this.countriesUrl = process.env.COUNTRIES_API_URL;
    this.exchangeRatesUrl = process.env.EXCHANGE_RATES_API_URL;
    this.timeout = parseInt(process.env.API_TIMEOUT) || 10000;
  }

  async fetchCountries() {
    try {
      const response = await axios.get(this.countriesUrl, {
        timeout: this.timeout
      });
      return response.data;
    } catch (error) {
      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        throw new Error('Countries API timeout');
      }
      throw new Error(`Could not fetch data from RestCountries API: ${error.message}`);
    }
  }

  async fetchExchangeRates() {
    try {
      const response = await axios.get(this.exchangeRatesUrl, {
        timeout: this.timeout
      });
      return response.data.rates || {};
    } catch (error) {
      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        throw new Error('Exchange rates API timeout');
      }
      throw new Error(`Could not fetch data from Exchange Rates API: ${error.message}`);
    }
  }
}

module.exports = new ExternalApiService();