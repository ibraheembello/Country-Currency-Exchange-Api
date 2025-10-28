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

The server will start on `http://localhost:3000` (or your configured PORT).

### Verify installation

Check if the server is running:

```bash
curl http://localhost:3000/status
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

**Examples:**
```bash
# Get all countries
curl http://localhost:3000/countries

# Filter by region
curl http://localhost:3000/countries?region=Africa

# Filter by currency
curl http://localhost:3000/countries?currency=NGN

# Sort by GDP (descending)
curl http://localhost:3000/countries?sort=gdp_desc

# Combine filters
curl http://localhost:3000/countries?region=Africa&sort=gdp_desc
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Nigeria",
    "capital": "Abuja",
    "region": "Africa",
    "population": 206139589,
    "currency_code": "NGN",
    "exchange_rate": 1600.23,
    "estimated_gdp": 25767448125.2,
    "flag_url": "https://flagcdn.com/ng.svg",
    "last_refreshed_at": "2025-10-22T18:00:00Z"
  }
]
```

---

### 3. Get Single Country

**GET** `/countries/:name`

Retrieves a specific country by name.

**Example:**
```bash
curl http://localhost:3000/countries/Nigeria
```

**Response:**
```json
{
  "id": 1,
  "name": "Nigeria",
  "capital": "Abuja",
  "region": "Africa",
  "population": 206139589,
  "currency_code": "NGN",
  "exchange_rate": 1600.23,
  "estimated_gdp": 25767448125.2,
  "flag_url": "https://flagcdn.com/ng.svg",
  "last_refreshed_at": "2025-10-22T18:00:00Z"
}
```

**Error Response:**
```json
{
  "error": "Country not found"
}
```

---

### 4. Delete Country

**DELETE** `/countries/:name`

Deletes a country record from the database.

**Example:**
```bash
curl -X DELETE http://localhost:3000/countries/Nigeria
```

**Response:**
```json
{
  "message": "Country deleted successfully"
}
```

**Error Response:**
```json
{
  "error": "Country not found"
}
```

---

### 5. Get Status

**GET** `/status`

Returns total countries and last refresh timestamp.

**Example:**
```bash
curl http://localhost:3000/status
```

**Response:**
```json
{
  "total_countries": 250,
  "last_refreshed_at": "2025-10-22T18:00:00Z"
}
```

---

### 6. Get Summary Image

**GET** `/countries/image`

Serves the generated summary image with top 5 countries by GDP.

**Example:**
```bash
curl http://localhost:3000/countries/image --output summary.png
```

Or open in browser: `http://localhost:3000/countries/image`

**Error Response:**
```json
{
  "error": "Summary image not found"
}
```

---

## 🌐 Deployment to Azure

### Prerequisites for Azure Deployment

1. Azure account
2. Azure CLI installed
3. Azure Database for MySQL created

### Steps

#### 1. Create Azure Web App

```bash
# Login to Azure
az login

# Create resource group
az group create --name country-api-rg --location eastus

# Create App Service plan
az appservice plan create \
  --name country-api-plan \
  --resource-group country-api-rg \
  --sku B1 \
  --is-linux

# Create Web App
az webapp create \
  --resource-group country-api-rg \
  --plan country-api-plan \
  --name country-exchange-api \
  --runtime "NODE|18-lts"
```

#### 2. Create Azure Database for MySQL

```bash
# Create MySQL server
az mysql flexible-server create \
  --resource-group country-api-rg \
  --name country-db-server \
  --location eastus \
  --admin-user dbadmin \
  --admin-password <your-password> \
  --sku-name Standard_B1ms \
  --tier Burstable \
  --version 8.0.21

# Create database
az mysql flexible-server db create \
  --resource-group country-api-rg \
  --server-name country-db-server \
  --database-name country_exchange_db

# Configure firewall to allow Azure services
az mysql flexible-server firewall-rule create \
  --resource-group country-api-rg \
  --name country-db-server \
  --rule-name AllowAzure \
  --start-ip-address 0.0.0.0 \
  --end-ip-address 0.0.0.0
```

#### 3. Configure Application Settings

```bash
az webapp config appsettings set \
  --resource-group country-api-rg \
  --name country-exchange-api \
  --settings \
    NODE_ENV=production \
    PORT=8080 \
    DB_HOST=<your-mysql-server>.mysql.database.azure.com \
    DB_USER=dbadmin \
    DB_PASSWORD=<your-password> \
    DB_NAME=country_exchange_db \
    DB_PORT=3306 \
    COUNTRIES_API_URL=https://restcountries.com/v2/all?fields=name,capital,region,population,flag,currencies \
    EXCHANGE_RATES_API_URL=https://open.er-api.com/v6/latest/USD \
    API_TIMEOUT=10000
```

#### 4. Deploy Application

```bash
# Deploy from local Git
az webapp deployment source config-local-git \
  --name country-exchange-api \
  --resource-group country-api-rg

# Get deployment credentials
az webapp deployment list-publishing-credentials \
  --name country-exchange-api \
  --resource-group country-api-rg

# Add Azure remote and push
git remote add azure <deployment-git-url>
git push azure main
```

#### 5. Enable Logs

```bash
az webapp log config \
  --name country-exchange-api \
  --resource-group country-api-rg \
  --docker-container-logging filesystem

az webapp log tail \
  --name country-exchange-api \
  --resource-group country-api-rg
```

Your API will be available at: `https://country-exchange-api.azurewebsites.net`

---

## 📁 Project Structure

```
country-currency-exchange-api/
├── src/
│   ├── config/
│   │   └── database.js           # Database connection and initialization
│   ├── controllers/
│   │   └── countryController.js  # Request handlers
│   ├── services/
│   │   ├── countryService.js     # Business logic
│   │   └── externalApiService.js # External API calls
│   ├── repositories/
│   │   └── countryRepository.js  # Database operations
│   ├── middleware/
│   │   └── errorHandler.js       # Error handling middleware
│   ├── validators/
│   │   └── countryValidator.js   # Input validation
│   ├── utils/
│   │   └── imageGenerator.js     # Image generation utility
│   ├── routes/
│   │   └── countryRoutes.js      # API routes
│   └── server.js                 # Application entry point
├── cache/                        # Generated images
├── .env.example                  # Environment template
├── .gitignore
├── package.json
└── README.md
```

### Architecture Overview

**Layered Architecture Pattern:**

1. **Routes Layer** (`routes/`) - Defines API endpoints
2. **Controller Layer** (`controllers/`) - Handles HTTP requests/responses
3. **Service Layer** (`services/`) - Contains business logic
4. **Repository Layer** (`repositories/`) - Database operations
5. **Middleware** (`middleware/`) - Cross-cutting concerns (error handling)
6. **Utilities** (`utils/`) - Helper functions (image generation)

**Why This Structure?**

- **Separation of Concerns**: Each layer has a single responsibility
- **Testability**: Layers can be tested independently
- **Maintainability**: Changes in one layer don't affect others
- **Scalability**: Easy to add new features without breaking existing code

---

## 🧪 Testing

### Manual Testing with cURL

#### Test the refresh endpoint:
```bash
curl -X POST http://localhost:3000/countries/refresh
```

#### Test filtering by region:
```bash
curl "http://localhost:3000/countries?region=Africa"
```

#### Test sorting by GDP:
```bash
curl "http://localhost:3000/countries?sort=gdp_desc"
```

#### Test getting a specific country:
```bash
curl http://localhost:3000/countries/Nigeria
```

#### Test status endpoint:
```bash
curl http://localhost:3000/status
```

#### Test image generation:
```bash
curl http://localhost:3000/countries/image --output test-summary.png
```

#### Test deleting a country:
```bash
curl -X DELETE http://localhost:3000/countries/Nigeria
```

### Testing Error Scenarios

#### Test 404 (Country not found):
```bash
curl http://localhost:3000/countries/NonExistentCountry
```

Expected response:
```json
{
  "error": "Country not found"
}
```

#### Test image not found:
```bash
# Before running refresh
curl http://localhost:3000/countries/image
```

Expected response:
```json
{
  "error": "Summary image not found"
}
```

---

## 🔍 Troubleshooting

### Common Issues

**1. Database Connection Error**

```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution**: Ensure MySQL is running and credentials in `.env` are correct.

```bash
# Check MySQL status
sudo systemctl status mysql

# Start MySQL if not running
sudo systemctl start mysql
```

**2. Canvas Installation Error**

```
Error: Cannot find module 'canvas'
```

**Solution**: Install system dependencies for canvas:

```bash
# Ubuntu/Debian
sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev

# macOS
brew install pkg-config cairo pango libpng jpeg giflib librsvg

# Then reinstall
npm install canvas
```

**3. External API Timeout**

```json
{
  "error": "External data source unavailable",
  "details": "Could not fetch data from RestCountries API"
}
```

**Solution**: Check internet connection or increase `API_TIMEOUT` in `.env`.

**4. Port Already in Use**

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution**: Change PORT in `.env` or kill the process using port 3000:

```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

---

## 📝 Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| PORT | No | 3000 | Server port |
| NODE_ENV | No | development | Environment mode |
| DB_HOST | Yes | - | MySQL host |
| DB_USER | Yes | - | MySQL username |
| DB_PASSWORD | Yes | - | MySQL password |
| DB_NAME | Yes | - | Database name |
| DB_PORT | No | 3306 | MySQL port |
| COUNTRIES_API_URL | No | (preset) | RestCountries API URL |
| EXCHANGE_RATES_API_URL | No | (preset) | Exchange Rates API URL |
| API_TIMEOUT | No | 10000 | API timeout in ms |

---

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