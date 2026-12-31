import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Auth.css';

export default function AdminLogin() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter admin email and password.');
      return;
    }
    const res = login({ email, password, role: 'admin' });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/admin/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-side" style={{ background: 'linear-gradient(145deg, #0F172A, #1E1B4B, #4338CA)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff' }}>
          <div className="brand-mark" style={{ background: 'rgba(255,255,255,0.18)' }}>T</div>
          <span className="brand-name" style={{ color: '#fff' }}>TESTORA</span>
        </Link>
        <div>
          <h1>Admin Control Center</h1>
          <p>
            Manage categories, topics, question banks, reported issues, student activity, and platform
            analytics from a single console.
          </p>
        </div>
        <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)' }}>
          Authorized Demo Administration Portal
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card animate-in">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 18 }}>
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <ShieldCheck size={24} color="var(--secondary)" />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Admin Login</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 22 }}>
            Sign in with administrator credentials.
          </p>

          {error && (
            <div className="alert alert-error" style={{ marginBottom: 16 }}>
              <AlertCircle size={17} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">Admin Email</label>
              <input
                id="admin-email"
                type="email"
                className="form-input"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="off"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="admin-password"
                  type={showPwd ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: 42 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label="Toggle password visibility"
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                  }}
                >
                  {showPwd ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="auth-links-row">
              <Link to="/forgot-password" className="auth-link">Forgot password?</Link>
              <Link to="/login" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Student Login</Link>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              <ShieldCheck size={17} />
              Sign In to Admin
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
