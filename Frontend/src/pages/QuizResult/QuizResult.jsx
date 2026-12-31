import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  RotateCcw,
  LayoutDashboard,
  Clock,
  Target,
  Award,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDuration } from '../../services/evaluationService';

export default function QuizResult() {
  const { lastResult, questions, startQuiz } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  if (!lastResult || !lastResult.evaluation) {
    return (
      <div className="card empty-state animate-in">
        <h3>No recent quiz result found</h3>
        <p>Complete a quiz or view your previous attempts in Quiz History.</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/quiz-generator" className="btn btn-primary">Take a Quiz</Link>
          <Link to="/history" className="btn btn-outline">Quiz History</Link>
        </div>
      </div>
    );
  }

  const { attempt, evaluation } = lastResult;
  const filteredReview = evaluation.review.filter((r) => (filter === 'all' ? true : r.status === filter));

  const handleRetry = () => {
    const retryQs = (attempt.questionIds || [])
      .map((id) => questions.find((q) => q.id === id))
      .filter(Boolean);
    if (retryQs.length === 0) {
      navigate('/quiz-generator');
      return;
    }
    startQuiz({
      title: `${attempt.title} (Retry)`,
      categoryId: attempt.categoryId,
      topicId: attempt.topicId,
      mode: attempt.mode,
      questions: retryQs,
      timerEnabled: true,
      durationSec: retryQs.length * 60,
    });
    navigate('/quiz-play');
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quiz Result Summary</h1>
          <p className="page-subtitle">{attempt.title}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-outline" onClick={handleRetry}>
            <RotateCcw size={16} /> Retry Quiz
          </button>
          <Link to="/dashboard" className="btn btn-primary">
            <LayoutDashboard size={16} /> Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Hero Score Banner */}
      <div
        className="card"
        style={{
          marginBottom: 22,
          background:
            evaluation.percentage >= 70
              ? 'linear-gradient(135deg, #059669, #0D9488)'
              : evaluation.percentage >= 45
              ? 'linear-gradient(135deg, #6D28D9, #4F46E5)'
              : 'linear-gradient(135deg, #DC2626, #B45309)',
          color: '#FFFFFF',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        <div>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 10 }}>
            <Award size={14} /> {evaluation.percentage >= 75 ? 'Excellent Performance!' : evaluation.percentage >= 50 ? 'Good Effort!' : 'Keep Practicing!'}
          </span>
          <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: 800 }}>
            {evaluation.score} / {evaluation.totalQuestions} Marks ({evaluation.percentage}%)
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.88)', marginTop: 4 }}>
            Completed in {formatDuration(evaluation.timeTakenSec)} with {evaluation.accuracy}% accuracy.
          </p>
        </div>
      </div>

      {/* Stat Breakdown */}
      <div className="grid-5" style={{ marginBottom: 22 }}>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Questions</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: 4 }}>{evaluation.totalQuestions}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Correct</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--success)', marginTop: 4 }}>{evaluation.correct}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>Incorrect</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--danger)', marginTop: 4 }}>{evaluation.incorrect}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unanswered</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: 4 }}>{evaluation.unanswered}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Clock size={13} /> Time / <Target size={13} /> Accuracy
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: 8 }}>
            {formatDuration(evaluation.timeTakenSec)} • {evaluation.accuracy}%
          </div>
        </div>
      </div>

      {/* Section breakdown for Mock Placement */}
      {evaluation.sectionBreakdown && evaluation.sectionBreakdown.length > 0 && (
        <div className="card" style={{ marginBottom: 22 }}>
          <h3 className="card-title" style={{ marginBottom: 14 }}>Section-wise Performance</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Correct</th>
                  <th>Incorrect</th>
                  <th>Unanswered</th>
                  <th>Score %</th>
                  <th>Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {evaluation.sectionBreakdown.map((sec) => (
                  <tr key={sec.id}>
                    <td style={{ fontWeight: 600 }}>{sec.label}</td>
                    <td style={{ color: 'var(--success)', fontWeight: 600 }}>{sec.correct}</td>
                    <td style={{ color: 'var(--danger)', fontWeight: 600 }}>{sec.incorrect}</td>
                    <td>{sec.unanswered}</td>
                    <td>{sec.percentage}%</td>
                    <td><span className="badge badge-primary">{sec.accuracy}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detailed Answer Review */}
      <div className="card">
        <div className="card-header" style={{ flexWrap: 'wrap' }}>
          <h3 className="card-title">Detailed Answer Review</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['all', 'correct', 'incorrect', 'unanswered'].map((f) => (
              <button
                key={f}
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setFilter(f)}
                style={{ textTransform: 'capitalize' }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredReview.map((item) => (
            <div
              key={item.question.id}
              style={{
                padding: 16,
                borderRadius: 14,
                border: `1px solid ${
                  item.status === 'correct'
                    ? 'var(--success-border)'
                    : item.status === 'incorrect'
                    ? 'var(--danger-border)'
                    : 'var(--border)'
                }`,
                background: 'var(--bg)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                {item.status === 'correct' && <CheckCircle2 size={18} color="var(--success)" />}
                {item.status === 'incorrect' && <XCircle size={18} color="var(--danger)" />}
                {item.status === 'unanswered' && <MinusCircle size={18} color="var(--text-muted)" />}
                <span className="badge badge-neutral">Q{item.index + 1}</span>
                <span
                  className={`badge ${
                    item.status === 'correct'
                      ? 'badge-success'
                      : item.status === 'incorrect'
                      ? 'badge-danger'
                      : 'badge-neutral'
                  }`}
                  style={{ textTransform: 'capitalize' }}
                >
                  {item.status}
                </span>
              </div>

              <div style={{ fontWeight: 600, marginBottom: 8 }}>{item.question.question}</div>
              {item.question.code && <pre className="code-block">{item.question.code}</pre>}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8, marginBottom: 10 }}>
                <div style={{ padding: '8px 12px', borderRadius: 8, background: 'var(--surface)', fontSize: '0.86rem' }}>
                  <strong>Your Answer:</strong>{' '}
                  <span style={{ color: item.status === 'correct' ? 'var(--success)' : item.status === 'incorrect' ? 'var(--danger)' : 'var(--text-muted)' }}>
                    {item.selectedIndex !== null ? item.question.options[item.selectedIndex] : 'Not answered'}
                  </span>
                </div>
                <div style={{ padding: '8px 12px', borderRadius: 8, background: 'var(--success-bg)', fontSize: '0.86rem' }}>
                  <strong>Correct Answer:</strong>{' '}
                  <span style={{ color: 'var(--success)' }}>
                    {item.question.options[item.question.correctIndex]}
                  </span>
                </div>
              </div>

              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <strong>Explanation:</strong> {item.question.explanation}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
