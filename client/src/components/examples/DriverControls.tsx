import DriverControls from '../DriverControls';
import { useState } from 'react';

export default function DriverControlsExample() {
  const [busId, setBusId] = useState('BUS-001');
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(true);
  const [status, setStatus] = useState<'connected' | 'disconnected' | 'connecting'>('connected');

  return (
    <div className="max-w-md p-4">
      <DriverControls
        busId={busId}
        isRunning={isRunning}
        speed={speed}
        loop={loop}
        connectionStatus={status}
        onBusIdChange={(id) => {
          console.log('Bus ID changed:', id);
          setBusId(id);
        }}
        onToggleRunning={() => {
          console.log('Toggle running');
          setIsRunning(!isRunning);
        }}
        onSpeedChange={(s) => {
          console.log('Speed changed:', s);
          setSpeed(s);
        }}
        onLoopChange={(l) => {
          console.log('Loop changed:', l);
          setLoop(l);
        }}
      />
    </div>
  );
}
