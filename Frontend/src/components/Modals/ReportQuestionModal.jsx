import React, { useState } from 'react';
import { Flag, X } from 'lucide-react';

export default function ReportQuestionModal({ open, question, onClose, onSubmit }) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  if (!open || !question) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim() || reason.trim().length < 8) {
      setError('Please describe the issue (at least 8 characters).');
      return;
    }
    onSubmit(question.id, reason.trim());
    setReason('');
    setError('');
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-box">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'var(--warning-bg)',
                color: 'var(--warning)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Flag size={18} />
            </div>
            <h3>Report Question</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 14 }}>
          {question.question}
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">What seems wrong or unclear?</label>
            <textarea
              className="form-textarea"
              placeholder="e.g., Incorrect answer key, typo in option B, or unclear explanation..."
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError('');
              }}
            />
            {error && <span className="form-error">{error}</span>}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
