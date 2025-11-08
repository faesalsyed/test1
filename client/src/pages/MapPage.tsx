import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import MapView from "@/components/MapView";
import ETAPopup from "@/components/ETAPopup";
import BusListPanel from "@/components/BusListPanel";
import type { Bus, ETAResponse } from "@shared/schema";

export default function MapPage() {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [selectedStop] = useState("STOP-001"); // Default stop for ETA
  
  // Fetch buses from API
  const { data: buses = [] } = useQuery<Bus[]>({
    queryKey: ['/api/buses'],
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  // Fetch ETA for selected bus
  const { data: etaData } = useQuery<ETAResponse>({
    queryKey: [`/api/eta?bus_id=${selectedBus}&stop_id=${selectedStop}`],
    enabled: !!selectedBus,
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const selectedBusData = buses.find(b => b.id === selectedBus);

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <div className="flex-1 relative">
        <MapView 
          buses={buses.map(bus => ({
            id: bus.id,
            lat: bus.lastLat,
            lon: bus.lastLon,
            speed: bus.lastSpeed,
          }))}
          onBusClick={(id) => setSelectedBus(id)}
        />
        
        {selectedBusData && etaData && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
            <ETAPopup
              busId={selectedBusData.id}
              etaMinutes={etaData.eta_minutes}
              confidence={etaData.confidence}
              model={etaData.model}
              stopName="Market St & 5th Ave"
            />
          </div>
        )}
      </div>

      <div className="w-80 p-4 border-l bg-card overflow-y-auto">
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
      </div>
    </div>
  );
}
