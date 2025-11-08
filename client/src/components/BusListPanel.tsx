import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, Clock } from "lucide-react";

interface Bus {
  id: string;
  lat: number;
  lon: number;
  speed: number;
  lastUpdate?: number;
}

interface BusListPanelProps {
  buses: Bus[];
  onBusSelect?: (busId: string) => void;
  selectedBusId?: string;
}

export default function BusListPanel({ buses, onBusSelect, selectedBusId }: BusListPanelProps) {
  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-4">Active Buses ({buses.length})</h3>
      <ScrollArea className="h-96">
        <div className="space-y-2">
          {buses.map((bus) => (
            <button
              key={bus.id}
              onClick={() => onBusSelect?.(bus.id)}
              className={`w-full p-4 rounded-lg border text-left hover-elevate active-elevate-2 transition-all ${
                selectedBusId === bus.id ? 'bg-accent border-primary' : 'bg-card'
              }`}
              data-testid={`bus-list-item-${bus.id}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{bus.id}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
                    <span className="text-xs font-mono text-muted-foreground truncate">
                      {bus.lat.toFixed(4)}, {bus.lon.toFixed(4)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="h-3 w-3 text-muted-foreground shrink-0" />
                    <span className="text-xs text-muted-foreground">
                      {bus.lastUpdate ? new Date(bus.lastUpdate).toLocaleTimeString() : 'Just now'}
                    </span>
                  </div>
                </div>
                <Badge variant="secondary" className="shrink-0">
                  {bus.speed} km/h
                </Badge>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
}
