import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Play, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { shuffle } from '../../services/quizService';
import CategoryIcon from '../../components/CategoryIcon';

export default function Topics() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { categories, topics, questions, startQuiz } = useApp();
  const [search, setSearch] = useState('');

  const category = categories.find((c) => c.id === categoryId);

  if (!category) {
    return (
      <div className="card empty-state">
        <h3>Category not found</h3>
        <Link to="/categories" className="btn btn-primary btn-sm">Back to Categories</Link>
      </div>
    );
  }

  const catTopics = topics.filter(
    (t) =>
      t.categoryId === category.id &&
      (t.name.toLowerCase().includes(search.toLowerCase()) ||
        (t.description || '').toLowerCase().includes(search.toLowerCase()))
  );

  const handleStartTopic = (topic) => {
    const topicQuestions = questions.filter(
      (q) => q.topicId === topic.id && q.status !== 'rejected'
    );
    const pool =
      topicQuestions.length >= 3
        ? shuffle(topicQuestions)
        : shuffle(questions.filter((q) => q.categoryId === category.id && q.status !== 'rejected')).slice(0, 5);

    if (pool.length === 0) return;

    startQuiz({
      title: `${topic.name} Practice`,
      categoryId: category.id,
      topicId: topic.id,
      mode: 'topic',
      questions: pool,
      timerEnabled: true,
      durationSec: pool.length * 60,
    });
    navigate('/quiz-play');
  };

  const handleStartCategoryAll = () => {
    const pool = shuffle(questions.filter((q) => q.categoryId === category.id && q.status !== 'rejected')).slice(0, 10);
    if (pool.length === 0) return;
    startQuiz({
      title: `${category.shortName || category.name} Full Quiz`,
      categoryId: category.id,
      topicId: 'all',
      mode: 'category',
      questions: pool,
      timerEnabled: true,
      durationSec: pool.length * 60,
    });
    navigate('/quiz-play');
  };

  return (
    <div className="animate-in">
      <Link
        to="/categories"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 14 }}
      >
        <ArrowLeft size={16} /> Back to Categories
      </Link>

      <div className="card" style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: category.bgColor || 'var(--primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CategoryIcon name={category.icon} size={28} color={category.color} />
          </div>
          <div>
            <h1 className="page-title">{category.name}</h1>
            <p className="page-subtitle">{category.description}</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleStartCategoryAll}>
          <Play size={16} />
          Practice Mixed Quiz
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap" style={{ maxWidth: 380 }}>
          <Search size={17} />
          <input
            className="form-input"
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid-3">
        {catTopics.map((topic) => {
          const directCount = questions.filter((q) => q.topicId === topic.id && q.status !== 'rejected').length;
          return (
            <div key={topic.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                <h3 style={{ fontSize: '1.02rem' }}>{topic.name}</h3>
                <span className="badge badge-neutral">
                  {directCount > 0 ? `${directCount} direct` : 'Mixed'}
                </span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', flex: 1, marginBottom: 14 }}>
                {topic.description || `Targeted practice questions on ${topic.name}.`}
              </p>
              <button className="btn btn-secondary btn-sm" onClick={() => handleStartTopic(topic)}>
                <Play size={14} />
                Start Practice
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
