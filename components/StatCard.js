export default function StatCard({ title, value, subValue, icon: Icon, tone = 'cyan' }) {
  const toneClasses = {
    cyan: 'from-cyan-400/30 to-blue-500/20',
    violet: 'from-violet-400/30 to-purple-500/20',
    rose: 'from-rose-400/30 to-red-500/20',
    emerald: 'from-emerald-400/30 to-teal-500/20'
  };

  return (
    <div className={`glass-card p-4 bg-gradient-to-br ${toneClasses[tone] || toneClasses.cyan}`}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-300">{title}</p>
        {Icon ? <Icon className="text-xl text-slate-200" /> : null}
      </div>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
      {subValue ? <p className="text-xs text-slate-300 mt-1">{subValue}</p> : null}
    </div>
  );
}
