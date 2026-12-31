import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Users, Database, ClipboardList, TrendingUp, Flag, FilePlus2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminDashboard() {
  const { users, questions, categories, quizAttempts, reportedQuestions } = useApp();

  const studentCount = users.filter((u) => u.role === 'student').length;
  const pendingReports = reportedQuestions.filter((r) => r.status === 'pending').length;
  const avgScore =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((s, a) => s + (a.percentage || 0), 0) / quizAttempts.length)
      : 0;

  const catDistribution = useMemo(
    () =>
      categories.map((c) => ({
        name: c.shortName || c.name,
        questions: questions.filter((q) => q.categoryId === c.id).length,
        attempts: quizAttempts.filter((a) => a.categoryId === c.id).length,
      })),
    [categories, questions, quizAttempts]
  );

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Platform overview across students, question banks, and quiz attempts.</p>
        </div>
        <Link to="/admin/manage-questions" className="btn btn-primary">
          <FilePlus2 size={16} /> Add Question
        </Link>
      </div>

      <div className="grid-4" style={{ marginBottom: 22 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total Students</span>
            <Users size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{studentCount}</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total Questions</span>
            <Database size={18} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{questions.length}</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Quizzes Attempted</span>
            <ClipboardList size={18} color="#0891B2" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{quizAttempts.length}</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Avg Student Score</span>
            <TrendingUp size={18} color="var(--success)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{avgScore}%</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Questions per Category</h3>
          </div>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={catDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="questions" fill="#6D28D9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Admin Actions</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/admin/categories" className="btn btn-outline" style={{ justifyContent: 'space-between' }}>
              Manage Categories ({categories.length})
              <span className="badge badge-neutral">CRUD</span>
            </Link>
            <Link to="/admin/question-bank" className="btn btn-outline" style={{ justifyContent: 'space-between' }}>
              Review Question Bank ({questions.length})
              <span className="badge badge-primary">View</span>
            </Link>
            <Link to="/admin/reported-questions" className="btn btn-outline" style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Flag size={15} color="var(--danger)" /> Reported Questions
              </span>
              <span className={`badge ${pendingReports > 0 ? 'badge-danger' : 'badge-success'}`}>
                {pendingReports} pending
              </span>
            </Link>
            <Link to="/admin/students" className="btn btn-outline" style={{ justifyContent: 'space-between' }}>
              Student Management ({studentCount})
              <span className="badge badge-info">Inspect</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
