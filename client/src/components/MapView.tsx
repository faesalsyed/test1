import { MapPin } from "lucide-react";

interface Bus {
  id: string;
  lat: number;
  lon: number;
  speed: number;
}

interface MapViewProps {
  buses: Bus[];
  onBusClick?: (busId: string) => void;
  center?: { lat: number; lon: number };
}

export default function MapView({ buses, onBusClick, center }: MapViewProps) {
  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-2">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
          <p className="text-sm text-muted-foreground">Map View Placeholder</p>
          <p className="text-xs text-muted-foreground">Google Maps will render here</p>
        </div>
      </div>
      
      {buses.map((bus) => (
        <button
          key={bus.id}
          onClick={() => onBusClick?.(bus.id)}
          className="absolute bg-primary text-primary-foreground rounded-full p-2 hover-elevate active-elevate-2 transition-all"
          style={{
            left: `${((bus.lon + 122.4) / 0.5) * 100}%`,
            top: `${((37.8 - bus.lat) / 0.5) * 100}%`,
            transform: 'translate(-50%, -50%)'
          }}
          data-testid={`bus-marker-${bus.id}`}
        >
          <MapPin className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}
