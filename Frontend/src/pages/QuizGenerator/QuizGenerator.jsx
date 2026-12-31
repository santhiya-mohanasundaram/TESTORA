import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Play, SlidersHorizontal, Timer } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { filterQuestions, generateCustomQuiz } from '../../services/quizService';

const COUNTS = [5, 10, 20, 30, 50];
const DIFFICULTIES = ['all', 'Easy', 'Medium', 'Hard'];
const TYPES = ['all', 'MCQ', 'Output Prediction', 'Find the Error'];

export default function QuizGenerator() {
  const { categories, topics, questions, startQuiz, quizSettings } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCat = searchParams.get('category') || 'all';
  const [categoryId, setCategoryId] = useState(initialCat);
  const [topicId, setTopicId] = useState('all');
  const [count, setCount] = useState(quizSettings?.defaultCount || 10);
  const [difficulty, setDifficulty] = useState('all');
  const [type, setType] = useState('all');
  const [timerEnabled, setTimerEnabled] = useState(quizSettings?.timerEnabled ?? true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setTopicId('all');
  }, [categoryId]);

  const availableTopics = useMemo(
    () => (categoryId === 'all' ? topics : topics.filter((t) => t.categoryId === categoryId)),
    [topics, categoryId]
  );

  const matchingQuestions = useMemo(
    () => filterQuestions(questions, { categoryId, topicId, difficulty, type }),
    [questions, categoryId, topicId, difficulty, type]
  );

  const handleGenerate = () => {
    setMessage('');
    if (matchingQuestions.length === 0) {
      setMessage('No questions match your current filters. Try widening the difficulty, topic, or question type.');
      return;
    }

    if (count > matchingQuestions.length) {
      setMessage(
        `You requested ${count} questions, but only ${matchingQuestions.length} matching questions are available. Select ${matchingQuestions.length} or adjust your filters.`
      );
      return;
    }

    const { selected } = generateCustomQuiz(questions, {
      categoryId,
      topicId,
      difficulty,
      type,
      count,
    });

    const catName =
      categoryId === 'all'
        ? 'Mixed Categories'
        : categories.find((c) => c.id === categoryId)?.shortName || 'Custom Quiz';

    startQuiz({
      title: `Custom ${catName} Quiz`,
      categoryId,
      topicId,
      mode: 'custom',
      questions: selected,
      timerEnabled,
      durationSec: selected.length * (quizSettings?.secondsPerQuestion || 60),
    });

    navigate('/quiz-play');
  };

  const handleUseAvailable = () => {
    const avail = matchingQuestions.length;
    if (avail === 0) return;
    const { selected } = generateCustomQuiz(questions, {
      categoryId,
      topicId,
      difficulty,
      type,
      count: avail,
    });
    const catName =
      categoryId === 'all'
        ? 'Mixed Categories'
        : categories.find((c) => c.id === categoryId)?.shortName || 'Custom Quiz';

    startQuiz({
      title: `Custom ${catName} Quiz`,
      categoryId,
      topicId,
      mode: 'custom',
      questions: selected,
      timerEnabled,
      durationSec: selected.length * (quizSettings?.secondsPerQuestion || 60),
    });
    navigate('/quiz-play');
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Custom Quiz Generator</h1>
          <p className="page-subtitle">
            Build a personalized practice test from our local question bank with zero duplicate questions.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <SlidersHorizontal size={18} color="var(--primary)" />
              Configure Your Quiz
            </h3>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              <option value="all">All Categories (Mixed)</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Topic</label>
            <select className="form-select" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
              <option value="all">All Topics</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select className="form-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{d === 'all' ? 'All Levels' : d}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Question Type</label>
              <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Number of Questions</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {COUNTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`btn btn-sm ${count === c ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => {
                    setCount(c);
                    setMessage('');
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group" style={{ marginTop: 8 }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 14px',
                borderRadius: 12,
                border: '1px solid var(--border)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={timerEnabled}
                onChange={(e) => setTimerEnabled(e.target.checked)}
                style={{ width: 17, height: 17, accentColor: 'var(--primary)' }}
              />
              <Timer size={18} color="var(--primary)" />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Enable Countdown Timer</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Auto-submits when time runs out ({quizSettings?.secondsPerQuestion || 60}s per question)
                </div>
              </div>
            </label>
          </div>

          {message && (
            <div className="alert alert-warning" style={{ marginBottom: 16 }}>
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div>{message}</div>
                {matchingQuestions.length > 0 && count > matchingQuestions.length && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: 10 }}
                    onClick={handleUseAvailable}
                  >
                    Start with {matchingQuestions.length} Available Questions
                  </button>
                )}
              </div>
            </div>
          )}

          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handleGenerate}>
            <Play size={18} />
            Generate Quiz
          </button>
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Quiz Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.92rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Matching Questions Available</span>
              <span className={`badge ${matchingQuestions.length >= count ? 'badge-success' : 'badge-warning'}`}>
                {matchingQuestions.length} available
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Requested Questions</span>
              <strong>{count}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Difficulty</span>
              <strong>{difficulty === 'all' ? 'All Levels' : difficulty}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Question Type</span>
              <strong>{type === 'all' ? 'All Types' : type}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Timer</span>
              <strong>
                {timerEnabled
                  ? `${Math.min(count, matchingQuestions.length || count)} min`
                  : 'Untimed'}
              </strong>
            </div>
          </div>

          <div className="alert alert-info" style={{ marginTop: 18 }}>
            Questions are randomly selected and deduplicated for every attempt. You can also bookmark or report any question during the quiz.
          </div>
        </div>
      </div>
    </div>
  );
}
