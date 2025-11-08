import { Card } from "@/components/ui/card";
import { MapPin, Gauge, Clock } from "lucide-react";

interface GPSDisplayProps {
  lat: number;
  lon: number;
  speed: number;
  timestamp: number;
}

export default function GPSDisplay({ lat, lon, speed, timestamp }: GPSDisplayProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Live GPS Data</h3>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground">Location</p>
            <p className="text-lg font-mono" data-testid="gps-coordinates">
              {lat.toFixed(6)}, {lon.toFixed(6)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Gauge className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Speed</p>
            <p className="text-lg font-mono" data-testid="gps-speed">
              {speed.toFixed(1)} km/h
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Last Update</p>
            <p className="text-sm font-mono" data-testid="gps-timestamp">
              {new Date(timestamp).toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
