const countryService = require('../services/countryService');
const path = require('path');
const fs = require('fs');

class CountryController {
  async refresh(req, res, next) {
    try {
      const result = await countryService.refreshCountries();
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const filters = {
        region: req.query.region,
        currency: req.query.currency,
        sort: req.query.sort
      };
      const countries = await countryService.getAllCountries(filters);
      res.json(countries);
    } catch (error) {
      next(error);
    }
  }

  async getByName(req, res, next) {
    try {
      const country = await countryService.getCountryByName(req.params.name);
      res.json(country);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await countryService.deleteCountry(req.params.name);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getStatus(req, res, next) {
    try {
      const status = await countryService.getStatus();
      res.json(status);
    } catch (error) {
      next(error);
    }
  }

  async getImage(req, res, next) {
    try {
      const imagePath = path.join(__dirname, '../../cache/summary.png');
      
      if (!fs.existsSync(imagePath)) {
        return res.status(404).json({
          error: 'Summary image not found'
        });
      }

      res.sendFile(imagePath);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CountryController();