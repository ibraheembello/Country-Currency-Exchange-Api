const { pool } = require('../config/database');

class CountryRepository {
  async findByName(name) {
    const [rows] = await pool.query(
      'SELECT * FROM countries WHERE LOWER(name) = LOWER(?)',
      [name]
    );
    return rows[0] || null;
  }

  async findAll(filters = {}) {
    let query = 'SELECT * FROM countries WHERE 1=1';
    const params = [];

    if (filters.region) {
      query += ' AND LOWER(region) = LOWER(?)';
      params.push(filters.region);
    }

    if (filters.currency) {
      query += ' AND LOWER(currency_code) = LOWER(?)';
      params.push(filters.currency);
    }

    if (filters.sort === 'gdp_desc') {
      query += ' ORDER BY estimated_gdp DESC';
    }

    const [rows] = await pool.query(query, params);
    return rows;
  }

  async upsert(countryData) {
    const {
      name,
      capital,
      region,
      population,
      currency_code,
      exchange_rate,
      estimated_gdp,
      flag_url
    } = countryData;

    const existing = await this.findByName(name);

    if (existing) {
      await pool.query(
        `UPDATE countries 
         SET capital = ?, region = ?, population = ?, 
             currency_code = ?, exchange_rate = ?, 
             estimated_gdp = ?, flag_url = ?, 
             last_refreshed_at = CURRENT_TIMESTAMP
         WHERE LOWER(name) = LOWER(?)`,
        [capital, region, population, currency_code, exchange_rate, estimated_gdp, flag_url, name]
      );
      return { ...countryData, id: existing.id };
    } else {
      const [result] = await pool.query(
        `INSERT INTO countries 
         (name, capital, region, population, currency_code, exchange_rate, estimated_gdp, flag_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, capital, region, population, currency_code, exchange_rate, estimated_gdp, flag_url]
      );
      return { ...countryData, id: result.insertId };
    }
  }

  async delete(name) {
    const [result] = await pool.query(
      'DELETE FROM countries WHERE LOWER(name) = LOWER(?)',
      [name]
    );
    return result.affectedRows > 0;
  }

  async count() {
    const [rows] = await pool.query('SELECT COUNT(*) as total FROM countries');
    return rows[0].total;
  }

  async updateRefreshMetadata() {
    const total = await this.count();
    await pool.query(
      `UPDATE refresh_metadata 
       SET last_refreshed_at = CURRENT_TIMESTAMP, 
           total_countries = ?
       WHERE id = 1`,
      [total]
    );
  }

  async getRefreshMetadata() {
    const [rows] = await pool.query('SELECT * FROM refresh_metadata WHERE id = 1');
    return rows[0];
  }

  async getTop5ByGDP() {
    const [rows] = await pool.query(
      'SELECT name, estimated_gdp FROM countries ORDER BY estimated_gdp DESC LIMIT 5'
    );
    return rows;
  }
}

module.exports = new CountryRepository();