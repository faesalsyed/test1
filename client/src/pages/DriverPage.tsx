import { useState } from "react";
import DriverControls from "@/components/DriverControls";
import GPSDisplay from "@/components/GPSDisplay";
import { Card } from "@/components/ui/card";
import { Upload } from "lucide-react";

export default function DriverPage() {
  const [busId, setBusId] = useState('BUS-001');
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(true);
  const [gpsData] = useState({
    lat: 37.774929,
    lon: -122.419418,
    speed: 28.5,
    timestamp: Date.now()
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Driver Simulator</h2>
          <p className="text-muted-foreground">
            Test GPS data streaming to the server via WebSocket
          </p>
        </div>

        <div className="space-y-6">
          <DriverControls
            busId={busId}
            isRunning={isRunning}
            speed={speed}
            loop={loop}
            connectionStatus="connected"
            onBusIdChange={setBusId}
            onToggleRunning={() => setIsRunning(!isRunning)}
            onSpeedChange={setSpeed}
            onLoopChange={setLoop}
          />

          <GPSDisplay
            lat={gpsData.lat}
            lon={gpsData.lon}
            speed={gpsData.speed}
            timestamp={gpsData.timestamp}
          />

          <Card className="p-8 border-2 border-dashed hover-elevate">
            <div className="text-center">
              <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Upload Custom Route</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Drop a CSV file with route data (lat, lon, ts, speed)
              </p>
              <input
                type="file"
                accept=".csv"
                className="hidden"
                id="csv-upload"
                data-testid="input-csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-lg cursor-pointer hover-elevate active-elevate-2"
              >
                Choose File
              </label>
            </div>
          </Card>

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="text-sm font-medium mb-2">Simulation Info</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• GPS data will be streamed to <code className="font-mono text-xs">/ws/driver</code></li>
              <li>• Speed slider controls playback rate (0.5x - 5x)</li>
              <li>• Loop mode replays the route continuously</li>
              <li>• Default route data loaded from bus_routes.csv</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
