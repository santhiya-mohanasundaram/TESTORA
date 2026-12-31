import React, { useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDuration } from '../../services/evaluationService';

export default function StudentManagement() {
  const { users, quizAttempts } = useApp();
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const students = users.filter(
    (u) =>
      u.role === 'student' &&
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()))
  );

  const selectedAttempts = selectedStudent
    ? quizAttempts.filter((a) => a.userId === selectedStudent.id)
    : [];

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Management</h1>
          <p className="page-subtitle">View registered demo students, their quiz history, and performance.</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap" style={{ maxWidth: 380 }}>
          <Search size={17} />
          <input className="form-input" placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Branch / Year</th>
              <th>Quizzes</th>
              <th>Avg Score</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => {
              const sAttempts = quizAttempts.filter((a) => a.userId === s.id);
              const avg = sAttempts.length
                ? Math.round(sAttempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / sAttempts.length)
                : 0;
              return (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{s.email}</td>
                  <td>{s.branch || 'N/A'} • {s.year || 'Student'}</td>
                  <td>{sAttempts.length}</td>
                  <td><span className={`badge ${avg >= 75 ? 'badge-success' : avg >= 50 ? 'badge-warning' : 'badge-neutral'}`}>{avg}%</span></td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelectedStudent(s)}>
                      <Eye size={14} /> View History
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedStudent && (
        <div className="modal-backdrop">
          <div className="modal-box modal-lg">
            <div className="modal-header">
              <div>
                <h3>{selectedStudent.name}</h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{selectedStudent.email}</div>
              </div>
              <button className="icon-btn" onClick={() => setSelectedStudent(null)}><X size={16} /></button>
            </div>
            {selectedAttempts.length === 0 ? (
              <p className="page-subtitle">This student has not attempted any quizzes yet.</p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Quiz</th>
                      <th>Date</th>
                      <th>Score</th>
                      <th>Accuracy</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedAttempts.map((a) => (
                      <tr key={a.id}>
                        <td style={{ fontWeight: 600 }}>{a.title}</td>
                        <td>{new Date(a.date).toLocaleDateString()}</td>
                        <td>{a.correct}/{a.totalQuestions} ({a.percentage}%)</td>
                        <td><span className="badge badge-primary">{a.accuracy}%</span></td>
                        <td>{formatDuration(a.timeTakenSec)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
