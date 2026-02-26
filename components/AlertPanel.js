import { FaBell, FaHistory } from 'react-icons/fa';

export default function AlertPanel({ currentAlert, history }) {
  return (
    <section className="glass-card p-5 space-y-4">
      <div className="flex items-center gap-2 text-lg font-semibold"><FaBell className="text-rose-300" /> Emergency Notifications</div>
      <div className="rounded-xl border border-rose-300/40 bg-rose-500/20 p-4 animate-pulseAlert">
        <p className="text-sm sm:text-base">🚑 {currentAlert}</p>
      </div>
      <div>
        <h4 className="text-sm font-medium flex items-center gap-2 text-slate-200"><FaHistory /> Notification History</h4>
        <ul className="mt-2 space-y-2 max-h-36 overflow-auto text-xs text-slate-300">
          {history.map((item) => (
            <li key={item.id} className="border-b border-white/10 pb-1">
              {item.message} <span className="text-slate-400">({new Date(item.time).toLocaleTimeString()})</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
