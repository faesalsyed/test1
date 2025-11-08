import GPSDisplay from '../GPSDisplay';

export default function GPSDisplayExample() {
  return (
    <div className="max-w-md p-4">
      <GPSDisplay
        lat={37.774929}
        lon={-122.419418}
        speed={28.5}
        timestamp={Date.now()}
      />
    </div>
  );
}
