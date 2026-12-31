import React, { useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PAGE_SIZE = 10;

export default function QuestionSearch() {
  const { questions, categories, topics, bookmarks, toggleBookmark } = useApp();

  // Draft filter inputs
  const [keywordInput, setKeywordInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('all');
  const [topicInput, setTopicInput] = useState('all');
  const [difficultyInput, setDifficultyInput] = useState('all');
  const [typeInput, setTypeInput] = useState('all');

  // Committed query state — page shows ZERO questions until a search or filter is applied
  const [hasSearched, setHasSearched] = useState(false);
  const [applied, setApplied] = useState({
    keyword: '',
    categoryId: 'all',
    topicId: 'all',
    difficulty: 'all',
    type: 'all',
  });
  const [page, setPage] = useState(1);
  const [revealed, setRevealed] = useState({});

  const availableTopics = useMemo(
    () => (categoryInput === 'all' ? topics : topics.filter((t) => t.categoryId === categoryInput)),
    [topics, categoryInput]
  );

  const commitFilters = (nextFilters) => {
    const isAnyActive =
      nextFilters.keyword.trim() !== '' ||
      nextFilters.categoryId !== 'all' ||
      nextFilters.topicId !== 'all' ||
      nextFilters.difficulty !== 'all' ||
      nextFilters.type !== 'all';

    setApplied(nextFilters);
    setHasSearched(isAnyActive);
    setPage(1);
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    commitFilters({
      keyword: keywordInput.trim(),
      categoryId: categoryInput,
      topicId: topicInput,
      difficulty: difficultyInput,
      type: typeInput,
    });
  };

  const handleReset = () => {
    setKeywordInput('');
    setCategoryInput('all');
    setTopicInput('all');
    setDifficultyInput('all');
    setTypeInput('all');
    setApplied({
      keyword: '',
      categoryId: 'all',
      topicId: 'all',
      difficulty: 'all',
      type: 'all',
    });
    setHasSearched(false);
    setPage(1);
    setRevealed({});
  };

  const matchingQuestions = useMemo(() => {
    if (!hasSearched) return [];
    const kw = applied.keyword.toLowerCase();
    return questions.filter((q) => {
      if (q.status === 'rejected') return false;
      if (applied.categoryId !== 'all' && q.categoryId !== applied.categoryId) return false;
      if (applied.topicId !== 'all' && q.topicId !== applied.topicId) return false;
      if (applied.difficulty !== 'all' && q.difficulty !== applied.difficulty) return false;
      if (applied.type !== 'all' && q.type !== applied.type) return false;
      if (kw) {
        const hay = `${q.question} ${q.explanation || ''} ${(q.options || []).join(' ')} ${q.companyId || ''}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [questions, hasSearched, applied]);

  const totalPages = Math.max(1, Math.ceil(matchingQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = matchingQuestions.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Question Bank</h1>
          <p className="page-subtitle">
            Search by keyword or filter by category, topic, difficulty, and question type.
          </p>
        </div>
      </div>

      {/* Filter Card */}
      <form className="card" style={{ marginBottom: 22 }} onSubmit={handleSearchSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="qb-search">Search Keyword</label>
          <div className="search-input-wrap">
            <Search size={17} />
            <input
              id="qb-search"
              className="form-input"
              placeholder="e.g., Java, SQL, Binary Search, Percentage, TCS..."
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
            />
          </div>
        </div>

        <div className="grid-4" style={{ gap: 12, marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="qb-category">Category</label>
            <select
              id="qb-category"
              className="form-select"
              value={categoryInput}
              onChange={(e) => {
                const nextCat = e.target.value;
                setCategoryInput(nextCat);
                setTopicInput('all');
                commitFilters({
                  keyword: keywordInput.trim(),
                  categoryId: nextCat,
                  topicId: 'all',
                  difficulty: difficultyInput,
                  type: typeInput,
                });
              }}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="qb-topic">Topic</label>
            <select
              id="qb-topic"
              className="form-select"
              value={topicInput}
              onChange={(e) => {
                const nextTopic = e.target.value;
                setTopicInput(nextTopic);
                commitFilters({
                  keyword: keywordInput.trim(),
                  categoryId: categoryInput,
                  topicId: nextTopic,
                  difficulty: difficultyInput,
                  type: typeInput,
                });
              }}
            >
              <option value="all">All Topics</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="qb-difficulty">Difficulty</label>
            <select
              id="qb-difficulty"
              className="form-select"
              value={difficultyInput}
              onChange={(e) => {
                const nextDiff = e.target.value;
                setDifficultyInput(nextDiff);
                commitFilters({
                  keyword: keywordInput.trim(),
                  categoryId: categoryInput,
                  topicId: topicInput,
                  difficulty: nextDiff,
                  type: typeInput,
                });
              }}
            >
              <option value="all">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="qb-type">Question Type</label>
            <select
              id="qb-type"
              className="form-select"
              value={typeInput}
              onChange={(e) => {
                const nextType = e.target.value;
                setTypeInput(nextType);
                commitFilters({
                  keyword: keywordInput.trim(),
                  categoryId: categoryInput,
                  topicId: topicInput,
                  difficulty: difficultyInput,
                  type: nextType,
                });
              }}
            >
              <option value="all">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="Output Prediction">Output Prediction</option>
              <option value="Find the Error">Find the Error</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary">
            <Search size={16} /> Search
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </form>

      {/* Initial Hidden Empty State */}
      {!hasSearched && (
        <div className="card empty-state">
          <div className="empty-state-icon">
            <SlidersHorizontal size={26} />
          </div>
          <h3>Search or Filter to View Questions</h3>
          <p style={{ maxWidth: 480 }}>
            Questions are intentionally hidden on initial load. Enter a keyword or select a category,
            topic, difficulty, or question type above to load matching questions.
          </p>
        </div>
      )}

      {/* No Results State */}
      {hasSearched && matchingQuestions.length === 0 && (
        <div className="card empty-state">
          <div className="empty-state-icon">
            <Search size={24} />
          </div>
          <h3>No questions found. Try another keyword or change your filters.</h3>
          <button className="btn btn-secondary btn-sm" onClick={handleReset}>
            Reset Filters
          </button>
        </div>
      )}

      {/* Matching Results + Pagination */}
      {hasSearched && matchingQuestions.length > 0 && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Showing <strong>{(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, matchingQuestions.length)}</strong> of{' '}
              <strong>{matchingQuestions.length}</strong> matching question{matchingQuestions.length !== 1 ? 's' : ''}
            </div>
            <span className="badge badge-primary">Page {safePage} of {totalPages}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 22 }}>
            {paginated.map((q) => {
              const cat = categories.find((c) => c.id === q.categoryId);
              const topic = topics.find((t) => t.id === q.topicId);
              const isSaved = bookmarks.includes(q.id);
              const isOpen = !!revealed[q.id];

              return (
                <div key={q.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                    <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                      <span className="badge badge-primary">{cat?.shortName || q.categoryId}</span>
                      {topic && <span className="badge badge-neutral">{topic.name}</span>}
                      <span className={`badge ${q.difficulty === 'Easy' ? 'badge-success' : q.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>
                        {q.difficulty}
                      </span>
                      <span className="badge badge-info">{q.type}</span>
                      {q.companyId && (
                        <span className="badge badge-neutral" style={{ textTransform: 'uppercase' }}>
                          {q.companyId}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => toggleBookmark(q.id)}
                    >
                      <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                      {isSaved ? 'Bookmarked' : 'Bookmark'}
                    </button>
                  </div>

                  <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 10 }}>{q.question}</div>
                  {q.code && <pre className="code-block">{q.code}</pre>}

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8, marginBottom: 12 }}>
                    {q.options.map((opt, idx) => {
                      const highlight = isOpen && idx === q.correctIndex;
                      return (
                        <div
                          key={idx}
                          style={{
                            padding: '9px 12px',
                            borderRadius: 10,
                            border: highlight ? '1.5px solid var(--success)' : '1px solid var(--border)',
                            background: highlight ? 'var(--success-bg)' : 'var(--bg)',
                            fontSize: '0.88rem',
                            fontWeight: highlight ? 600 : 400,
                          }}
                        >
                          <strong style={{ marginRight: 6 }}>{String.fromCharCode(65 + idx)}.</strong>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  >
                    {isOpen ? 'Hide Answer' : 'Show Answer'}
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

          {/* Pagination Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
