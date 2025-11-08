import { 
  type Bus, type InsertBus,
  type Stop, type InsertStop,
  type Experiment, type InsertExperiment
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Bus operations
  getBus(id: string): Promise<Bus | undefined>;
  getAllBuses(): Promise<Bus[]>;
  upsertBus(bus: InsertBus): Promise<Bus>;
  
  // Stop operations
  getStop(id: string): Promise<Stop | undefined>;
  getAllStops(): Promise<Stop[]>;
  createStop(stop: InsertStop): Promise<Stop>;
  
  // Experiment operations
  getExperiment(id: string): Promise<Experiment | undefined>;
  getAllExperiments(): Promise<Experiment[]>;
  createExperiment(experiment: InsertExperiment): Promise<Experiment>;
  updateExperiment(id: string, updates: Partial<Experiment>): Promise<Experiment | undefined>;
  
  // Utility
  clear(): Promise<void>;
}

export class MemStorage implements IStorage {
  private buses: Map<string, Bus>;
  private stops: Map<string, Stop>;
  private experiments: Map<string, Experiment>;

  constructor() {
    this.buses = new Map();
    this.stops = new Map();
    this.experiments = new Map();
  }

  // Bus operations
  async getBus(id: string): Promise<Bus | undefined> {
    return this.buses.get(id);
  }

  async getAllBuses(): Promise<Bus[]> {
    return Array.from(this.buses.values());
  }

  async upsertBus(bus: InsertBus): Promise<Bus> {
    const fullBus: Bus = {
      lastSpeed: 0,
      ...bus,
    };
    this.buses.set(bus.id, fullBus);
    return fullBus;
  }

  // Stop operations
  async getStop(id: string): Promise<Stop | undefined> {
    return this.stops.get(id);
  }

  async getAllStops(): Promise<Stop[]> {
    return Array.from(this.stops.values());
  }

  async createStop(stop: InsertStop): Promise<Stop> {
    this.stops.set(stop.id, stop);
    return stop;
  }

  // Experiment operations
  async getExperiment(id: string): Promise<Experiment | undefined> {
    return this.experiments.get(id);
  }

  async getAllExperiments(): Promise<Experiment[]> {
    return Array.from(this.experiments.values());
  }

  async createExperiment(insertExperiment: InsertExperiment): Promise<Experiment> {
    const id = `EXP-${randomUUID().slice(0, 8).toUpperCase()}`;
    const experiment: Experiment = {
      id,
      createdAt: new Date(),
      busId: insertExperiment.busId,
      suggestionJson: insertExperiment.suggestionJson,
      simulationJson: insertExperiment.simulationJson,
      approved: insertExperiment.approved ?? null,
      approvedBy: insertExperiment.approvedBy ?? null,
    };
    this.experiments.set(id, experiment);
    return experiment;
  }

  async updateExperiment(id: string, updates: Partial<Experiment>): Promise<Experiment | undefined> {
    const existing = this.experiments.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.experiments.set(id, updated);
    return updated;
  }

  async clear(): Promise<void> {
    this.buses.clear();
    this.stops.clear();
    this.experiments.clear();
  }
}

export const storage = new MemStorage();
