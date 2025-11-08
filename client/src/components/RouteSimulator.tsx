import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Route, Leaf, Droplet, TrendingUp } from "lucide-react";

interface RouteSuggestion {
  id: string;
  name: string;
  distanceKm: number;
  fuelSavedLiters: number;
  co2SavedKg: number;
  confidence: number;
}

interface RouteSimulatorProps {
  busId: string;
  currentRoute: string;
  suggestions: RouteSuggestion[];
  onSimulate: (suggestionId: string) => void;
}

const FUEL_RATE = 0.3;
const CO2_PER_LITER = 2.68;

export default function RouteSimulator({ busId, currentRoute, suggestions, onSimulate }: RouteSimulatorProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Route Optimization</h3>
          <Badge variant="secondary">{busId}</Badge>
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Current Route</p>
          <p className="font-semibold">{currentRoute}</p>
          <div className="mt-3 pt-3 border-t flex gap-4 text-xs text-muted-foreground">
            <div>Fuel Rate: {FUEL_RATE} L/km</div>
            <div>CO₂ Factor: {CO2_PER_LITER} kg/L</div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">Suggested Alternatives</h4>
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="p-4 border rounded-lg space-y-3 hover-elevate"
              data-testid={`route-suggestion-${suggestion.id}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <Route className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold">{suggestion.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {suggestion.distanceKm.toFixed(1)} km
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{Math.round(suggestion.confidence * 100)}%</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <Droplet className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-mono">{suggestion.fuelSavedLiters.toFixed(2)}L saved</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-mono">{suggestion.co2SavedKg.toFixed(2)} kg CO₂</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => onSimulate(suggestion.id)}
                data-testid={`simulate-${suggestion.id}`}
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Simulate Route
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
