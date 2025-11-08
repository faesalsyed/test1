import { useState } from "react";
import MapView from "@/components/MapView";
import MetricsCard from "@/components/MetricsCard";
import BusListPanel from "@/components/BusListPanel";
import ExperimentsTable from "@/components/ExperimentsTable";
import RouteSimulator from "@/components/RouteSimulator";
import { Leaf, Bus, Clock, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function AdminPage() {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [experiments, setExperiments] = useState([
    { id: 'EXP-001', busId: 'BUS-001', createdAt: Date.now() - 86400000, fuelSaved: 3.2, co2Saved: 8.58, approved: null, approvedBy: undefined },
    { id: 'EXP-002', busId: 'BUS-003', createdAt: Date.now() - 172800000, fuelSaved: 2.8, co2Saved: 7.50, approved: true, approvedBy: 'admin' },
    { id: 'EXP-003', busId: 'BUS-002', createdAt: Date.now() - 259200000, fuelSaved: 4.1, co2Saved: 10.99, approved: null, approvedBy: undefined },
  ]);

  const buses = [
    { id: 'BUS-001', lat: 37.7749, lon: -122.4194, speed: 25, lastUpdate: Date.now() },
    { id: 'BUS-002', lat: 37.7849, lon: -122.4094, speed: 30, lastUpdate: Date.now() - 30000 },
    { id: 'BUS-003', lat: 37.7649, lon: -122.4294, speed: 20, lastUpdate: Date.now() - 60000 },
  ];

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
    .reduce((sum, e) => sum + e.co2Saved, 0);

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
                buses={buses}
                onBusClick={setSelectedBus}
              />
            </div>
            <ExperimentsTable
              experiments={experiments}
              onApprove={(id) => {
                setExperiments(exps => exps.map(e => 
                  e.id === id ? { ...e, approved: true, approvedBy: 'admin' } : e
                ));
              }}
              onReject={(id) => {
                setExperiments(exps => exps.map(e => 
                  e.id === id ? { ...e, approved: false, approvedBy: undefined as any } : e
                ));
              }}
            />
          </div>

          <div className="space-y-6">
            <BusListPanel
              buses={buses}
              selectedBusId={selectedBus || undefined}
              onBusSelect={setSelectedBus}
            />
            
            {selectedBus && (
              <RouteSimulator
                busId={selectedBus}
                currentRoute="Standard Route 38"
                suggestions={suggestions}
                onSimulate={(id) => console.log('Simulating:', id)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
