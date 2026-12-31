import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, LogIn } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Auth.css';

export default function StudentLogin() {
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
      setError('Please enter both your email address and password.');
      return;
    }
    const res = login({ email, password, role: 'student' });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff' }}>
          <div className="brand-mark" style={{ background: 'rgba(255,255,255,0.2)' }}>T</div>
          <span className="brand-name" style={{ color: '#fff' }}>TESTORA</span>
        </Link>
        <div>
          <h1>Practice Smarter.<br />Perform Better.</h1>
          <p>
            Pick up your daily quiz streak, analyze weak topics with visual charts, and take realistic
            60-minute placement mock tests.
          </p>
        </div>
        <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)' }}>
          © {new Date().getFullYear()} TESTORA Educational Platform
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card animate-in">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 18 }}>
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 6 }}>Student Login</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 22 }}>
            Sign in to continue your placement preparation.
          </p>

          {error && (
            <div className="alert alert-error" style={{ marginBottom: 16 }}>
              <AlertCircle size={17} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="student-email">Email Address</label>
              <input
                id="student-email"
                type="email"
                className="form-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="off"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="student-password">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="student-password"
                  type={showPwd ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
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
              <Link to="/admin/login" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Admin Login</Link>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              <LogIn size={17} />
              Sign In
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            New to Testora?{' '}
            <Link to="/register" className="auth-link">Create Student Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
