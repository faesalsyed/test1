import ExperimentsTable from '../ExperimentsTable';
import { useState } from 'react';

export default function ExperimentsTableExample() {
  const [experiments, setExperiments] = useState([
    { id: 'EXP-001', busId: 'BUS-001', createdAt: Date.now() - 86400000, fuelSaved: 3.2, co2Saved: 8.58, approved: null },
    { id: 'EXP-002', busId: 'BUS-003', createdAt: Date.now() - 172800000, fuelSaved: 2.8, co2Saved: 7.50, approved: true, approvedBy: 'admin' },
    { id: 'EXP-003', busId: 'BUS-002', createdAt: Date.now() - 259200000, fuelSaved: 4.1, co2Saved: 10.99, approved: null },
    { id: 'EXP-004', busId: 'BUS-005', createdAt: Date.now() - 345600000, fuelSaved: 1.9, co2Saved: 5.09, approved: false },
  ]);

  return (
    <div className="p-4">
      <ExperimentsTable 
        experiments={experiments}
        onApprove={(id) => {
          console.log('Approved:', id);
          setExperiments(exps => exps.map(e => e.id === id ? { ...e, approved: true } : e));
        }}
        onReject={(id) => {
          console.log('Rejected:', id);
          setExperiments(exps => exps.map(e => e.id === id ? { ...e, approved: false } : e));
        }}
      />
    </div>
  );
}
