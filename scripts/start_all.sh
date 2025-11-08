#!/bin/bash
# Start all services for local development

echo "🚀 Starting EcoTransit services..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

# Run migrations
echo "📦 Running migrations..."
node scripts/migrate.js

# Seed data
echo "🌱 Seeding database..."
node scripts/seed.js &

# Start development servers
echo "🔥 Starting development servers..."
npm run dev
