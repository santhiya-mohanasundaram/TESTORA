import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import '../Login/Auth.css';

export default function Register() {
  const { registerStudent } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    college: '',
    branch: 'Computer Science',
    year: 'Final Year',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const res = registerStudent(form);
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
          <h1>Start Your Placement Journey Today</h1>
          <p>
            Join students practicing daily across English, Programming, Aptitude, Logical Reasoning,
            Core CS, and mock company assessments.
          </p>
        </div>
        <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)' }}>
          All progress saves securely in your browser’s localStorage.
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card animate-in" style={{ maxWidth: 480 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 14 }}>
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: 6 }}>Student Registration</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 20 }}>
            Create your free demo account in seconds.
          </p>

          {error && (
            <div className="alert alert-error" style={{ marginBottom: 14 }}>
              <AlertCircle size={17} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input name="name" className="form-input" placeholder="Your full name" value={form.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input name="email" type="email" className="form-input" placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Branch</label>
                <input name="branch" className="form-input" value={form.branch} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Academic Year</label>
                <select name="year" className="form-select" value={form.year} onChange={handleChange}>
                  <option>First Year</option>
                  <option>Second Year</option>
                  <option>Third Year</option>
                  <option>Final Year</option>
                  <option>Graduate</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">College / University</label>
              <input name="college" className="form-input" placeholder="Optional" value={form.college} onChange={handleChange} />
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input name="password" type="password" className="form-input" placeholder="Min 6 chars" value={form.password} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input name="confirmPassword" type="password" className="form-input" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }}>
              <UserPlus size={17} />
              Create Account
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
