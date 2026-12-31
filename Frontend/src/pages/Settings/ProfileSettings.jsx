import React, { useState } from 'react';
import { CheckCircle2, Moon, Save, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ProfileSettings() {
  const { currentUser, updateProfile, theme, toggleTheme } = useApp();
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    college: currentUser?.college || '',
    branch: currentUser?.branch || '',
    year: currentUser?.year || 'Final Year',
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    updateProfile({
      name: form.name.trim(),
      college: form.college.trim(),
      branch: form.branch.trim(),
      year: form.year,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile Settings</h1>
          <p className="page-subtitle">Manage your account information and appearance preferences.</p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Student Profile</h3>
          {saved && (
            <div className="alert alert-success" style={{ marginBottom: 14 }}>
              <CheckCircle2 size={17} /> Profile updated successfully!
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" value={currentUser?.email || ''} disabled />
            </div>
            <div className="form-group">
              <label className="form-label">College / University</label>
              <input className="form-input" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Branch</label>
                <input className="form-input" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <select className="form-select" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}>
                  <option>First Year</option>
                  <option>Second Year</option>
                  <option>Third Year</option>
                  <option>Final Year</option>
                  <option>Graduate</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Save Changes
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 14 }}>Appearance</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Theme Mode</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Currently using {theme === 'light' ? 'Light' : 'Dark'} mode
              </div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              Switch to {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
