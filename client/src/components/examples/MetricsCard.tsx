import MetricsCard from '../MetricsCard';
import { Leaf, Bus, Clock } from 'lucide-react';

export default function MetricsCardExample() {
  return (
    <div className="grid grid-cols-3 gap-6 p-4">
      <MetricsCard
        title="CO₂ Saved"
        value="1,247 kg"
        icon={Leaf}
        description="This month"
        trend={{ value: 12, isPositive: true }}
      />
      <MetricsCard
        title="Active Buses"
        value={18}
        icon={Bus}
        description="Currently running"
      />
      <MetricsCard
        title="Avg ETA Accuracy"
        value="94%"
        icon={Clock}
        trend={{ value: 3, isPositive: true }}
      />
    </div>
  );
}
