import { FaPowerOff, FaTrafficLight } from 'react-icons/fa';

export default function SignalControlPanel({ signalState, onEmergencyToggle, onOverride }) {
  return (
    <section className="glass-card p-5 space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2"><FaTrafficLight /> Signal Control Simulation</h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <p>Signal Status: <span className="font-semibold">{signalState.status}</span></p>
        <p>Green Corridor: <span className="font-semibold">{signalState.greenCorridor ? 'Active' : 'Inactive'}</span></p>
        <p>System Health: <span className="font-semibold">{signalState.systemHealth}</span></p>
        <p>Manual Override: <span className="font-semibold">{signalState.override ? 'Enabled' : 'Disabled'}</span></p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button onClick={onEmergencyToggle} className="px-4 py-2 rounded-lg bg-emerald-500/30 hover:bg-emerald-500/50 transition">Remote Emergency Button</button>
        <button onClick={onOverride} className="px-4 py-2 rounded-lg bg-amber-500/30 hover:bg-amber-500/50 transition flex items-center gap-2"><FaPowerOff /> Manual Signal Override</button>
      </div>
    </section>
  );
}
