import { useState, useEffect, useCallback } from "react";
import DriverControls from "@/components/DriverControls";
import GPSDisplay from "@/components/GPSDisplay";
import { Card } from "@/components/ui/card";
import { Upload } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useToast } from "@/hooks/use-toast";

// Sample GPS route data (parsed from CSV)
const sampleRoute = [
  { lat: 37.7749, lon: -122.4194, speed: 25 },
  { lat: 37.7759, lon: -122.4184, speed: 28 },
  { lat: 37.7769, lon: -122.4174, speed: 30 },
  { lat: 37.7779, lon: -122.4164, speed: 27 },
  { lat: 37.7789, lon: -122.4154, speed: 26 },
  { lat: 37.7799, lon: -122.4144, speed: 29 },
  { lat: 37.7809, lon: -122.4134, speed: 31 },
  { lat: 37.7819, lon: -122.4124, speed: 28 },
];

export default function DriverPage() {
  const [busId, setBusId] = useState('BUS-001');
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gpsData, setGpsData] = useState(sampleRoute[0]);
  const { toast } = useToast();

  const handleMessage = useCallback((data: any) => {
    if (data.status === 'ok') {
      console.log('GPS update acknowledged:', data);
    } else if (data.error) {
      console.error('WebSocket error:', data.error);
      toast({
        variant: "destructive",
        title: "WebSocket Error",
        description: data.error,
      });
    }
  }, [toast]);

  const { isConnected, sendMessage } = useWebSocket({
    url: '/ws/driver',
    onMessage: handleMessage,
    enabled: true,
  });

  // GPS simulation loop
  useEffect(() => {
    if (!isRunning || !isConnected) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= sampleRoute.length) {
          if (loop) {
            return 0;
          } else {
            setIsRunning(false);
            return prev;
          }
        }
        return next;
      });
    }, 1000 / speed); // Adjust interval based on speed

    return () => clearInterval(interval);
  }, [isRunning, speed, loop, isConnected]);

  // Send GPS update when index changes
  useEffect(() => {
    if (!isRunning || !isConnected) return;

    const point = sampleRoute[currentIndex];
    const gpsEvent = {
      bus_id: busId,
      lat: point.lat,
      lon: point.lon,
      speed: point.speed,
      ts: Date.now(),
    };

    setGpsData(gpsEvent);
    sendMessage(gpsEvent);
  }, [currentIndex, isRunning, busId, isConnected, sendMessage]);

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
            connectionStatus={isConnected ? 'connected' : 'disconnected'}
            onBusIdChange={setBusId}
            onToggleRunning={() => setIsRunning(!isRunning)}
            onSpeedChange={setSpeed}
            onLoopChange={setLoop}
          />

          <GPSDisplay
            lat={gpsData.lat}
            lon={gpsData.lon}
            speed={gpsData.speed}
            timestamp={Date.now()}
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
              <li>• GPS data streaming to <code className="font-mono text-xs">/ws/driver</code></li>
              <li>• Speed slider controls playback rate (0.5x - 5x)</li>
              <li>• Loop mode replays the route continuously</li>
              <li>• Route: {sampleRoute.length} waypoints from bus_routes.csv</li>
              <li>• Progress: {currentIndex + 1} / {sampleRoute.length}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
