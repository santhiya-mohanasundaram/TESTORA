import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import './Auth.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="auth-page" style={{ gridTemplateColumns: '1fr' }}>
      <div className="auth-form-panel">
        <div className="auth-card animate-in">
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 18 }}>
            <ArrowLeft size={15} /> Back to Login
          </Link>

          <h2 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: 6 }}>Reset Password</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 22 }}>
            Enter your registered email address and we will show a simulated reset confirmation.
          </p>

          {sent ? (
            <div className="alert alert-success">
              <CheckCircle2 size={18} />
              <div>
                <strong>Reset link simulated!</strong><br />
                In this frontend-only demo, no email is actually sent. If <strong>{email}</strong> is registered, you can sign in using your existing password.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="fp-email">Email Address</label>
                <input
                  id="fp-email"
                  type="email"
                  className="form-input"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {error && <span className="form-error">{error}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                <Mail size={17} />
                Send Reset Instructions
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
