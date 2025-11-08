import MapView from '../MapView';
import { useState } from 'react';

export default function MapViewExample() {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  
  const buses = [
    { id: 'BUS-001', lat: 37.7749, lon: -122.4194, speed: 25 },
    { id: 'BUS-002', lat: 37.7849, lon: -122.4094, speed: 30 },
    { id: 'BUS-003', lat: 37.7649, lon: -122.4294, speed: 20 },
  ];

  return (
    <div className="h-96">
      <MapView 
        buses={buses} 
        onBusClick={(id) => {
          console.log('Bus clicked:', id);
          setSelectedBus(id);
        }}
      />
      {selectedBus && (
        <p className="mt-2 text-sm">Selected: {selectedBus}</p>
      )}
    </div>
  );
}
