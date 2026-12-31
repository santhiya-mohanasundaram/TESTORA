import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Send,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { evaluateQuiz, formatTimerClock } from '../../services/evaluationService';
import ConfirmModal from '../../components/Modals/ConfirmModal';
import ReportQuestionModal from '../../components/Modals/ReportQuestionModal';

export default function QuizPlay() {
  const {
    activeQuiz,
    clearActiveQuiz,
    saveAttempt,
    bookmarks,
    toggleBookmark,
    reportQuestion,
    categories,
  } = useApp();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(activeQuiz?.durationSec || 0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reportTarget, setReportTarget] = useState(null);
  const [reportToast, setReportToast] = useState(false);

  const startTimeRef = useRef(Date.now());
  const submittedRef = useRef(false);

  const questions = activeQuiz?.questions || [];
  const currentQ = questions[currentIndex];

  const handleFinalize = (isAuto = false) => {
    if (submittedRef.current || !activeQuiz) return;
    submittedRef.current = true;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const evaluation = evaluateQuiz({
      questions,
      answers,
      timeTakenSec: elapsedSec,
      sections: activeQuiz.sections,
    });
    saveAttempt(
      {
        title: activeQuiz.title,
        categoryId: activeQuiz.categoryId || 'all',
        topicId: activeQuiz.topicId || 'all',
        mode: activeQuiz.mode || 'custom',
        totalQuestions: evaluation.totalQuestions,
        correct: evaluation.correct,
        incorrect: evaluation.incorrect,
        unanswered: evaluation.unanswered,
        score: evaluation.score,
        percentage: evaluation.percentage,
        accuracy: evaluation.accuracy,
        timeTakenSec: evaluation.timeTakenSec,
        answers,
        questionIds: questions.map((q) => q.id),
        autoSubmitted: isAuto,
        sections: activeQuiz.sections || null,
      },
      evaluation
    );
    navigate('/quiz-result');
  };

  useEffect(() => {
    if (!activeQuiz || !activeQuiz.timerEnabled) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinalize(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuiz]);

  if (!activeQuiz || questions.length === 0) {
    return (
      <div className="card empty-state animate-in">
        <div className="empty-state-icon"><AlertCircle size={26} /></div>
        <h3>No active quiz session</h3>
        <p>Generate a custom quiz or pick a category to start practicing.</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/quiz-generator" className="btn btn-primary">Custom Quiz Generator</Link>
          <Link to="/categories" className="btn btn-outline">Browse Categories</Link>
        </div>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);
  const isBookmarked = bookmarks.includes(currentQ.id);
  const isMarked = !!marked[currentQ.id];
  const catLabel = categories.find((c) => c.id === currentQ.categoryId)?.shortName || currentQ.categoryId;

  return (
    <div className="animate-in">
      {/* Header Bar */}
      <div className="card" style={{ marginBottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{activeQuiz.title}</h2>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 2 }}>
            Question {currentIndex + 1} of {questions.length} • {answeredCount} answered • {markedCount} marked
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {activeQuiz.timerEnabled && (
            <span
              className={`badge ${secondsLeft < 60 ? 'badge-danger' : 'badge-primary'}`}
              style={{ fontSize: '0.92rem', padding: '7px 14px' }}
            >
              <Clock size={15} />
              {formatTimerClock(secondsLeft)}
            </span>
          )}
          <button className="btn btn-outline btn-sm" onClick={() => { clearActiveQuiz(); navigate('/dashboard'); }}>
            Exit
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setConfirmOpen(true)}>
            <Send size={14} />
            Submit Quiz
          </button>
        </div>
      </div>

      {reportToast && (
        <div className="alert alert-success" style={{ marginBottom: 14 }}>
          Thank you! Your question report has been sent to the Admin review queue.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 280px', gap: 20, alignItems: 'start' }}>
        {/* Main Question Card */}
        <div className="card">
          <div className="progress-track" style={{ marginBottom: 18 }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-primary">Q{currentIndex + 1}</span>
              <span className="badge badge-neutral">{catLabel}</span>
              <span className="badge badge-info">{currentQ.difficulty}</span>
              <span className="badge badge-neutral">{currentQ.type}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className={`btn btn-sm ${isBookmarked ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => toggleBookmark(currentQ.id)}
                title="Bookmark question"
              >
                <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
                {isBookmarked ? 'Saved' : 'Save'}
              </button>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setReportTarget(currentQ)}
                title="Report an issue"
              >
                <Flag size={14} />
                Report
              </button>
            </div>
          </div>

          <h3 style={{ fontSize: '1.12rem', lineHeight: 1.5, marginBottom: 14 }}>
            {currentQ.question}
          </h3>

          {currentQ.code && <pre className="code-block">{currentQ.code}</pre>}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
            {currentQ.options.map((opt, idx) => {
              const selected = answers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                  style={{
                    textAlign: 'left',
                    padding: '14px 16px',
                    borderRadius: 12,
                    border: selected ? '2px solid var(--primary)' : '1px solid var(--border-strong)',
                    background: selected ? 'var(--primary-soft)' : 'var(--surface)',
                    color: 'var(--text)',
                    fontSize: '0.94rem',
                    fontWeight: selected ? 600 : 400,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: selected ? 'var(--primary)' : 'var(--surface-muted)',
                      color: selected ? '#FFFFFF' : 'var(--text-secondary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <button
              className="btn btn-outline"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={16} /> Previous
            </button>

            <button
              className={`btn btn-sm ${isMarked ? 'btn-secondary' : 'btn-ghost'}`}
              onClick={() => setMarked((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))}
            >
              {isMarked ? 'Unmark Review' : 'Mark for Review'}
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                className="btn btn-primary"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              >
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button className="btn btn-success" onClick={() => setConfirmOpen(true)}>
                Finish &amp; Submit
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 12 }}>Question Palette</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {questions.map((q, idx) => {
              const isAns = answers[q.id] !== undefined;
              const isRev = !!marked[q.id];
              const isCur = idx === currentIndex;
              let bg = 'var(--surface-muted)';
              let color = 'var(--text-secondary)';
              let border = '1px solid var(--border)';
              if (isRev) {
                bg = 'var(--warning-bg)';
                color = 'var(--warning)';
                border = '1px solid var(--warning-border)';
              } else if (isAns) {
                bg = 'var(--success-bg)';
                color = 'var(--success)';
                border = '1px solid var(--success-border)';
              }
              if (isCur) {
                border = '2px solid var(--primary)';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    background: bg,
                    color,
                    border,
                    fontWeight: 700,
                    fontSize: '0.84rem',
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <div>• Answered: <strong style={{ color: 'var(--success)' }}>{answeredCount}</strong></div>
            <div>• Marked for Review: <strong style={{ color: 'var(--warning)' }}>{markedCount}</strong></div>
            <div>• Unanswered: <strong>{questions.length - answeredCount}</strong></div>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Submit Quiz?"
        message={`You have answered ${answeredCount} out of ${questions.length} questions. Are you sure you want to submit now?`}
        confirmLabel="Submit Now"
        variant="primary"
        onConfirm={() => {
          setConfirmOpen(false);
          handleFinalize(false);
        }}
        onCancel={() => setConfirmOpen(false)}
      />

      <ReportQuestionModal
        open={!!reportTarget}
        question={reportTarget}
        onClose={() => setReportTarget(null)}
        onSubmit={(qId, reason) => {
          reportQuestion(qId, reason);
          setReportToast(true);
          setTimeout(() => setReportToast(false), 3500);
        }}
      />
    </div>
  );
}
