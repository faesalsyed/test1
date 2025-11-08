import { useState } from "react";
import MapView from "@/components/MapView";
import ETAPopup from "@/components/ETAPopup";
import BusListPanel from "@/components/BusListPanel";

export default function MapPage() {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  
  const buses = [
    { id: 'BUS-001', lat: 37.7749, lon: -122.4194, speed: 25, lastUpdate: Date.now() },
    { id: 'BUS-002', lat: 37.7849, lon: -122.4094, speed: 30, lastUpdate: Date.now() - 30000 },
    { id: 'BUS-003', lat: 37.7649, lon: -122.4294, speed: 20, lastUpdate: Date.now() - 60000 },
  ];

  const selectedBusData = buses.find(b => b.id === selectedBus);

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <div className="flex-1 relative">
        <MapView 
          buses={buses}
          onBusClick={(id) => setSelectedBus(id)}
        />
        
        {selectedBusData && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
            <ETAPopup
              busId={selectedBusData.id}
              etaMinutes={Math.floor(Math.random() * 15) + 5}
              confidence={0.85 + Math.random() * 0.1}
              model="py"
              stopName="Market St & 5th Ave"
            />
          </div>
        )}
      </div>

      <div className="w-80 p-4 border-l bg-card overflow-y-auto">
        <BusListPanel
          buses={buses}
          selectedBusId={selectedBus || undefined}
          onBusSelect={setSelectedBus}
        />
      </div>
    </div>
  );
}
