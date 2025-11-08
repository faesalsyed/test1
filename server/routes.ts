import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { predictETA, suggestRoutes, simulateRoute } from "./ai_fallback";
import { runMockAgent } from "./mock_agent";
import type { GPSEvent, InsertExperiment } from "@shared/schema";

// Store recent GPS events for ETA prediction (in-memory buffer)
const gpsBuffer = new Map<string, GPSEvent[]>();
const MAX_GPS_BUFFER_SIZE = 20;

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Health check endpoint
  app.get("/api/health", async (req, res) => {
    res.json({ ok: true, timestamp: Date.now() });
  });

  // Get all active buses
  app.get("/api/buses", async (req, res) => {
    try {
      const buses = await storage.getAllBuses();
      res.json(buses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get ETA for a specific bus to a stop
  app.get("/api/eta", async (req, res) => {
    try {
      const { bus_id, stop_id } = req.query;
      
      if (!bus_id || !stop_id) {
        return res.status(400).json({ error: "bus_id and stop_id are required" });
      }

      const stop = await storage.getStop(stop_id as string);
      if (!stop) {
        return res.status(404).json({ error: "Stop not found" });
      }

      // Get recent GPS points for this bus
      const recentPoints = gpsBuffer.get(bus_id as string) || [];
      
      // Predict ETA using fallback service
      const eta = predictETA(bus_id as string, recentPoints, stop.lat, stop.lon);
      
      res.json(eta);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Suggest alternative routes for a bus
  app.post("/api/suggest-route", async (req, res) => {
    try {
      const { bus_id, current_route } = req.body;
      
      if (!bus_id || !current_route) {
        return res.status(400).json({ error: "bus_id and current_route are required" });
      }

      const suggestions = suggestRoutes(bus_id, current_route);
      
      // Return first suggestion as primary
      const primary = suggestions[0];
      
      res.json({
        alt_route: primary.alt_route,
        est_fuel_saved_liters: primary.est_fuel_saved_liters,
        est_co2_kg: primary.est_co2_kg,
        distance_km: primary.distance_km,
        confidence: primary.confidence,
        all_suggestions: suggestions,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Run simulation for a route
  app.post("/api/simulate", async (req, res) => {
    try {
      const { bus_id, action } = req.body;
      
      if (!bus_id) {
        return res.status(400).json({ error: "bus_id is required" });
      }

      // Get route suggestion
      const suggestions = suggestRoutes(bus_id, "Current Route");
      const suggestion = suggestions[0];
      
      // Simulate the route
      const simulation = simulateRoute(bus_id, suggestion.alt_route, suggestion.distance_km);
      
      res.json({
        simulation,
        suggestion,
        message: `Simulation completed for ${bus_id}`,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Approve an experiment
  app.post("/api/approve", async (req, res) => {
    try {
      const { experiment_id, approved_by } = req.body;
      
      if (!experiment_id) {
        return res.status(400).json({ error: "experiment_id is required" });
      }

      const updated = await storage.updateExperiment(experiment_id, {
        approved: true,
        approvedBy: approved_by || "system",
      });

      if (!updated) {
        return res.status(404).json({ error: "Experiment not found" });
      }

      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Seed dataset from CSV
  app.post("/api/seed-dataset", async (req, res) => {
    try {
      // This will be implemented with actual CSV loading
      // For now, create some sample data
      
      // Clear existing data
      await storage.clear();
      
      // Seed sample stops
      const stops = [
        { id: "STOP-001", name: "Market St & 5th Ave", lat: 37.7858, lon: -122.4064 },
        { id: "STOP-002", name: "Downtown Terminal", lat: 37.7897, lon: -122.3974 },
        { id: "STOP-003", name: "Waterfront Plaza", lat: 37.7955, lon: -122.3937 },
      ];
      
      for (const stop of stops) {
        await storage.createStop(stop);
      }
      
      // Seed sample buses
      const buses = [
        { id: "BUS-001", lastLat: 37.7749, lastLon: -122.4194, lastSpeed: 25, lastTs: Date.now() },
        { id: "BUS-002", lastLat: 37.7849, lastLon: -122.4094, lastSpeed: 30, lastTs: Date.now() },
        { id: "BUS-003", lastLat: 37.7649, lastLon: -122.4294, lastSpeed: 20, lastTs: Date.now() },
      ];
      
      for (const bus of buses) {
        await storage.upsertBus(bus);
      }
      
      res.json({ 
        message: "Dataset seeded successfully",
        stops: stops.length,
        buses: buses.length,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get all experiments
  app.get("/api/experiments", async (req, res) => {
    try {
      const experiments = await storage.getAllExperiments();
      res.json(experiments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create a new experiment
  app.post("/api/experiments", async (req, res) => {
    try {
      const { busId, suggestionJson, simulationJson } = req.body;
      
      if (!busId || !suggestionJson || !simulationJson) {
        return res.status(400).json({ 
          error: "busId, suggestionJson, and simulationJson are required" 
        });
      }

      const experiment = await storage.createExperiment({
        busId,
        suggestionJson: JSON.stringify(suggestionJson),
        simulationJson: JSON.stringify(simulationJson),
        approved: null,
        approvedBy: null,
      });

      res.json(experiment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mock agent endpoint
  app.post("/api/run-agent", async (req, res) => {
    try {
      const { bus_id, forecast } = req.body;
      
      if (!bus_id) {
        return res.status(400).json({ error: "bus_id is required" });
      }

      const agentResponse = runMockAgent(bus_id, forecast || {});
      res.json(agentResponse);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create HTTP server
  const httpServer = createServer(app);

  // Set up WebSocket server for driver GPS streaming
  const wss = new WebSocketServer({ 
    server: httpServer,
    path: "/ws/driver"
  });

  wss.on("connection", (ws: WebSocket) => {
    console.log("Driver simulator connected via WebSocket");

    ws.on("message", async (message: string) => {
      try {
        const gpsEvent: GPSEvent = JSON.parse(message.toString());
        
        // Validate GPS event
        if (!gpsEvent.bus_id || typeof gpsEvent.lat !== 'number' || typeof gpsEvent.lon !== 'number') {
          ws.send(JSON.stringify({ error: "Invalid GPS event format" }));
          return;
        }

        // Update bus position in storage
        await storage.upsertBus({
          id: gpsEvent.bus_id,
          lastLat: gpsEvent.lat,
          lastLon: gpsEvent.lon,
          lastSpeed: gpsEvent.speed,
          lastTs: gpsEvent.ts,
        });

        // Add to GPS buffer for ETA calculation
        let buffer = gpsBuffer.get(gpsEvent.bus_id) || [];
        buffer.push(gpsEvent);
        
        // Keep only recent points
        if (buffer.length > MAX_GPS_BUFFER_SIZE) {
          buffer = buffer.slice(-MAX_GPS_BUFFER_SIZE);
        }
        gpsBuffer.set(gpsEvent.bus_id, buffer);

        // Acknowledge receipt
        ws.send(JSON.stringify({ 
          status: "ok", 
          bus_id: gpsEvent.bus_id,
          timestamp: Date.now()
        }));
        
      } catch (error: any) {
        console.error("WebSocket message error:", error);
        ws.send(JSON.stringify({ error: error.message }));
      }
    });

    ws.on("close", () => {
      console.log("Driver simulator disconnected");
    });

    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
    });
  });

  return httpServer;
}
