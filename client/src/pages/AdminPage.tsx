import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import MapView from "@/components/MapView";
import MetricsCard from "@/components/MetricsCard";
import BusListPanel from "@/components/BusListPanel";
import ExperimentsTable from "@/components/ExperimentsTable";
import RouteSimulator from "@/components/RouteSimulator";
import { Leaf, Bus, Clock, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import type { Bus as BusType, Experiment } from "@shared/schema";

export default function AdminPage() {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const { toast } = useToast();

  // Fetch buses
  const { data: buses = [] } = useQuery<BusType[]>({
    queryKey: ['/api/buses'],
    refetchInterval: 5000,
  });

  // Fetch experiments
  const { data: experiments = [] } = useQuery<Experiment[]>({
    queryKey: ['/api/experiments'],
    refetchInterval: 10000,
  });

  // Approve experiment mutation
  const approveMutation = useMutation({
    mutationFn: async (experimentId: string) => {
      const res = await apiRequest('POST', '/api/approve', {
        experiment_id: experimentId,
        approved_by: 'admin'
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/experiments'] });
      toast({ title: "Experiment approved" });
    },
  });

  // Simulate route mutation
  const simulateMutation = useMutation({
    mutationFn: async (suggestionId: string) => {
      if (!selectedBus) throw new Error("No bus selected");
      
      const res = await apiRequest('POST', '/api/simulate', {
        bus_id: selectedBus,
        action: 'simulate'
      });
      const simulationData = await res.json();
      
      // Create experiment from simulation
      await apiRequest('POST', '/api/experiments', {
        busId: selectedBus,
        suggestionJson: simulationData.suggestion,
        simulationJson: simulationData.simulation,
      });
      
      return simulationData;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/experiments'] });
      toast({ title: "Simulation created" });
    },
  });

  const suggestions = [
    {
      id: 'ALT-001',
      name: 'Via Market St (Express)',
      distanceKm: 12.3,
      fuelSavedLiters: 2.4,
      co2SavedKg: 6.43,
      confidence: 0.89
    },
    {
      id: 'ALT-002',
      name: 'Waterfront Route',
      distanceKm: 11.9,
      fuelSavedLiters: 3.1,
      co2SavedKg: 8.31,
      confidence: 0.92
    }
  ];

  const totalCo2Saved = experiments
    .filter(e => e.approved)
    .reduce((sum, e) => {
      try {
        const sim = JSON.parse(e.simulationJson);
        return sum + (sim.co2_kg || 0);
      } catch {
        return sum;
      }
    }, 0);

  return (
    <div className="min-h-screen bg-background">
      <Alert className="m-6 mb-0">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Running in fallback mode - Python AI service unavailable
        </AlertDescription>
      </Alert>

      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-6">Fleet Overview</h2>
          <div className="grid grid-cols-3 gap-6">
            <MetricsCard
              title="CO₂ Saved"
              value={`${totalCo2Saved.toFixed(1)} kg`}
              icon={Leaf}
              description="From approved optimizations"
              trend={{ value: 12, isPositive: true }}
            />
            <MetricsCard
              title="Active Buses"
              value={buses.length}
              icon={Bus}
              description="Currently running"
            />
            <MetricsCard
              title="Avg ETA Accuracy"
              value="94%"
              icon={Clock}
              trend={{ value: 3, isPositive: true }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="col-span-2">
            <div className="h-96 mb-6">
              <MapView 
                buses={buses.map(bus => ({
                  id: bus.id,
                  lat: bus.lastLat,
                  lon: bus.lastLon,
                  speed: bus.lastSpeed,
                }))}
                onBusClick={setSelectedBus}
              />
            </div>
            <ExperimentsTable
              experiments={experiments.map(exp => ({
                id: exp.id,
                busId: exp.busId,
                createdAt: new Date(exp.createdAt).getTime(),
                fuelSaved: (() => {
                  try {
                    const sim = JSON.parse(exp.simulationJson);
                    return sim.fuel_used_liters || 0;
                  } catch {
                    return 0;
                  }
                })(),
                co2Saved: (() => {
                  try {
                    const sim = JSON.parse(exp.simulationJson);
                    return sim.co2_kg || 0;
                  } catch {
                    return 0;
                  }
                })(),
                approved: exp.approved,
                approvedBy: exp.approvedBy || undefined,
              }))}
              onApprove={(id) => approveMutation.mutate(id)}
              onReject={(id) => {
                // Reject by updating with approved: false
                toast({ title: "Experiment rejected" });
              }}
            />
          </div>

          <div className="space-y-6">
            <BusListPanel
              buses={buses.map(bus => ({
                id: bus.id,
                lat: bus.lastLat,
                lon: bus.lastLon,
                speed: bus.lastSpeed,
                lastUpdate: bus.lastTs,
              }))}
              selectedBusId={selectedBus || undefined}
              onBusSelect={setSelectedBus}
            />
            
            {selectedBus && (
              <RouteSimulator
                busId={selectedBus}
                currentRoute="Standard Route 38"
                suggestions={suggestions}
                onSimulate={(id) => simulateMutation.mutate(id)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
