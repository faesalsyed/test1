/**
 * AI Fallback Service
 * 
 * Provides deterministic ETA prediction and route suggestions when Python AI service is unavailable.
 * Uses simple moving averages and heuristics instead of ML models.
 */

import type { ETAResponse, RouteSuggestion, SimulationResult, GPSEvent } from "@shared/schema";

// Simulation constants (explicit as per requirements)
export const FUEL_RATE_L_PER_KM = 0.3; // Default fuel consumption rate
export const CO2_PER_LITER_DIESEL = 2.68; // kg CO2 per liter of diesel
export const ROUTE_EFFICIENCY_FACTORS = {
  express: 0.85, // 15% more efficient
  standard: 1.0,  // baseline
  scenic: 1.15,   // 15% less efficient
};

/**
 * Calculate ETA using moving average of recent GPS points
 * Simple heuristic: average speed over last N points, distance to stop
 */
export function predictETA(
  busId: string,
  recentPoints: GPSEvent[],
  targetLat: number,
  targetLon: number
): ETAResponse {
  if (recentPoints.length === 0) {
    return {
      eta_minutes: 15,
      confidence: 0.3,
      model: "fallback",
    };
  }

  // Calculate average speed from recent points
  const avgSpeed = recentPoints.reduce((sum, p) => sum + p.speed, 0) / recentPoints.length;
  
  // Simple distance calculation (Euclidean approximation - good enough for demo)
  const lastPoint = recentPoints[recentPoints.length - 1];
  const latDiff = targetLat - lastPoint.lat;
  const lonDiff = targetLon - lastPoint.lon;
  const distanceKm = Math.sqrt(latDiff * latDiff + lonDiff * lonDiff) * 111; // rough km conversion
  
  // ETA calculation with buffer for stops
  const baseEtaMinutes = avgSpeed > 0 ? (distanceKm / avgSpeed) * 60 : 20;
  const etaWithBuffer = baseEtaMinutes * 1.2; // 20% buffer for stops and traffic
  
  // Confidence based on data recency and point count
  const dataAge = Date.now() - recentPoints[recentPoints.length - 1].ts;
  const ageConfidence = Math.max(0, 1 - (dataAge / 300000)); // decay over 5 minutes
  const sampleConfidence = Math.min(1, recentPoints.length / 10); // more points = more confident
  const confidence = (ageConfidence + sampleConfidence) / 2;
  
  return {
    eta_minutes: Math.round(etaWithBuffer),
    confidence: Math.max(0.3, Math.min(0.95, confidence)),
    model: "fallback",
  };
}

/**
 * Generate route suggestions based on simple heuristics
 * Returns 3 deterministic alternatives with estimated savings
 */
export function suggestRoutes(busId: string, currentRoute: string): RouteSuggestion[] {
  // Deterministic suggestions based on bus ID hash
  const hash = busId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const seed = hash % 100;
  
  const baseDistance = 12 + (seed % 5); // 12-17 km
  
  return [
    {
      alt_route: "Express via Main Street",
      distance_km: baseDistance * 0.95,
      est_fuel_saved_liters: calculateFuelSaved(baseDistance, baseDistance * 0.95, 'express'),
      est_co2_kg: calculateFuelSaved(baseDistance, baseDistance * 0.95, 'express') * CO2_PER_LITER_DIESEL,
      confidence: 0.85 + (seed % 10) / 100,
    },
    {
      alt_route: "Avoid Downtown Core",
      distance_km: baseDistance * 1.05,
      est_fuel_saved_liters: calculateFuelSaved(baseDistance, baseDistance * 1.05, 'standard'),
      est_co2_kg: calculateFuelSaved(baseDistance, baseDistance * 1.05, 'standard') * CO2_PER_LITER_DIESEL,
      confidence: 0.72 + (seed % 15) / 100,
    },
    {
      alt_route: "Waterfront Scenic Route",
      distance_km: baseDistance * 0.92,
      est_fuel_saved_liters: calculateFuelSaved(baseDistance, baseDistance * 0.92, 'scenic'),
      est_co2_kg: calculateFuelSaved(baseDistance, baseDistance * 0.92, 'scenic') * CO2_PER_LITER_DIESEL,
      confidence: 0.90 + (seed % 8) / 100,
    },
  ];
}

/**
 * Calculate fuel saved based on distance delta and route efficiency
 * Formula: saved_liters = distance_delta_km * fuel_rate_l_per_km * route_efficiency_factor
 */
function calculateFuelSaved(
  currentDistanceKm: number,
  altDistanceKm: number,
  routeType: keyof typeof ROUTE_EFFICIENCY_FACTORS
): number {
  const distanceDelta = currentDistanceKm - altDistanceKm;
  const efficiencyFactor = ROUTE_EFFICIENCY_FACTORS[routeType];
  const fuelSaved = Math.abs(distanceDelta) * FUEL_RATE_L_PER_KM * efficiencyFactor;
  return Math.max(0, fuelSaved);
}

/**
 * Run deterministic simulation of a route
 * Returns fuel consumption, CO2 emissions, and estimated time
 */
export function simulateRoute(
  busId: string,
  route: string,
  distanceKm: number
): SimulationResult {
  // Determine route type from name
  let routeType: keyof typeof ROUTE_EFFICIENCY_FACTORS = 'standard';
  if (route.toLowerCase().includes('express')) routeType = 'express';
  if (route.toLowerCase().includes('scenic') || route.toLowerCase().includes('waterfront')) routeType = 'scenic';
  
  const efficiencyFactor = ROUTE_EFFICIENCY_FACTORS[routeType];
  const fuelUsed = distanceKm * FUEL_RATE_L_PER_KM * efficiencyFactor;
  const co2 = fuelUsed * CO2_PER_LITER_DIESEL;
  
  // Estimated time: assume 25 km/h average with stops
  const timeMinutes = (distanceKm / 25) * 60;
  
  return {
    route,
    distance_km: distanceKm,
    fuel_used_liters: parseFloat(fuelUsed.toFixed(2)),
    co2_kg: parseFloat(co2.toFixed(2)),
    time_minutes: Math.round(timeMinutes),
  };
}
