import React, { useState } from 'react';
import { CheckCircle2, Moon, Save, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminSettings() {
  const { quizSettings, setQuizSettings, theme, toggleTheme } = useApp();
  const [form, setForm] = useState({ ...quizSettings });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setQuizSettings({
      defaultCount: Number(form.defaultCount) || 10,
      timerEnabled: !!form.timerEnabled,
      secondsPerQuestion: Math.max(15, Number(form.secondsPerQuestion) || 60),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Platform Settings</h1>
          <p className="page-subtitle">Configure default quiz behavior and appearance for Testora.</p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 14 }}>Default Quiz Settings</h3>
          {saved && (
            <div className="alert alert-success" style={{ marginBottom: 14 }}>
              <CheckCircle2 size={17} /> Settings saved to localStorage!
            </div>
          )}
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Default Question Count</label>
              <select className="form-select" value={form.defaultCount} onChange={(e) => setForm({ ...form, defaultCount: Number(e.target.value) })}>
                {[5, 10, 20, 30, 50].map((n) => (
                  <option key={n} value={n}>{n} questions</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Seconds per Question</label>
              <input
                type="number"
                min={15}
                max={300}
                className="form-input"
                value={form.secondsPerQuestion}
                onChange={(e) => setForm({ ...form, secondsPerQuestion: Number(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={!!form.timerEnabled}
                  onChange={(e) => setForm({ ...form, timerEnabled: e.target.checked })}
                  style={{ width: 17, height: 17, accentColor: 'var(--primary)' }}
                />
                <span style={{ fontWeight: 500 }}>Enable timer by default in Custom Quiz Generator</span>
              </label>
            </div>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Save Settings
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 14 }}>Appearance</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Theme Mode</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Active: {theme}</div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              Toggle Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
