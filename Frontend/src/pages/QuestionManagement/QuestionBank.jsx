import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Pencil, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ConfirmModal from '../../components/Modals/ConfirmModal';

export default function QuestionBank() {
  const { questions, categories, updateQuestion, deleteQuestion } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (categoryFilter !== 'all' && q.categoryId !== categoryFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (search && !q.question.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [questions, search, categoryFilter, difficultyFilter]);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Question Bank</h1>
          <p className="page-subtitle">Review, approve, reject, edit, or delete questions ({filtered.length} shown).</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/admin/manage-questions')}>
          Add New Question
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={17} />
          <input className="form-input" placeholder="Search questions..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 210 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select className="form-select" style={{ width: 150 }} value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
          <option value="all">All Levels</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Question</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((q) => {
              const cat = categories.find((c) => c.id === q.categoryId);
              const status = q.status || 'approved';
              return (
                <tr key={q.id}>
                  <td style={{ maxWidth: 360 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{q.question}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--success)', marginTop: 3 }}>
                      Answer: {q.options[q.correctIndex]}
                    </div>
                  </td>
                  <td>{cat?.shortName || q.categoryId}</td>
                  <td><span className="badge badge-info">{q.difficulty}</span></td>
                  <td><span className="badge badge-neutral">{q.type}</span></td>
                  <td>
                    <span className={`badge ${status === 'approved' ? 'badge-success' : 'badge-danger'}`}>
                      {status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 5 }}>
                      <button
                        className="icon-btn"
                        style={{ width: 32, height: 32 }}
                        title="Approve"
                        onClick={() => updateQuestion(q.id, { status: 'approved' })}
                      >
                        <Check size={14} color="var(--success)" />
                      </button>
                      <button
                        className="icon-btn"
                        style={{ width: 32, height: 32 }}
                        title="Reject"
                        onClick={() => updateQuestion(q.id, { status: 'rejected' })}
                      >
                        <X size={14} color="var(--warning)" />
                      </button>
                      <button
                        className="icon-btn"
                        style={{ width: 32, height: 32 }}
                        title="Edit"
                        onClick={() => navigate(`/admin/manage-questions?edit=${q.id}`)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className="icon-btn"
                        style={{ width: 32, height: 32 }}
                        title="Delete"
                        onClick={() => setDeleteTarget(q)}
                      >
                        <Trash2 size={14} color="var(--danger)" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Question?"
        message="This question will be permanently removed from the local question bank."
        confirmLabel="Delete"
        onConfirm={() => {
          deleteQuestion(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
