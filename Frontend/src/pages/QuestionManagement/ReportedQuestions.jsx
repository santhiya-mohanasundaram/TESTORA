import React from 'react';
import { CheckCircle2, Flag, Trash2, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ReportedQuestions() {
  const { reportedQuestions, questions, updateReportStatus, deleteReport } = useApp();

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reported Questions</h1>
          <p className="page-subtitle">Review and resolve feedback submitted by students.</p>
        </div>
      </div>

      {reportedQuestions.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-icon"><Flag size={24} /></div>
          <h3>No reported questions</h3>
          <p>All student reports have been resolved.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {reportedQuestions.map((rep) => {
            const q = questions.find((item) => item.id === rep.questionId);
            return (
              <div key={rep.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span
                      className={`badge ${
                        rep.status === 'pending'
                          ? 'badge-warning'
                          : rep.status === 'resolved'
                          ? 'badge-success'
                          : 'badge-neutral'
                      }`}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {rep.status}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Reported by {rep.reportedBy} • {new Date(rep.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => updateReportStatus(rep.id, 'resolved')}>
                      <CheckCircle2 size={14} color="var(--success)" /> Resolve
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={() => updateReportStatus(rep.id, 'dismissed')}>
                      <XCircle size={14} /> Dismiss
                    </button>
                    <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => deleteReport(rep.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>
                  {q ? q.question : `Question ID: ${rep.questionId}`}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', padding: 10, borderRadius: 8, background: 'var(--surface-muted)' }}>
                  <strong>Issue:</strong> {rep.reason}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
