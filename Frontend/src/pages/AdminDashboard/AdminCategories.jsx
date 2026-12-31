import React, { useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ConfirmModal from '../../components/Modals/ConfirmModal';

export default function AdminCategories() {
  const { categories, topics, questions, addCategory, updateCategory, deleteCategory } = useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: '', shortName: '', description: '', color: '#6D28D9', bgColor: '#EDE9FE', icon: 'Layers' });
  const [error, setError] = useState('');

  const filtered = categories.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', shortName: '', description: '', color: '#6D28D9', bgColor: '#EDE9FE', icon: 'Layers' });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      shortName: cat.shortName || '',
      description: cat.description || '',
      color: cat.color || '#6D28D9',
      bgColor: cat.bgColor || '#EDE9FE',
      icon: cat.icon || 'Layers',
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Category name is required.');
      return;
    }
    if (editing) {
      updateCategory(editing.id, { ...form, name: form.name.trim(), shortName: form.shortName.trim() || form.name.trim() });
    } else {
      addCategory({ ...form, name: form.name.trim(), shortName: form.shortName.trim() || form.name.trim() });
    }
    setModalOpen(false);
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Category Management</h1>
          <p className="page-subtitle">Add, edit, search, or remove quiz categories.</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrap" style={{ maxWidth: 380 }}>
          <Search size={17} />
          <input className="form-input" placeholder="Search categories..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Category Name</th>
              <th>Description</th>
              <th>Topics</th>
              <th>Questions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((cat) => (
              <tr key={cat.id}>
                <td style={{ fontWeight: 600 }}>{cat.name}</td>
                <td style={{ maxWidth: 320, color: 'var(--text-secondary)' }}>{cat.description}</td>
                <td>{topics.filter((t) => t.categoryId === cat.id).length}</td>
                <td>{questions.filter((q) => q.categoryId === cat.id).length}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(cat)}>
                      <Pencil size={14} /> Edit
                    </button>
                    <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setDeleteTarget(cat)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div className="modal-header">
              <h3>{editing ? 'Edit Category' : 'Add New Category'}</h3>
              <button className="icon-btn" onClick={() => setModalOpen(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSave}>
              {error && <div className="alert alert-error" style={{ marginBottom: 12 }}>{error}</div>}
              <div className="form-group">
                <label className="form-label">Category Name</label>
                <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Short Display Name</label>
                <input className="form-input" value={form.shortName} onChange={(e) => setForm({ ...form, shortName: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Accent Color</label>
                  <input type="color" className="form-input" style={{ height: 42, padding: 4 }} value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Icon</label>
                  <select className="form-select" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                    <option value="BookOpen">BookOpen</option>
                    <option value="Code2">Code2</option>
                    <option value="Calculator">Calculator</option>
                    <option value="Brain">Brain</option>
                    <option value="Briefcase">Briefcase</option>
                    <option value="Cpu">Cpu</option>
                    <option value="Layers">Layers</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update Category' : 'Create Category'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Category?"
        message={`Deleting "${deleteTarget?.name}" will also remove its associated topics and questions.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteCategory(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
