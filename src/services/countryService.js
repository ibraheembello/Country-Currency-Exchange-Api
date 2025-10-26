const countryRepository = require('../repositories/countryRepository');
const externalApiService = require('./externalApiService');
const imageGenerator = require('../utils/imageGenerator');

class CountryService {
  async refreshCountries() {
    const countries = await externalApiService.fetchCountries();
    const exchangeRates = await externalApiService.fetchExchangeRates();

    const processedCountries = [];

    for (const country of countries) {
      const processedCountry = this.processCountryData(country, exchangeRates);
      
      if (!processedCountry.name || !processedCountry.population) {
        continue;
      }

      const saved = await countryRepository.upsert(processedCountry);
      processedCountries.push(saved);
    }

    await countryRepository.updateRefreshMetadata();

    await this.generateSummaryImage();

    return {
      message: 'Countries refreshed successfully',
      count: processedCountries.length
    };
  }

  processCountryData(country, exchangeRates) {
    const name = country.name || null;
    const capital = country.capital || null;
    const region = country.region || null;
    const population = country.population || 0;
    const flag_url = country.flag || null;

    let currency_code = null;
    let exchange_rate = null;
    let estimated_gdp = 0;

    if (country.currencies && country.currencies.length > 0) {
      currency_code = country.currencies[0].code || null;

      if (currency_code && exchangeRates[currency_code]) {
        exchange_rate = exchangeRates[currency_code];
        const randomMultiplier = Math.random() * (2000 - 1000) + 1000;
        estimated_gdp = (population * randomMultiplier) / exchange_rate;
      } else {
        exchange_rate = null;
        estimated_gdp = null;
      }
    }

    return {
      name,
      capital,
      region,
      population,
      currency_code,
      exchange_rate,
      estimated_gdp,
      flag_url
    };
  }

  async getAllCountries(filters) {
    return await countryRepository.findAll(filters);
  }

  async getCountryByName(name) {
    const country = await countryRepository.findByName(name);
    if (!country) {
      const error = new Error('Country not found');
      error.status = 404;
      throw error;
    }
    return country;
  }

  async deleteCountry(name) {
    const deleted = await countryRepository.delete(name);
    if (!deleted) {
      const error = new Error('Country not found');
      error.status = 404;
      throw error;
    }
    return { message: 'Country deleted successfully' };
  }

  async getStatus() {
    const metadata = await countryRepository.getRefreshMetadata();
    return {
      total_countries: metadata.total_countries,
      last_refreshed_at: metadata.last_refreshed_at
    };
  }

  async generateSummaryImage() {
    const metadata = await countryRepository.getRefreshMetadata();
    const top5 = await countryRepository.getTop5ByGDP();

    await imageGenerator.generateSummary({
      totalCountries: metadata.total_countries,
      top5Countries: top5,
      lastRefreshed: metadata.last_refreshed_at
    });
  }
}

module.exports = new CountryService();