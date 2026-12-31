import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Award,
  CheckCircle2,
  Flame,
  ArrowRight,
  Target,
  TrendingUp,
  BookOpen,
  Play,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeStudentStats, formatDuration } from '../../services/evaluationService';
import { getQuestionOfTheDay, getTodayKey } from '../../services/quizService';
import CategoryIcon from '../../components/CategoryIcon';

export default function StudentDashboard() {
  const { currentUser, studentAttempts, categories, questions, dailyChallenges } = useApp();
  const navigate = useNavigate();
  const [qotdReveal, setQotdReveal] = useState(false);

  const stats = useMemo(
    () => computeStudentStats(studentAttempts, categories),
    [studentAttempts, categories]
  );

  const qotd = useMemo(() => getQuestionOfTheDay(questions), [questions]);
  const todayCompleted = dailyChallenges?.history?.some((h) => h.date === getTodayKey());

  const weeklyData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const label = d.toLocaleDateString(undefined, { weekday: 'short' });
      const dayAttempts = studentAttempts.filter((a) => (a.date || '').slice(0, 10) === key);
      const avg = dayAttempts.length
        ? Math.round(dayAttempts.reduce((s, a) => s + (a.percentage || 0), 0) / dayAttempts.length)
        : 0;
      days.push({ day: label, score: avg, attempts: dayAttempts.length });
    }
    return days;
  }, [studentAttempts]);

  const accuracyPie = useMemo(() => {
    const totalCorrect = studentAttempts.reduce((s, a) => s + (a.correct || 0), 0);
    const totalIncorrect = studentAttempts.reduce((s, a) => s + (a.incorrect || 0), 0);
    const totalUnanswered = studentAttempts.reduce((s, a) => s + (a.unanswered || 0), 0);
    if (totalCorrect + totalIncorrect + totalUnanswered === 0) {
      return [{ name: 'No Data', value: 1, color: '#CBD5E1' }];
    }
    return [
      { name: 'Correct', value: totalCorrect, color: '#059669' },
      { name: 'Incorrect', value: totalIncorrect, color: '#DC2626' },
      { name: 'Unanswered', value: totalUnanswered, color: '#94A3B8' },
    ];
  }, [studentAttempts]);

  const firstName = currentUser?.name?.split(' ')[0] || 'Student';

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {firstName}</h1>
          <p className="page-subtitle">
            Practice Smarter. Perform Better. Here is your latest learning snapshot.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/quiz-generator" className="btn btn-primary">
            <Play size={16} />
            Custom Quiz
          </Link>
          <Link to="/mock-placement" className="btn btn-outline">
            Mock Exam
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-5" style={{ marginBottom: 22 }}>
        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Quizzes Attempted</span>
            <BookOpen size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats.totalQuizzes}</div>
        </div>
        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Average Score</span>
            <TrendingUp size={18} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats.avgScore}%</div>
        </div>
        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Accuracy</span>
            <Target size={18} color="var(--success)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats.avgAccuracy}%</div>
        </div>
        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completed</span>
            <CheckCircle2 size={18} color="#0891B2" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stats.totalQuizzes}</div>
        </div>
        <div className="card card-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Learning Streak</span>
            <Flame size={18} color="var(--warning)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {dailyChallenges?.streak || 0} <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>days</span>
          </div>
        </div>
      </div>

      {/* Daily Challenge & Question of the Day */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, #5B21B6, #4F46E5)',
            color: '#FFFFFF',
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              <Flame size={13} /> Daily Quiz Challenge
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              {dailyChallenges?.totalPoints || 0} pts
            </span>
          </div>
          <h3 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: 8 }}>
            {todayCompleted ? 'Today’s Challenge Completed!' : '5-Question Daily Sprint'}
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.86)', fontSize: '0.9rem', marginBottom: 18 }}>
            {todayCompleted
              ? 'Great consistency! Check your history or review your streak progress.'
              : 'Earn up to 50 points and keep your active learning streak alive.'}
          </p>
          <Link
            to="/daily-challenge"
            className="btn"
            style={{ background: '#FFFFFF', color: '#5B21B6' }}
          >
            {todayCompleted ? 'View Challenge History' : 'Start Daily Challenge'}
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="card">
          <div className="card-header" style={{ marginBottom: 10 }}>
            <span className="badge badge-primary">
              <Sparkles size={13} /> Question of the Day
            </span>
            {qotd && <span className="badge badge-neutral">{qotd.difficulty}</span>}
          </div>
          {qotd ? (
            <>
              <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 10 }}>
                {qotd.question}
              </p>
              {qotd.code && <pre className="code-block">{qotd.code}</pre>}
              {qotdReveal ? (
                <div className="alert alert-success" style={{ marginTop: 10 }}>
                  <div>
                    <strong>Answer:</strong> {qotd.options[qotd.correctIndex]}
                    <div style={{ marginTop: 4, fontSize: '0.83rem' }}>{qotd.explanation}</div>
                  </div>
                </div>
              ) : (
                <button className="btn btn-secondary btn-sm" onClick={() => setQotdReveal(true)}>
                  Reveal Answer &amp; Explanation
                </button>
              )}
            </>
          ) : (
            <p className="page-subtitle">No question available today.</p>
          )}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid-3" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Weekly Performance</h3>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6D28D9" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6D28D9" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#6D28D9" strokeWidth={2.5} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Topic-wise Performance</h3>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={stats.categoryStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="accuracy" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quiz Accuracy Chart</h3>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={accuracyPie} dataKey="value" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={3}>
                  {accuracyPie.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, fontSize: '0.8rem' }}>
            {accuracyPie.map((e) => (
              <span key={e.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: e.color }} />
                {e.name} ({e.value})
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Learning & Recommended Topics */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Continue Learning</h3>
            <Link to="/categories" className="auth-link" style={{ fontSize: '0.84rem' }}>View All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {categories.slice(0, 3).map((cat) => {
              const cStat = stats.categoryStats.find((c) => c.id === cat.id);
              const pct = cStat?.accuracy || 0;
              return (
                <div
                  key={cat.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: 12,
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: cat.bgColor || 'var(--primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <CategoryIcon name={cat.icon} size={20} color={cat.color} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{cat.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => navigate(`/categories/${cat.id}`)}
                  >
                    Practice
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recommended Topics</h3>
            <Award size={18} color="var(--primary)" />
          </div>
          {stats.recommendations.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {stats.recommendations.map((rec) => (
                <div
                  key={rec.title}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: rec.priority === 'high' ? 'var(--warning-bg)' : 'var(--primary-soft)',
                    border: `1px solid ${rec.priority === 'high' ? 'var(--warning-border)' : 'rgba(109,40,217,0.2)'}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: '0.94rem' }}>{rec.title}</strong>
                    <span className={`badge ${rec.priority === 'high' ? 'badge-warning' : 'badge-primary'}`}>
                      {rec.priority === 'high' ? 'Focus Area' : 'Suggested'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '6px 0 10px' }}>
                    {rec.reason}
                  </p>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/quiz-generator?category=${rec.categoryId}`)}
                  >
                    Start Focused Quiz
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="page-subtitle">You are performing strongly across every attempted category. Try a full Mock Placement Exam next!</p>
          )}
        </div>
      </div>

      {/* Recent Quiz Activity */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Quiz Activity</h3>
          <Link to="/history" className="auth-link" style={{ fontSize: '0.84rem' }}>View History</Link>
        </div>
        {studentAttempts.length === 0 ? (
          <div className="empty-state">
            <p>No quizzes attempted yet. Start your first quiz!</p>
            <Link to="/quiz-generator" className="btn btn-primary btn-sm">Start Your First Quiz</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Quiz Title</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Accuracy</th>
                  <th>Time Taken</th>
                </tr>
              </thead>
              <tbody>
                {studentAttempts.slice(0, 5).map((a) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.title}</td>
                    <td style={{ color: 'var(--text-muted)' }}>
                      {new Date(a.date).toLocaleDateString()}
                    </td>
                    <td>
                      {a.correct}/{a.totalQuestions} ({a.percentage}%)
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          a.accuracy >= 75 ? 'badge-success' : a.accuracy >= 50 ? 'badge-warning' : 'badge-danger'
                        }`}
                      >
                        {a.accuracy}%
                      </span>
                    </td>
                    <td>{formatDuration(a.timeTakenSec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
