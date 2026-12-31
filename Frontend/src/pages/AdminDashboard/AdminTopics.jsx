import React, { useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ConfirmModal from '../../components/Modals/ConfirmModal';

export default function AdminTopics() {
  const { topics, categories, questions, addTopic, updateTopic, deleteTopic } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: '', categoryId: categories[0]?.id || '', description: '' });

  const filtered = topics.filter((t) => {
    if (categoryFilter !== 'all' && t.categoryId !== categoryFilter) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', categoryId: categories[0]?.id || '', description: '' });
    setModalOpen(true);
  };

  const openEdit = (topic) => {
    setEditing(topic);
    setForm({ name: topic.name, categoryId: topic.categoryId, description: topic.description || '' });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.categoryId) return;
    if (editing) updateTopic(editing.id, form);
    else addTopic(form);
    setModalOpen(false);
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Topic Management</h1>
          <p className="page-subtitle">Organize topics and assign them to categories.</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Topic
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap" style={{ maxWidth: 340 }}>
          <Search size={17} />
          <input className="form-input" placeholder="Search topics..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 240 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Topic Name</th>
              <th>Category</th>
              <th>Questions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => {
              const cat = categories.find((c) => c.id === t.categoryId);
              return (
                <tr key={t.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.description}</div>
                  </td>
                  <td><span className="badge badge-primary">{cat?.shortName || t.categoryId}</span></td>
                  <td>{questions.filter((q) => q.topicId === t.id).length}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(t)}>
                        <Pencil size={14} /> Edit
                      </button>
                      <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setDeleteTarget(t)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div className="modal-header">
              <h3>{editing ? 'Edit Topic' : 'Add Topic'}</h3>
              <button className="icon-btn" onClick={() => setModalOpen(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Topic Name</label>
                <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Assign to Category</label>
                <select className="form-select" required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update Topic' : 'Create Topic'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Topic?"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteTopic(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
