import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  LineChart,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Moon,
  Building2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { companies } from '../../data/companies';
import CategoryIcon from '../../components/CategoryIcon';
import './Home.css';

const features = [
  {
    icon: SlidersHorizontal,
    title: 'Custom Quiz Generator',
    desc: 'Pick category, topic, difficulty, question type, question count (5–50), and optional timer.',
  },
  {
    icon: ClipboardCheck,
    title: 'Mock Placement Exam',
    desc: '60-minute, 60-question realistic test with section tabs, question palette, and auto-submit.',
  },
  {
    icon: LineChart,
    title: 'Smart Analytics',
    desc: 'Track accuracy, weekly progress, weak topics, and personalized practice recommendations.',
  },
  {
    icon: Flame,
    title: 'Daily Quiz Challenge',
    desc: 'Build a daily practice habit with rotating challenges, points, streaks, and badges.',
  },
];

export default function Home() {
  const { categories, topics, questions, theme, toggleTheme } = useApp();

  return (
    <div className="home-page">
      <header className="home-nav">
        <div className="home-nav-inner">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-mark">T</div>
            <div>
              <div className="brand-name">TESTORA</div>
              <div className="brand-sub">Smart Placement Prep</div>
            </div>
          </Link>

          <div className="home-nav-links">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <Link to="/admin/login" className="btn btn-ghost btn-sm hide-sm">
              <ShieldCheck size={15} />
              Admin
            </Link>
            <Link to="/login" className="btn btn-outline btn-sm">
              Student Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-inner animate-in">
          <div>
            <span className="badge badge-primary">
              <Sparkles size={13} />
              Practice Smarter. Perform Better.
            </span>
            <h1 className="hero-title">
              Your Complete <span className="hero-gradient">Smart Quiz &amp; Placement</span> Preparation Platform
            </h1>
            <p className="hero-desc">
              Master English grammar, programming, quantitative aptitude, logical reasoning, core CS,
              and company-specific placement exams—all in one modern, distraction-free workspace.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Start Practicing Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Student Login
              </Link>
              <Link to="/admin/login" className="btn btn-secondary btn-lg">
                Admin Login
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-val">{categories.length}</div>
                <div className="hero-stat-label">Core Categories</div>
              </div>
              <div>
                <div className="hero-stat-val">{topics.length}+</div>
                <div className="hero-stat-label">Curated Topics</div>
              </div>
              <div>
                <div className="hero-stat-val">{questions.length}+</div>
                <div className="hero-stat-label">Practice Questions</div>
              </div>
              <div>
                <div className="hero-stat-val">6</div>
                <div className="hero-stat-label">Company Tracks</div>
              </div>
            </div>
          </div>

          <div className="hero-preview-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span className="badge badge-info">Sample Quiz Preview</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>00:42 left</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 18 }}>
              <div className="progress-fill" style={{ width: '65%' }} />
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>
              What is the time complexity of binary search on a sorted array of n elements?
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'].map((opt, i) => (
                <div
                  key={opt}
                  style={{
                    padding: '11px 14px',
                    borderRadius: 12,
                    border: i === 1 ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                    background: i === 1 ? 'var(--primary-soft)' : 'var(--bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.92rem',
                    fontWeight: i === 1 ? 600 : 400,
                  }}
                >
                  <span>
                    <strong style={{ marginRight: 8 }}>{String.fromCharCode(65 + i)}.</strong>
                    {opt}
                  </span>
                  {i === 1 && <CheckCircle2 size={17} color="var(--primary)" />}
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 16,
                padding: 12,
                borderRadius: 10,
                background: 'var(--success-bg)',
                border: '1px solid var(--success-border)',
                fontSize: '0.82rem',
                color: 'var(--success)',
              }}
            >
              <strong>Explanation:</strong> Binary search halves the search space on each step, giving O(log n).
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <h2>Everything You Need to Crack Placements</h2>
          <p>Designed for serious daily practice with instant evaluation and structured progress tracking.</p>
        </div>
        <div className="grid-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card card-hover">
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 14,
                }}
              >
                <Icon size={21} />
              </div>
              <h3 style={{ fontSize: '1.02rem', marginBottom: 6 }}>{title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 12 }}>
        <div className="section-heading">
          <h2>6 Comprehensive Quiz Categories</h2>
          <p>From grammar and aptitude to coding interviews and core computer science fundamentals.</p>
        </div>
        <div className="grid-3">
          {categories.map((cat) => {
            const topicCount = topics.filter((t) => t.categoryId === cat.id).length;
            return (
              <div key={cat.id} className="card card-hover">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: cat.bgColor || 'var(--primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CategoryIcon name={cat.icon} size={22} color={cat.color} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem' }}>{cat.name}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {topicCount} topics
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
                  {cat.description}
                </p>
                <Link to="/login" className="btn btn-secondary btn-sm">
                  Start Practice
                  <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 12 }}>
        <div className="section-heading">
          <h2>Company-Wise Placement Tracks</h2>
          <p>Original practice sets modeled on publicly known hiring patterns.</p>
        </div>
        <div className="grid-3">
          {companies.map((c) => (
            <div key={c.id} className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  background: c.bgColor,
                  color: c.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Building2 size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1rem' }}>{c.name}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.badge} • {c.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <strong style={{ color: 'var(--text)' }}>TESTORA</strong> — Practice Smarter. Perform Better.
        <div style={{ marginTop: 6 }}>Frontend-only educational quiz &amp; placement platform powered by React &amp; LocalStorage.</div>
      </footer>
    </div>
  );
}
