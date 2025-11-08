import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import express from 'express';
import { registerRoutes } from '../routes';
import { storage } from '../storage';
import type { Server } from 'http';

let app: express.Express;
let server: Server;
let baseURL: string;

beforeAll(async () => {
  app = express();
  app.use(express.json());
  server = await registerRoutes(app);
  
  await new Promise<void>((resolve) => {
    server.listen(0, () => {
      const address = server.address();
      if (address && typeof address === 'object') {
        baseURL = `http://localhost:${address.port}`;
      }
      resolve();
    });
  });
  
  // Seed test data
  await storage.clear();
  await storage.upsertBus({
    id: 'TEST-BUS-001',
    lastLat: 37.7749,
    lastLon: -122.4194,
    lastSpeed: 25,
    lastTs: Date.now(),
  });
  await storage.createStop({
    id: 'TEST-STOP-001',
    name: 'Test Stop',
    lat: 37.7858,
    lon: -122.4064,
  });
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => {
      if (err) reject(err);
      else resolve();
    });
  });
});

describe('API Endpoints', () => {
  describe('GET /api/health', () => {
    it('should return healthy status', async () => {
      const response = await fetch(`${baseURL}/api/health`);
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(data.ok).toBe(true);
      expect(data).toHaveProperty('timestamp');
    });
  });

  describe('GET /api/buses', () => {
    it('should return list of buses', async () => {
      const response = await fetch(`${baseURL}/api/buses`);
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBeGreaterThan(0);
      
      const bus = data[0];
      expect(bus).toHaveProperty('id');
      expect(bus).toHaveProperty('lastLat');
      expect(bus).toHaveProperty('lastLon');
      expect(bus).toHaveProperty('lastSpeed');
    });
  });

  describe('GET /api/eta', () => {
    it('should return ETA prediction', async () => {
      const response = await fetch(
        `${baseURL}/api/eta?bus_id=TEST-BUS-001&stop_id=TEST-STOP-001`
      );
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('eta_minutes');
      expect(data).toHaveProperty('confidence');
      expect(data).toHaveProperty('model');
      expect(data.model).toBe('fallback');
      expect(typeof data.eta_minutes).toBe('number');
      expect(data.confidence).toBeGreaterThanOrEqual(0);
      expect(data.confidence).toBeLessThanOrEqual(1);
    });

    it('should return 400 for missing parameters', async () => {
      const response = await fetch(`${baseURL}/api/eta?bus_id=TEST-BUS-001`);
      
      expect(response.ok).toBe(false);
      expect(response.status).toBe(400);
    });

    it('should return 404 for unknown stop', async () => {
      const response = await fetch(
        `${baseURL}/api/eta?bus_id=TEST-BUS-001&stop_id=UNKNOWN-STOP`
      );
      
      expect(response.ok).toBe(false);
      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/simulate', () => {
    it('should run simulation and return results', async () => {
      const response = await fetch(`${baseURL}/api/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bus_id: 'TEST-BUS-001', action: 'simulate' }),
      });
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('simulation');
      expect(data).toHaveProperty('suggestion');
      expect(data.simulation).toHaveProperty('fuel_used_liters');
      expect(data.simulation).toHaveProperty('co2_kg');
      expect(data.simulation).toHaveProperty('distance_km');
    });

    it('should return 400 for missing bus_id', async () => {
      const response = await fetch(`${baseURL}/api/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'simulate' }),
      });
      
      expect(response.ok).toBe(false);
      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/suggest-route', () => {
    it('should return route suggestions', async () => {
      const response = await fetch(`${baseURL}/api/suggest-route`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bus_id: 'TEST-BUS-001', current_route: 'Route 38' }),
      });
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('alt_route');
      expect(data).toHaveProperty('est_fuel_saved_liters');
      expect(data).toHaveProperty('est_co2_kg');
      expect(data).toHaveProperty('confidence');
    });
  });

  describe('POST /api/run-agent', () => {
    it('should return mock agent suggestions', async () => {
      const response = await fetch(`${baseURL}/api/run-agent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bus_id: 'TEST-BUS-001', forecast: {} }),
      });
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('suggestions');
      expect(data).toHaveProperty('model');
      expect(Array.isArray(data.suggestions)).toBe(true);
      expect(data.suggestions.length).toBe(3);
      
      data.suggestions.forEach((suggestion: any) => {
        expect(suggestion).toHaveProperty('route_name');
        expect(suggestion).toHaveProperty('expected_savings_liters');
        expect(suggestion).toHaveProperty('expected_co2_savings_kg');
        expect(suggestion).toHaveProperty('confidence');
      });
    });
  });

  describe('POST /api/seed-dataset', () => {
    it('should seed database successfully', async () => {
      const response = await fetch(`${baseURL}/api/seed-dataset`, {
        method: 'POST',
      });
      const data = await response.json();
      
      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('message');
      expect(data).toHaveProperty('stops');
      expect(data).toHaveProperty('buses');
    });
  });
});
