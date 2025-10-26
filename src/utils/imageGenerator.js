const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

class ImageGenerator {
  async generateSummary(data) {
    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(0, 0, width, 80);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Country Exchange Summary', width / 2, 50);

    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Total Countries: ${data.totalCountries}`, 50, 140);

    ctx.font = '18px Arial';
    ctx.fillStyle = '#7f8c8d';
    const timestamp = new Date(data.lastRefreshed).toISOString();
    ctx.fillText(`Last Refreshed: ${timestamp}`, 50, 170);

    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 22px Arial';
    ctx.fillText('Top 5 Countries by Estimated GDP:', 50, 230);

    ctx.font = '18px Arial';
    let yPosition = 270;
    data.top5Countries.forEach((country, index) => {
      const gdpFormatted = country.estimated_gdp 
        ? `$${Number(country.estimated_gdp).toLocaleString('en-US', { maximumFractionDigits: 2 })}`
        : 'N/A';
      
      ctx.fillStyle = '#34495e';
      ctx.fillText(`${index + 1}. ${country.name}`, 70, yPosition);
      
      ctx.fillStyle = '#27ae60';
      ctx.fillText(gdpFormatted, 400, yPosition);
      
      yPosition += 40;
    });

    const cacheDir = path.join(__dirname, '../../cache');
    if (!fs.existsSync(cacheDir)) {
      fs.mkdirSync(cacheDir, { recursive: true });
    }

    const buffer = canvas.toBuffer('image/png');
    const imagePath = path.join(cacheDir, 'summary.png');
    fs.writeFileSync(imagePath, buffer);

    return imagePath;
  }
}

module.exports = new ImageGenerator();