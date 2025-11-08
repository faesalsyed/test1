/**
 * Seed script - loads CSV data into storage
 * Usage: node scripts/seed.js
 */

const fs = require('fs');
const path = require('path');

// Parse CSV file
function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.trim().split('\n');
  const headers = lines[0].split(',');
  
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj = {};
    headers.forEach((header, i) => {
      const value = values[i];
      // Try to parse numbers
      obj[header] = isNaN(value) ? value : parseFloat(value);
    });
    return obj;
  });
}

async function seed() {
  console.log('🌱 Seeding database...');
  
  try {
    // Load CSV files
    const stopsPath = path.join(__dirname, '../data/stops.csv');
    const routesPath = path.join(__dirname, '../data/bus_routes.csv');
    
    const stops = parseCSV(stopsPath);
    const routes = parseCSV(routesPath);
    
    console.log(`📍 Loaded ${stops.length} stops`);
    console.log(`🚌 Loaded ${routes.length} GPS points`);
    
    // Call the seed API endpoint
    const response = await fetch('http://localhost:5000/api/seed-dataset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      throw new Error(`Seed API failed: ${response.statusText}`);
    }
    
    const result = await response.json();
    console.log('✅ Seed completed:', result);
    
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
}

seed();
