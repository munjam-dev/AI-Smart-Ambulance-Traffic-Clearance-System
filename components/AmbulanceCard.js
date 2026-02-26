import { FaAmbulance, FaMapMarkerAlt, FaRoute, FaTrafficLight } from 'react-icons/fa';

const badgeClass = {
  High: 'bg-rose-500/30 text-rose-200',
  Medium: 'bg-amber-500/30 text-amber-200',
  Low: 'bg-emerald-500/30 text-emerald-200',
  Emergency: 'bg-rose-500/30 text-rose-200',
  Normal: 'bg-sky-500/30 text-sky-200'
};

export default function AmbulanceCard({ ambulance }) {
  const { prediction } = ambulance;

  return (
    <article className="glass-card p-5 space-y-4 animate-float">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-lg flex items-center gap-2"><FaAmbulance /> {ambulance.name}</h3>
        <span className={`status-pill ${badgeClass[ambulance.signal] || 'bg-slate-500/20 text-slate-100'}`}>
          {ambulance.signal}
        </span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-cyan-300" /> {ambulance.lat.toFixed(4)}, {ambulance.lng.toFixed(4)}</p>
        <p className="flex items-center gap-2"><FaRoute className="text-violet-300" /> Speed: {ambulance.speed} km/h</p>
        <p className="flex items-center gap-2"><FaTrafficLight className="text-emerald-300" /> Traffic: {prediction.trafficLevel}</p>
        <p>ETA: <span className="font-semibold">{prediction.etaMin} min</span></p>
        <p>Risk: <span className="font-semibold">{prediction.riskLevel}</span></p>
        <p>Priority: <span className="font-semibold">{prediction.priority}</span></p>
      </div>
      <p className="text-xs text-slate-300">Weather Impact: {prediction.weatherImpact} • Heavy Vehicle: {ambulance.heavyVehicleDetected ? 'Detected' : 'Clear'}</p>
      <p className="text-xs text-cyan-100">{prediction.publicMessage}</p>
    </article>
  );
}
