import ETAPopup from '../ETAPopup';

export default function ETAPopupExample() {
  return (
    <div className="p-4">
      <ETAPopup 
        busId="BUS-001" 
        etaMinutes={8} 
        confidence={0.87} 
        model="py"
        stopName="Market St & 5th Ave"
      />
    </div>
  );
}
