import { describe, it, expect } from '@jest/globals';
import { 
  predictETA, 
  suggestRoutes, 
  simulateRoute,
  FUEL_RATE_L_PER_KM,
  CO2_PER_LITER_DIESEL,
  ROUTE_EFFICIENCY_FACTORS
} from '../ai_fallback.js';

interface GPSEvent {
  bus_id: string;
  lat: number;
  lon: number;
  speed: number;
  ts: number;
}

describe('AI Fallback Service', () => {
  describe('predictETA', () => {
    it('should return valid ETA response with empty points', () => {
      const result = predictETA('BUS-001', [], 37.7858, -122.4064);
      
      expect(result).toHaveProperty('eta_minutes');
      expect(result).toHaveProperty('confidence');
      expect(result).toHaveProperty('model');
      expect(result.model).toBe('fallback');
      expect(typeof result.eta_minutes).toBe('number');
      expect(typeof result.confidence).toBe('number');
      expect(result.confidence).toBeGreaterThanOrEqual(0);
      expect(result.confidence).toBeLessThanOrEqual(1);
    });

    it('should calculate ETA based on recent GPS points', () => {
      const recentPoints: GPSEvent[] = [
        { bus_id: 'BUS-001', lat: 37.7749, lon: -122.4194, speed: 25, ts: Date.now() - 30000 },
        { bus_id: 'BUS-001', lat: 37.7759, lon: -122.4184, speed: 28, ts: Date.now() - 20000 },
        { bus_id: 'BUS-001', lat: 37.7769, lon: -122.4174, speed: 30, ts: Date.now() - 10000 },
      ];

      const result = predictETA('BUS-001', recentPoints, 37.7858, -122.4064);
      
      expect(result.eta_minutes).toBeGreaterThan(0);
      expect(result.eta_minutes).toBeLessThan(60);
      expect(result.confidence).toBeGreaterThan(0.3);
    });

    it('should have lower confidence for old data', () => {
      const oldPoints: GPSEvent[] = [
        { bus_id: 'BUS-001', lat: 37.7749, lon: -122.4194, speed: 25, ts: Date.now() - 600000 }, // 10 min old
      ];

      const result = predictETA('BUS-001', oldPoints, 37.7858, -122.4064);
      
      expect(result.confidence).toBeLessThan(0.5);
    });
  });

  describe('suggestRoutes', () => {
    it('should return 3 route suggestions', () => {
      const suggestions = suggestRoutes('BUS-001', 'Current Route');
      
      expect(suggestions).toHaveLength(3);
      suggestions.forEach(suggestion => {
        expect(suggestion).toHaveProperty('alt_route');
        expect(suggestion).toHaveProperty('distance_km');
        expect(suggestion).toHaveProperty('est_fuel_saved_liters');
        expect(suggestion).toHaveProperty('est_co2_kg');
        expect(suggestion).toHaveProperty('confidence');
      });
    });

    it('should calculate CO2 savings correctly', () => {
      const suggestions = suggestRoutes('BUS-001', 'Current Route');
      
      suggestions.forEach(suggestion => {
        const expectedCO2 = suggestion.est_fuel_saved_liters * CO2_PER_LITER_DIESEL;
        expect(Math.abs(suggestion.est_co2_kg - expectedCO2)).toBeLessThan(0.01);
      });
    });

    it('should be deterministic for same bus ID', () => {
      const suggestions1 = suggestRoutes('BUS-001', 'Route A');
      const suggestions2 = suggestRoutes('BUS-001', 'Route B');
      
      expect(suggestions1[0].distance_km).toBe(suggestions2[0].distance_km);
      expect(suggestions1[0].est_fuel_saved_liters).toBe(suggestions2[0].est_fuel_saved_liters);
    });
  });

  describe('simulateRoute', () => {
    it('should calculate fuel and CO2 correctly for express route', () => {
      const distance = 15;
      const result = simulateRoute('BUS-001', 'Express Route via Highway', distance);
      
      const expectedFuel = distance * FUEL_RATE_L_PER_KM * ROUTE_EFFICIENCY_FACTORS.express;
      const expectedCO2 = expectedFuel * CO2_PER_LITER_DIESEL;
      
      expect(result.fuel_used_liters).toBeCloseTo(expectedFuel, 2);
      expect(result.co2_kg).toBeCloseTo(expectedCO2, 2);
      expect(result.distance_km).toBe(distance);
      expect(result.time_minutes).toBeGreaterThan(0);
    });

    it('should calculate fuel and CO2 correctly for scenic route', () => {
      const distance = 12;
      const result = simulateRoute('BUS-001', 'Scenic Waterfront Route', distance);
      
      const expectedFuel = distance * FUEL_RATE_L_PER_KM * ROUTE_EFFICIENCY_FACTORS.scenic;
      const expectedCO2 = expectedFuel * CO2_PER_LITER_DIESEL;
      
      expect(result.fuel_used_liters).toBeCloseTo(expectedFuel, 2);
      expect(result.co2_kg).toBeCloseTo(expectedCO2, 2);
    });

    it('should use standard efficiency for unknown route types', () => {
      const distance = 10;
      const result = simulateRoute('BUS-001', 'Unknown Route', distance);
      
      const expectedFuel = distance * FUEL_RATE_L_PER_KM * ROUTE_EFFICIENCY_FACTORS.standard;
      
      expect(result.fuel_used_liters).toBeCloseTo(expectedFuel, 2);
    });
  });

  describe('Simulation Constants', () => {
    it('should have correct fuel rate constant', () => {
      expect(FUEL_RATE_L_PER_KM).toBe(0.3);
    });

    it('should have correct CO2 constant', () => {
      expect(CO2_PER_LITER_DIESEL).toBe(2.68);
    });

    it('should have correct efficiency factors', () => {
      expect(ROUTE_EFFICIENCY_FACTORS.express).toBe(0.85);
      expect(ROUTE_EFFICIENCY_FACTORS.standard).toBe(1.0);
      expect(ROUTE_EFFICIENCY_FACTORS.scenic).toBe(1.15);
    });
  });
});
