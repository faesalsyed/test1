import BusListPanel from '../BusListPanel';
import { useState } from 'react';

export default function BusListPanelExample() {
  const [selected, setSelected] = useState<string | null>(null);
  
  const buses = [
    { id: 'BUS-001', lat: 37.7749, lon: -122.4194, speed: 25, lastUpdate: Date.now() },
    { id: 'BUS-002', lat: 37.7849, lon: -122.4094, speed: 30, lastUpdate: Date.now() - 30000 },
    { id: 'BUS-003', lat: 37.7649, lon: -122.4294, speed: 20, lastUpdate: Date.now() - 60000 },
    { id: 'BUS-004', lat: 37.7549, lon: -122.4394, speed: 28, lastUpdate: Date.now() },
    { id: 'BUS-005', lat: 37.7449, lon: -122.4494, speed: 15, lastUpdate: Date.now() - 120000 },
  ];

  return (
    <div className="max-w-sm p-4">
      <BusListPanel 
        buses={buses} 
        onBusSelect={(id) => {
          console.log('Selected bus:', id);
          setSelected(id);
        }}
        selectedBusId={selected || undefined}
      />
    </div>
  );
}
