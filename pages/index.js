import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { FaCloudSun, FaHeartbeat, FaMapMarkedAlt, FaShieldAlt } from 'react-icons/fa';
import AlertPanel from '../components/AlertPanel';
import AmbulanceCard from '../components/AmbulanceCard';
import SignalControlPanel from '../components/SignalControlPanel';
import StatCard from '../components/StatCard';

export default function Home() {
  const [data, setData] = useState({ ambulances: [], notificationHistory: [], timestamp: '' });
  const [signalState, setSignalState] = useState({ status: 'Normal', greenCorridor: false, systemHealth: 'Optimal', override: false });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const lastAlertRef = useRef('');

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/api/data');
      const payload = await response.json();
      setData(payload);
      const firstAmbulance = payload.ambulances?.[0];
      if (firstAmbulance) {
        setSignalState((prev) => ({
          ...prev,
          status: firstAmbulance.signal,
          greenCorridor: firstAmbulance.prediction.greenCorridor,
          systemHealth: firstAmbulance.prediction.systemHealth
        }));

        if (soundEnabled && lastAlertRef.current && lastAlertRef.current !== firstAmbulance.alert) {
          const context = new window.AudioContext();
          const osc = context.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = 880;
          osc.connect(context.destination);
          osc.start();
          setTimeout(() => {
            osc.stop();
            context.close();
          }, 200);
        }

        lastAlertRef.current = firstAmbulance.alert;
      }
    };

    fetchData();
    const timer = setInterval(fetchData, 3000);
    return () => clearInterval(timer);
  }, [soundEnabled]);

  const primaryAmbulance = data.ambulances?.[0];
  const mapSrc = useMemo(() => {
    if (!primaryAmbulance) return '';
    return `https://maps.google.com/maps?q=${primaryAmbulance.lat},${primaryAmbulance.lng}&z=14&output=embed`;
  }, [primaryAmbulance]);

  const toggleEmergency = async () => {
    if (!primaryAmbulance) return;
    await fetch('/api/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: primaryAmbulance.id,
        signal: primaryAmbulance.signal === 'Emergency' ? 'Normal' : 'Emergency',
        alert: 'Ambulance approaching — Clear lane immediately.'
      })
    });
  };

  return (
    <main className="min-h-screen p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      <header className="glass-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">AI Smart Ambulance Traffic Clearance System</h1>
          <p className="text-sm text-slate-300 mt-1">Real-time smart city emergency orchestration dashboard</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setSoundEnabled((v) => !v)} className="px-4 py-2 rounded-lg bg-cyan-500/30 hover:bg-cyan-500/50 transition">
            Sound Alerts: {soundEnabled ? 'On' : 'Off'}
          </button>
          <Link href="/admin" className="px-4 py-2 rounded-lg bg-violet-500/30 hover:bg-violet-500/50 transition">Admin Panel</Link>
        </div>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Ambulances" value={data.ambulances.length} icon={FaMapMarkedAlt} tone="cyan" />
        <StatCard title="Emergency Priority" value={primaryAmbulance?.prediction.priority || '-'} icon={FaShieldAlt} tone="rose" />
        <StatCard title="Weather Impact" value={primaryAmbulance?.prediction.weatherImpact || '-'} icon={FaCloudSun} tone="violet" />
        <StatCard title="System Health" value={signalState.systemHealth} icon={FaHeartbeat} tone="emerald" subValue={`Last sync: ${data.timestamp ? new Date(data.timestamp).toLocaleTimeString() : '-'}`} />
      </section>

      <section className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {data.ambulances.map((ambulance) => (
              <AmbulanceCard ambulance={ambulance} key={ambulance.id} />
            ))}
          </div>
          <SignalControlPanel
            signalState={signalState}
            onEmergencyToggle={toggleEmergency}
            onOverride={() => setSignalState((prev) => ({ ...prev, override: !prev.override }))}
          />
        </div>

        <div className="space-y-4">
          <AlertPanel
            currentAlert={primaryAmbulance?.alert || 'Waiting for ambulance signal...'}
            history={data.notificationHistory || []}
          />
          <section className="glass-card p-4 space-y-3">
            <h3 className="font-semibold">Live Tracking Map</h3>
            {mapSrc ? (
              <iframe
                title="Ambulance Location"
                src={mapSrc}
                loading="lazy"
                className="rounded-xl border border-white/20 w-full h-64"
              />
            ) : (
              <p className="text-sm text-slate-400">Map unavailable until ambulance data loads.</p>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
