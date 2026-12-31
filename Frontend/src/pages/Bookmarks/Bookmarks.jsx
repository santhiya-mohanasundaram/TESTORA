import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Play, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Bookmarks() {
  const { bookmarks, toggleBookmark, questions, categories, startQuiz } = useApp();
  const navigate = useNavigate();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [revealed, setRevealed] = useState({});

  const savedQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (!bookmarks.includes(q.id)) return false;
      if (categoryFilter !== 'all' && q.categoryId !== categoryFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (search && !q.question.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [questions, bookmarks, categoryFilter, difficultyFilter, search]);

  const handlePracticeSaved = () => {
    if (savedQuestions.length === 0) return;
    startQuiz({
      title: 'Bookmarked Questions Practice',
      categoryId: 'all',
      topicId: 'bookmarks',
      mode: 'bookmarks',
      questions: savedQuestions,
      timerEnabled: false,
      durationSec: savedQuestions.length * 60,
    });
    navigate('/quiz-play');
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Bookmarked Questions</h1>
          <p className="page-subtitle">Review and practice the questions you saved for revision.</p>
        </div>
        <button
          className="btn btn-primary"
          disabled={savedQuestions.length === 0}
          onClick={handlePracticeSaved}
        >
          <Play size={16} /> Practice Bookmarked ({savedQuestions.length})
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={17} />
          <input
            className="form-input"
            placeholder="Search saved questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-select"
          style={{ width: 200 }}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select
          className="form-select"
          style={{ width: 160 }}
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {savedQuestions.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-icon"><Bookmark size={24} /></div>
          <h3>No bookmarked questions yet</h3>
          <p>Your saved questions will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {savedQuestions.map((q) => {
            const cat = categories.find((c) => c.id === q.categoryId);
            const isOpen = !!revealed[q.id];
            return (
              <div key={q.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span className="badge badge-primary">{cat?.shortName || q.categoryId}</span>
                    <span className="badge badge-info">{q.difficulty}</span>
                    <span className="badge badge-neutral">{q.type}</span>
                  </div>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ color: 'var(--danger)' }}
                    onClick={() => toggleBookmark(q.id)}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>{q.question}</p>
                {q.code && <pre className="code-block">{q.code}</pre>}
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                >
                  {isOpen ? 'Hide Answer' : 'Show Answer & Explanation'}
                </button>
                {isOpen && (
                  <div className="alert alert-success" style={{ marginTop: 10 }}>
                    <div>
                      <strong>Correct Answer:</strong> {q.options[q.correctIndex]}
                      <div style={{ marginTop: 4, fontSize: '0.84rem' }}>{q.explanation}</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
