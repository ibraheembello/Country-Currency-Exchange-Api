# Country Currency & Exchange API

A RESTful API that fetches country data with currency exchange rates, stores it in MySQL, and provides CRUD operations with image generation capabilities.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Locally](#running-locally)
- [API Endpoints](#api-endpoints)
- [Deployment to Azure](#deployment-to-azure)
- [Project Structure](#project-structure)
- [Testing](#testing)

## ✨ Features

- Fetch country data from RestCountries API
- Retrieve real-time exchange rates
- Calculate estimated GDP for each country
- MySQL database persistence
- Filter and sort countries by region, currency, and GDP
- Generate summary images with top countries
- Comprehensive error handling
- RESTful API design

## 🛠 Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: MySQL
- **External APIs**: RestCountries API, Open Exchange Rates API
- **Image Generation**: node-canvas
- **HTTP Client**: axios

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18.0.0 or higher)
- MySQL (v8.0 or higher)
- npm or yarn
- Git

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd country-currency-exchange-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up MySQL database

Login to MySQL and create a database:

```sql
CREATE DATABASE country_exchange_db;
```

The application will automatically create the required tables on first run.

## ⚙️ Configuration

### 1. Create environment file

Copy the example environment file:

```bash
cp .env.example .env
```

### 2. Configure environment variables

Edit `.env` file with your settings:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=country_exchange_db
DB_PORT=3306

# API URLs
COUNTRIES_API_URL=https://restcountries.com/v2/all?fields=name,capital,region,population,flag,currencies
EXCHANGE_RATES_API_URL=https://open.er-api.com/v6/latest/USD

# API Timeout (milliseconds)
API_TIMEOUT=10000
```

## 🏃‍♂️ Running Locally

### Start the server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## 📡 API Endpoints

### 1. Refresh Countries Data

**POST** `/countries/refresh`

Fetches all countries and exchange rates, then caches them in the database.

**Response:**
```json
{
  "message": "Countries refreshed successfully",
  "count": 250
}
```

**Error Responses:**
- `503 Service Unavailable` - External API failure

---

### 2. Get All Countries

**GET** `/countries`

Retrieves all countries with optional filters and sorting.

**Query Parameters:**
- `region` - Filter by region (e.g., `Africa`, `Europe`)
- `currency` - Filter by currency code (e.g., `NGN`, `USD`)
- `sort` - Sort order: `gdp_desc` for descending GDP


## 📄 License

This project is created for educational purposes.

---

## 👤 Author

**Your Name**

- GitHub: [@yourusername]
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [RestCountries API](https://restcountries.com)
- [Open Exchange Rates API](https://open.er-api.com)
- Express.js community
- Node.js community