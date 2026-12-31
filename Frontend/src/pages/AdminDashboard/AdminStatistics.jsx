import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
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
import { useApp } from '../../context/AppContext';

export default function AdminStatistics() {
  const { users, questions, categories, quizAttempts } = useApp();

  const studentCount = users.filter((u) => u.role === 'student').length;
  const avgScore = quizAttempts.length
    ? Math.round(quizAttempts.reduce((s, a) => s + (a.percentage || 0), 0) / quizAttempts.length)
    : 0;

  const catData = useMemo(
    () =>
      categories.map((c) => {
        const attempts = quizAttempts.filter((a) => a.categoryId === c.id);
        const avg = attempts.length
          ? Math.round(attempts.reduce((s, a) => s + (a.percentage || 0), 0) / attempts.length)
          : 0;
        return {
          name: c.shortName || c.name,
          attempts: attempts.length,
          avgScore: avg,
          questions: questions.filter((q) => q.categoryId === c.id).length,
          color: c.color,
        };
      }),
    [categories, quizAttempts, questions]
  );

  const diffData = useMemo(() => {
    const counts = { Easy: 0, Medium: 0, Hard: 0 };
    questions.forEach((q) => {
      if (counts[q.difficulty] !== undefined) counts[q.difficulty] += 1;
    });
    return [
      { name: 'Easy', value: counts.Easy, color: '#059669' },
      { name: 'Medium', value: counts.Medium, color: '#D97706' },
      { name: 'Hard', value: counts.Hard, color: '#DC2626' },
    ];
  }, [questions]);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quiz Statistics</h1>
          <p className="page-subtitle">Platform engagement, popular categories, and question difficulty balance.</p>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 22 }}>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total Students</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{studentCount}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total Questions</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{questions.length}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total Attempts</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{quizAttempts.length}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Average Score</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{avgScore}%</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Attempts &amp; Avg Score by Category</h3>
          </div>
          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={catData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="attempts" name="Attempts" fill="#6D28D9" radius={[5, 5, 0, 0]} />
                <Bar dataKey="avgScore" name="Avg Score %" fill="#4F46E5" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Question Bank Difficulty Mix</h3>
          </div>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={diffData} dataKey="value" nameKey="name" innerRadius={56} outerRadius={88} paddingAngle={4}>
                  {diffData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 18, fontSize: '0.84rem' }}>
            {diffData.map((d) => (
              <span key={d.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                {d.name}: <strong>{d.value}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
