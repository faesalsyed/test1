import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

interface Experiment {
  id: string;
  busId: string;
  createdAt: number;
  fuelSaved: number;
  co2Saved: number;
  approved: boolean | null;
  approvedBy?: string;
}

interface ExperimentsTableProps {
  experiments: Experiment[];
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
}

export default function ExperimentsTable({ experiments, onApprove, onReject }: ExperimentsTableProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Route Optimization Experiments</h3>
      <div className="overflow-x-auto">
        <table className="w-full" data-testid="experiments-table">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">ID</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Bus</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Fuel Saved</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">CO₂ Saved</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {experiments.map((exp, index) => (
              <tr 
                key={exp.id} 
                className={`border-b ${index % 2 === 0 ? 'bg-muted/30' : ''}`}
                data-testid={`experiment-row-${exp.id}`}
              >
                <td className="py-3 px-4 text-sm font-mono">{exp.id}</td>
                <td className="py-3 px-4 text-sm font-semibold">{exp.busId}</td>
                <td className="py-3 px-4 text-sm text-muted-foreground">
                  {new Date(exp.createdAt).toLocaleDateString()}
                </td>
                <td className="py-3 px-4 text-sm text-right font-mono">{exp.fuelSaved.toFixed(2)}L</td>
                <td className="py-3 px-4 text-sm text-right font-mono">{exp.co2Saved.toFixed(2)} kg</td>
                <td className="py-3 px-4 text-center">
                  {exp.approved === null ? (
                    <Badge variant="secondary">Pending</Badge>
                  ) : exp.approved ? (
                    <Badge variant="default">Approved</Badge>
                  ) : (
                    <Badge variant="destructive">Rejected</Badge>
                  )}
                </td>
                <td className="py-3 px-4">
                  {exp.approved === null && (
                    <div className="flex gap-2 justify-end">
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => onApprove?.(exp.id)}
                        data-testid={`approve-${exp.id}`}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => onReject?.(exp.id)}
                        data-testid={`reject-${exp.id}`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
