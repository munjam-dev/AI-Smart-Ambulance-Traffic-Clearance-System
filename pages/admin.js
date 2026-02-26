import { useState } from 'react';
import Link from 'next/link';

const DEMO_CREDENTIALS = { username: 'admin', password: 'admin123' };

export default function AdminPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loggedIn, setLoggedIn] = useState(false);
  const [message, setMessage] = useState('');

  const login = (e) => {
    e.preventDefault();
    if (form.username === DEMO_CREDENTIALS.username && form.password === DEMO_CREDENTIALS.password) {
      setLoggedIn(true);
      setMessage('Login successful. You can now push manual emergency overrides.');
      return;
    }

    setMessage('Invalid credentials. Use admin / admin123');
  };

  const triggerOverride = async () => {
    await fetch('/api/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 1,
        signal: 'Emergency',
        alert: 'Manual override engaged by admin control room.'
      })
    });
    setMessage('Manual signal override triggered successfully.');
  };

  return (
    <main className="min-h-screen p-6 flex items-center justify-center">
      <section className="glass-card w-full max-w-lg p-6 space-y-4">
        <Link href="/" className="text-cyan-300 text-sm">← Back to Dashboard</Link>
        <h1 className="text-2xl font-bold">Admin Control Panel</h1>

        {!loggedIn ? (
          <form className="space-y-3" onSubmit={login}>
            <input
              className="w-full bg-white/10 border border-white/20 rounded-lg p-3"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            />
            <input
              type="password"
              className="w-full bg-white/10 border border-white/20 rounded-lg p-3"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            />
            <button className="w-full bg-violet-500/40 hover:bg-violet-500/60 transition rounded-lg p-3">Login</button>
          </form>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-emerald-200">Authenticated as City Admin.</p>
            <button onClick={triggerOverride} className="w-full bg-rose-500/40 hover:bg-rose-500/60 transition rounded-lg p-3">
              Manual Signal Override
            </button>
          </div>
        )}

        {message ? <p className="text-sm text-slate-300">{message}</p> : null}
      </section>
    </main>
  );
}
