import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Play, Pause, RotateCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DriverControlsProps {
  busId: string;
  isRunning: boolean;
  speed: number;
  loop: boolean;
  onBusIdChange: (busId: string) => void;
  onToggleRunning: () => void;
  onSpeedChange: (speed: number) => void;
  onLoopChange: (loop: boolean) => void;
  connectionStatus: 'connected' | 'disconnected' | 'connecting';
}

export default function DriverControls({
  busId,
  isRunning,
  speed,
  loop,
  onBusIdChange,
  onToggleRunning,
  onSpeedChange,
  onLoopChange,
  connectionStatus
}: DriverControlsProps) {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Driver Simulator</h3>
          <Badge 
            variant={connectionStatus === 'connected' ? 'default' : 'secondary'}
            data-testid="connection-status"
          >
            {connectionStatus}
          </Badge>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bus-select">Bus ID</Label>
          <Select value={busId} onValueChange={onBusIdChange}>
            <SelectTrigger id="bus-select" data-testid="select-bus-id">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="BUS-001">BUS-001</SelectItem>
              <SelectItem value="BUS-002">BUS-002</SelectItem>
              <SelectItem value="BUS-003">BUS-003</SelectItem>
              <SelectItem value="BUS-004">BUS-004</SelectItem>
              <SelectItem value="BUS-005">BUS-005</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="speed-slider">
            Playback Speed: <span className="font-mono">{speed}x</span>
          </Label>
          <Slider
            id="speed-slider"
            min={0.5}
            max={5}
            step={0.5}
            value={[speed]}
            onValueChange={(values) => onSpeedChange(values[0])}
            data-testid="slider-speed"
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="loop-switch">Loop Playback</Label>
          <Switch
            id="loop-switch"
            checked={loop}
            onCheckedChange={onLoopChange}
            data-testid="switch-loop"
          />
        </div>

        <div className="flex gap-2">
          <Button
            className="flex-1"
            variant={isRunning ? "secondary" : "default"}
            onClick={onToggleRunning}
            data-testid={isRunning ? "button-pause" : "button-start"}
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
          <Button variant="outline" data-testid="button-reset">
            <RotateCw className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
