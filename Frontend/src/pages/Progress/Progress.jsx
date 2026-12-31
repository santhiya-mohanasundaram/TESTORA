import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Award, Clock, TrendingUp, AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeAchievements, computeStudentStats, formatDuration } from '../../services/evaluationService';

export default function Progress() {
  const { studentAttempts, categories, dailyChallenges, bookmarks } = useApp();
  const navigate = useNavigate();

  const stats = useMemo(
    () => computeStudentStats(studentAttempts, categories),
    [studentAttempts, categories]
  );

  const achievements = useMemo(
    () => computeAchievements(studentAttempts, dailyChallenges, bookmarks),
    [studentAttempts, dailyChallenges, bookmarks]
  );

  const improvementData = useMemo(() => {
    return [...studentAttempts]
      .reverse()
      .map((a, idx) => ({
        label: `#${idx + 1}`,
        name: a.title,
        score: a.percentage,
        accuracy: a.accuracy,
      }));
  }, [studentAttempts]);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Progress &amp; Learning Analytics</h1>
          <p className="page-subtitle">Deep insights into your strengths, weak areas, and improvement over time.</p>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 22 }}>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Overall Performance</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>{stats.avgScore}%</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Overall Accuracy</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>{stats.avgAccuracy}%</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <Clock size={14} /> Total Practice Time
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 6 }}>{formatDuration(stats.totalTimeSec)}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <TrendingUp size={14} /> Quizzes Completed
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>{stats.totalQuizzes}</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Category-wise Accuracy</h3>
          </div>
          {studentAttempts.length === 0 ? (
            <div className="empty-state" style={{ padding: '44px 16px' }}>
              <p>Your learning progress will appear here after completing quizzes.</p>
            </div>
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={stats.categoryStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                  <Tooltip />
                  <Bar dataKey="accuracy" fill="#6D28D9" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Improvement Over Time</h3>
          </div>
          {studentAttempts.length === 0 ? (
            <div className="empty-state" style={{ padding: '44px 16px' }}>
              <p>Your learning progress will appear here after completing quizzes.</p>
            </div>
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <LineChart data={improvementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#4F46E5" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="accuracy" stroke="#059669" strokeWidth={2} strokeDasharray="4 4" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={18} color="var(--warning)" /> Weak Topics (Below 60%)
            </h3>
          </div>
          {stats.weakTopics.length === 0 ? (
            <p className="page-subtitle">No weak topics detected right now. Great work!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {stats.weakTopics.map((t) => (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 12, background: 'var(--warning-bg)', border: '1px solid var(--warning-border)' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.fullName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Accuracy: {t.accuracy}% • Recommend extra practice</div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => navigate(`/quiz-generator?category=${t.id}`)}>
                    Practice
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={18} color="var(--success)" /> Strong Topics (75%+)
            </h3>
          </div>
          {stats.strongTopics.length === 0 ? (
            <p className="page-subtitle">Attempt more quizzes to identify your strongest categories.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {stats.strongTopics.map((t) => (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 12, background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.fullName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.questions} questions attempted</div>
                  </div>
                  <span className="badge badge-success">{t.accuracy}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} color="var(--primary)" /> Achievement Badges
          </h3>
        </div>
        <div className="grid-3">
          {achievements.map((badge) => (
            <div
              key={badge.id}
              style={{
                padding: 16,
                borderRadius: 14,
                border: `1px solid ${badge.unlocked ? 'rgba(109,40,217,0.35)' : 'var(--border)'}`,
                background: badge.unlocked ? 'var(--primary-soft)' : 'var(--bg)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                opacity: badge.unlocked ? 1 : 0.65,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: badge.unlocked ? 'var(--primary)' : 'var(--surface-muted)',
                  color: badge.unlocked ? '#fff' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {badge.unlocked ? <Award size={20} /> : <Lock size={18} />}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{badge.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{badge.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
