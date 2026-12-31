import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CategoryIcon from '../../components/CategoryIcon';

export default function Categories() {
  const { categories, topics, questions } = useApp();
  const [search, setSearch] = useState('');

  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quiz Categories</h1>
          <p className="page-subtitle">Choose a category to explore topics and start practicing.</p>
        </div>
        <Link to="/quiz-generator" className="btn btn-primary">
          Custom Quiz Generator
        </Link>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap" style={{ maxWidth: 380 }}>
          <Search size={17} />
          <input
            className="form-input"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <h3>No categories matched "{search}"</h3>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((cat) => {
            const topicCount = topics.filter((t) => t.categoryId === cat.id).length;
            const qCount = questions.filter((q) => q.categoryId === cat.id && q.status !== 'rejected').length;
            return (
              <div key={cat.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 14,
                      background: cat.bgColor || 'var(--primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <CategoryIcon name={cat.icon} size={24} color={cat.color} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem' }}>{cat.name}</h3>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <span className="badge badge-primary">{topicCount} Topics</span>
                      <span className="badge badge-neutral">{qCount} Questions</span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1, marginBottom: 18 }}>
                  {cat.description}
                </p>

                <div style={{ display: 'flex', gap: 8 }}>
                  <Link to={`/categories/${cat.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    Start Practice
                    <ArrowRight size={14} />
                  </Link>
                  <Link to={`/quiz-generator?category=${cat.id}`} className="btn btn-outline btn-sm">
                    Customize
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
