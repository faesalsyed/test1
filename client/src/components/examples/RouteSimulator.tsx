import RouteSimulator from '../RouteSimulator';

export default function RouteSimulatorExample() {
  const suggestions = [
    {
      id: 'ALT-001',
      name: 'Via Market St (Express)',
      distanceKm: 12.3,
      fuelSavedLiters: 2.4,
      co2SavedKg: 6.43,
      confidence: 0.89
    },
    {
      id: 'ALT-002',
      name: 'Avoid Downtown Core',
      distanceKm: 13.1,
      fuelSavedLiters: 1.8,
      co2SavedKg: 4.82,
      confidence: 0.76
    },
    {
      id: 'ALT-003',
      name: 'Waterfront Route',
      distanceKm: 11.9,
      fuelSavedLiters: 3.1,
      co2SavedKg: 8.31,
      confidence: 0.92
    }
  ];

  return (
    <div className="max-w-md p-4">
      <RouteSimulator
        busId="BUS-001"
        currentRoute="Standard Route 38"
        suggestions={suggestions}
        onSimulate={(id) => console.log('Simulating route:', id)}
      />
    </div>
  );
}
