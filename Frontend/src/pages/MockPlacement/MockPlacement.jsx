import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardCheck,
  Clock,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildMockPlacementSections } from '../../services/quizService';
import { evaluateQuiz, formatTimerClock } from '../../services/evaluationService';
import ConfirmModal from '../../components/Modals/ConfirmModal';

const EXAM_DURATION_SEC = 60 * 60; // 60 minutes

export default function MockPlacement() {
  const { questions, saveAttempt } = useApp();
  const navigate = useNavigate();

  const [examStarted, setExamStarted] = useState(false);
  const [sections, setSections] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [activeSectionId, setActiveSectionId] = useState('aptitude');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SEC);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const startTimeRef = useRef(Date.now());
  const submittedRef = useRef(false);

  const handleStartExam = () => {
    const built = buildMockPlacementSections(questions);
    setSections(built.sections);
    setAllQuestions(built.allQuestions);
    setActiveSectionId(built.sections[0]?.id || 'aptitude');
    setCurrentIndex(0);
    setAnswers({});
    setMarked({});
    setSecondsLeft(EXAM_DURATION_SEC);
    submittedRef.current = false;
    startTimeRef.current = Date.now();
    setExamStarted(true);
  };

  const handleFinalize = (isAuto = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const evaluation = evaluateQuiz({
      questions: allQuestions,
      answers,
      timeTakenSec: elapsedSec,
      sections,
    });
    saveAttempt(
      {
        title: 'Mock Placement Examination (60Q)',
        categoryId: 'all',
        topicId: 'mock',
        mode: 'mock',
        totalQuestions: evaluation.totalQuestions,
        correct: evaluation.correct,
        incorrect: evaluation.incorrect,
        unanswered: evaluation.unanswered,
        score: evaluation.score,
        percentage: evaluation.percentage,
        accuracy: evaluation.accuracy,
        timeTakenSec: evaluation.timeTakenSec,
        answers,
        questionIds: allQuestions.map((q) => q.id),
        autoSubmitted: isAuto,
        sections: sections.map((s) => ({ id: s.id, label: s.label })),
      },
      evaluation
    );
    navigate('/quiz-result');
  };

  useEffect(() => {
    if (!examStarted) return undefined;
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
  }, [examStarted]);

  if (!examStarted) {
    return (
      <div className="animate-in">
        <div className="page-header">
          <div>
            <h1 className="page-title">Mock Placement Examination</h1>
            <p className="page-subtitle">Realistic 60-minute full-length assessment across all 5 hiring sections.</p>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ClipboardCheck size={19} color="var(--primary)" /> Exam Blueprint
            </h3>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Section</th>
                    <th>Questions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Quantitative Aptitude</td><td><strong>15</strong></td></tr>
                  <tr><td>Logical Reasoning</td><td><strong>10</strong></td></tr>
                  <tr><td>Verbal Ability</td><td><strong>10</strong></td></tr>
                  <tr><td>Programming</td><td><strong>15</strong></td></tr>
                  <tr><td>Technical MCQ</td><td><strong>10</strong></td></tr>
                  <tr style={{ background: 'var(--primary-soft)' }}>
                    <td><strong>Total</strong></td>
                    <td><strong>60 Questions</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, fontSize: '0.9rem', fontWeight: 600 }}>
              <Clock size={17} color="var(--primary)" /> Total Duration: 60 Minutes (Auto-submits when time ends)
            </div>
          </div>

          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 12 }}>Instructions</h3>
            <ul style={{ paddingLeft: 20, color: 'var(--text-secondary)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              <li>The exam launches in a clean full-screen assessment view.</li>
              <li>Switch freely between all 5 sections using the top section tabs.</li>
              <li>Use the question palette to jump directly to any question.</li>
              <li>Mark doubtful questions for review and revisit them before submitting.</li>
              <li>Your exam automatically submits when the 60-minute timer hits 00:00.</li>
            </ul>
            <div className="alert alert-info" style={{ marginBottom: 18 }}>
              <ShieldAlert size={18} style={{ flexShrink: 0 }} />
              <span>Original practice questions from your local Testora question bank.</span>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handleStartExam}>
              <Play size={18} />
              Start Mock Placement Exam
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = allQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;

  const jumpToSection = (secId) => {
    setActiveSectionId(secId);
    const firstIdx = allQuestions.findIndex((q) => q.sectionId === secId);
    if (firstIdx !== -1) setCurrentIndex(firstIdx);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Full-screen exam overlay
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Exam Top Bar */}
      <div
        style={{
          height: 64,
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '0 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brand-mark" style={{ width: 32, height: 32, fontSize: '0.9rem' }}>T</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>TESTORA Mock Placement Exam</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {answeredCount}/{allQuestions.length} Answered • {markedCount} Marked
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            className={`badge ${secondsLeft < 300 ? 'badge-danger' : 'badge-primary'}`}
            style={{ fontSize: '0.95rem', padding: '7px 14px' }}
          >
            <Clock size={15} />
            {formatTimerClock(secondsLeft)}
          </span>
          <button className="icon-btn" onClick={handleToggleFullscreen} title="Toggle fullscreen">
            <Maximize2 size={16} />
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setConfirmOpen(true)}>
            <Send size={14} /> Submit Exam
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div
        style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '8px 22px',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
        }}
      >
        {sections.map((sec) => {
          const active = currentQ?.sectionId === sec.id || activeSectionId === sec.id;
          return (
            <button
              key={sec.id}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => jumpToSection(sec.id)}
            >
              {sec.label} ({sec.questions.length})
            </button>
          );
        })}
      </div>

      {/* Exam Body */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 20,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 300px',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {currentQ && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="badge badge-primary">Q{currentIndex + 1} / {allQuestions.length}</span>
                <span className="badge badge-info">{currentQ.sectionLabel}</span>
                <span className="badge badge-neutral">{currentQ.difficulty}</span>
              </div>
              <button
                className={`btn btn-sm ${marked[currentQ.id] ? 'btn-secondary' : 'btn-ghost'}`}
                onClick={() => setMarked((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))}
              >
                {marked[currentQ.id] ? 'Unmark Review' : 'Mark for Review'}
              </button>
            </div>

            <h3 style={{ fontSize: '1.12rem', lineHeight: 1.55, marginBottom: 14 }}>{currentQ.question}</h3>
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
                      padding: '13px 16px',
                      borderRadius: 12,
                      border: selected ? '2px solid var(--primary)' : '1px solid var(--border-strong)',
                      background: selected ? 'var(--primary-soft)' : 'var(--surface)',
                      color: 'var(--text)',
                      fontSize: '0.94rem',
                      fontWeight: selected ? 600 : 400,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: selected ? 'var(--primary)' : 'var(--surface-muted)',
                        color: selected ? '#fff' : 'var(--text-secondary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '0.82rem',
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

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              <button
                className="btn btn-outline"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() =>
                  setAnswers((prev) => {
                    const copy = { ...prev };
                    delete copy[currentQ.id];
                    return copy;
                  })
                }
              >
                Clear Response
              </button>
              {currentIndex < allQuestions.length - 1 ? (
                <button
                  className="btn btn-primary"
                  onClick={() => setCurrentIndex((i) => Math.min(allQuestions.length - 1, i + 1))}
                >
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button className="btn btn-success" onClick={() => setConfirmOpen(true)}>
                  Submit Exam
                </button>
              )}
            </div>
          </div>
        )}

        {/* Question Palette */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 12 }}>Exam Palette</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
            {allQuestions.map((q, idx) => {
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
              if (isCur) border = '2px solid var(--primary)';
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setActiveSectionId(q.sectionId);
                  }}
                  style={{
                    height: 32,
                    borderRadius: 7,
                    background: bg,
                    color,
                    border,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <div>• Answered: <strong style={{ color: 'var(--success)' }}>{answeredCount}</strong></div>
            <div>• Marked for Review: <strong style={{ color: 'var(--warning)' }}>{markedCount}</strong></div>
            <div>• Unanswered: <strong>{allQuestions.length - answeredCount}</strong></div>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Submit Mock Placement Exam?"
        message={`You have answered ${answeredCount} of ${allQuestions.length} questions. Unanswered questions count as 0 marks.`}
        confirmLabel="Submit Exam"
        variant="primary"
        onConfirm={() => {
          setConfirmOpen(false);
          handleFinalize(false);
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
