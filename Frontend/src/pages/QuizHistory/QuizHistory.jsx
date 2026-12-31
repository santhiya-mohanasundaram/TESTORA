import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, History as HistoryIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { evaluateQuiz, formatDuration } from '../../services/evaluationService';

export default function QuizHistory() {
  const { studentAttempts, categories, questions, setLastResult } = useApp();
  const navigate = useNavigate();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const filtered = useMemo(() => {
    return studentAttempts.filter((a) => {
      if (categoryFilter !== 'all' && a.categoryId !== categoryFilter) return false;
      if (dateFilter && !(a.date || '').startsWith(dateFilter)) return false;
      return true;
    });
  }, [studentAttempts, categoryFilter, dateFilter]);

  const handleViewResult = (attempt) => {
    const qs = (attempt.questionIds || [])
      .map((id) => questions.find((q) => q.id === id))
      .filter(Boolean);
    const evaluation = evaluateQuiz({
      questions: qs,
      answers: attempt.answers || {},
      timeTakenSec: attempt.timeTakenSec || 0,
      sections: attempt.sections,
    });
    // Keep stored summary metrics accurate if seeded attempt lacks raw answers
    const mergedEval =
      Object.keys(attempt.answers || {}).length === 0
        ? {
            ...evaluation,
            totalQuestions: attempt.totalQuestions,
            correct: attempt.correct,
            incorrect: attempt.incorrect,
            unanswered: attempt.unanswered,
            score: attempt.score,
            percentage: attempt.percentage,
            accuracy: attempt.accuracy,
          }
        : evaluation;
    setLastResult({ attempt, evaluation: mergedEval });
    navigate('/quiz-result');
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quiz History</h1>
          <p className="page-subtitle">Review your previous attempts, scores, and detailed explanations.</p>
        </div>
      </div>

      <div className="filter-bar">
        <select
          className="form-select"
          style={{ width: 240 }}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input
          type="date"
          className="form-input"
          style={{ width: 190 }}
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
        {(categoryFilter !== 'all' || dateFilter) && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setCategoryFilter('all');
              setDateFilter('');
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-icon"><HistoryIcon size={24} /></div>
          <h3>No matching quiz attempts</h3>
          <p>Try clearing your filters or attempt a new quiz.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Quiz Name</th>
                <th>Category</th>
                <th>Date</th>
                <th>Score</th>
                <th>Accuracy</th>
                <th>Time Taken</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => {
                const cat = categories.find((c) => c.id === a.categoryId);
                return (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.title}</td>
                    <td>{cat?.shortName || (a.categoryId === 'all' ? 'Mixed' : a.categoryId)}</td>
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
                    <td>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleViewResult(a)}>
                        <Eye size={14} /> Result
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
