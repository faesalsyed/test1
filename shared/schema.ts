import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Buses table - tracks current bus positions and state
export const buses = pgTable("buses", {
  id: varchar("id").primaryKey(),
  lastLat: real("last_lat").notNull(),
  lastLon: real("last_lon").notNull(),
  lastSpeed: real("last_speed").notNull().default(0),
  lastTs: integer("last_ts").notNull(), // Unix timestamp in milliseconds
});

// Stops table - bus stop locations
export const stops = pgTable("stops", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  lat: real("lat").notNull(),
  lon: real("lon").notNull(),
});

// Experiments table - route optimization experiments
export const experiments = pgTable("experiments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  busId: varchar("bus_id").notNull(),
  suggestionJson: text("suggestion_json").notNull(), // JSON string of route suggestion
  simulationJson: text("simulation_json").notNull(), // JSON string of simulation results
  approved: boolean("approved"), // null=pending, true=approved, false=rejected
  approvedBy: text("approved_by"),
});

// Insert schemas
export const insertBusSchema = createInsertSchema(buses).omit({});
export const insertStopSchema = createInsertSchema(stops).omit({});
export const insertExperimentSchema = createInsertSchema(experiments).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertBus = z.infer<typeof insertBusSchema>;
export type Bus = typeof buses.$inferSelect;

export type InsertStop = z.infer<typeof insertStopSchema>;
export type Stop = typeof stops.$inferSelect;

export type InsertExperiment = z.infer<typeof insertExperimentSchema>;
export type Experiment = typeof experiments.$inferSelect;

// Additional types for API responses
export interface ETAResponse {
  eta_minutes: number;
  confidence: number;
  model: "py" | "fallback";
}

export interface RouteSuggestion {
  alt_route: string;
  est_fuel_saved_liters: number;
  est_co2_kg: number;
  distance_km: number;
  confidence: number;
}

export interface SimulationResult {
  route: string;
  distance_km: number;
  fuel_used_liters: number;
  co2_kg: number;
  time_minutes: number;
}

export interface GPSEvent {
  bus_id: string;
  lat: number;
  lon: number;
  speed: number;
  ts: number;
}
