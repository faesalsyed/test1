import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp } from "lucide-react";

interface ETAPopupProps {
  busId: string;
  etaMinutes: number;
  confidence: number;
  model: "py" | "fallback";
  stopName?: string;
}

export default function ETAPopup({ busId, etaMinutes, confidence, model, stopName }: ETAPopupProps) {
  return (
    <Card className="p-6 max-w-sm" data-testid={`eta-popup-${busId}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">{busId}</h3>
          <Badge variant={model === "py" ? "default" : "secondary"}>
            {model === "py" ? "AI Model" : "Fallback"}
          </Badge>
        </div>
        
        {stopName && (
          <p className="text-sm text-muted-foreground">To: {stopName}</p>
        )}
        
        <div className="flex items-center gap-3">
          <Clock className="h-8 w-8 text-primary" />
          <div>
            <p className="text-3xl font-bold">{etaMinutes}</p>
            <p className="text-sm text-muted-foreground">minutes</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 pt-2 border-t">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Confidence: {Math.round(confidence * 100)}%
          </span>
        </div>
      </div>
    </Card>
  );
}
