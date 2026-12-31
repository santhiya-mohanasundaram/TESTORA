import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ManageQuestions() {
  const { categories, topics, questions, addQuestion, updateQuestion } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const editId = searchParams.get('edit');
  const existing = editId ? questions.find((q) => q.id === editId) : null;

  const [form, setForm] = useState({
    categoryId: categories[0]?.id || '',
    topicId: '',
    difficulty: 'Easy',
    type: 'MCQ',
    question: '',
    code: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
  });
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (existing) {
      setForm({
        categoryId: existing.categoryId,
        topicId: existing.topicId,
        difficulty: existing.difficulty,
        type: existing.type,
        question: existing.question,
        code: existing.code || '',
        options: [...existing.options],
        correctIndex: existing.correctIndex,
        explanation: existing.explanation || '',
      });
    }
  }, [existing]);

  const catTopics = useMemo(
    () => topics.filter((t) => t.categoryId === form.categoryId),
    [topics, form.categoryId]
  );

  useEffect(() => {
    if (!existing && catTopics.length > 0 && !catTopics.some((t) => t.id === form.topicId)) {
      setForm((prev) => ({ ...prev, topicId: catTopics[0].id }));
    }
  }, [catTopics, existing, form.topicId]);

  const handleOptionChange = (idx, value) => {
    setForm((prev) => {
      const next = [...prev.options];
      next[idx] = value;
      return { ...prev, options: next };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSavedMsg('');
    if (!form.question.trim()) {
      setError('Question text is required.');
      return;
    }
    if (form.options.some((o) => !o.trim())) {
      setError('All four answer options must be filled in.');
      return;
    }
    if (!form.explanation.trim()) {
      setError('Please include a brief explanation.');
      return;
    }

    const payload = {
      ...form,
      question: form.question.trim(),
      code: form.code.trim() || undefined,
      options: form.options.map((o) => o.trim()),
      correctIndex: Number(form.correctIndex),
      explanation: form.explanation.trim(),
      status: 'approved',
    };

    if (existing) {
      updateQuestion(existing.id, payload);
      setSavedMsg('Question updated successfully!');
    } else {
      addQuestion(payload);
      setSavedMsg('Question added to the bank!');
      setForm((prev) => ({
        ...prev,
        question: '',
        code: '',
        options: ['', '', '', ''],
        correctIndex: 0,
        explanation: '',
      }));
    }
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">{existing ? 'Edit Question' : 'Add New Question'}</h1>
          <p className="page-subtitle">Create or update questions with four options, answer key, and explanation.</p>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/admin/question-bank')}>
          Back to Question Bank
        </button>
      </div>

      <div className="card" style={{ maxWidth: 820 }}>
        {error && <div className="alert alert-error" style={{ marginBottom: 14 }}>{error}</div>}
        {savedMsg && (
          <div className="alert alert-success" style={{ marginBottom: 14 }}>
            <CheckCircle2 size={17} /> {savedMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Topic</label>
              <select className="form-select" value={form.topicId} onChange={(e) => setForm({ ...form, topicId: e.target.value })}>
                {catTopics.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select className="form-select" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Question Type</label>
              <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="MCQ">MCQ</option>
                <option value="Output Prediction">Output Prediction</option>
                <option value="Find the Error">Find the Error</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Question Text</label>
            <textarea className="form-textarea" placeholder="Enter the question..." value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Code Snippet (Optional)</label>
            <textarea
              className="form-textarea"
              style={{ fontFamily: 'monospace' }}
              placeholder="Optional code block for Output Prediction / Find the Error questions"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            {form.options.map((opt, idx) => (
              <div className="form-group" key={idx}>
                <label className="form-label">Option {String.fromCharCode(65 + idx)}</label>
                <input
                  className="form-input"
                  placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label">Correct Answer</label>
            <select className="form-select" value={form.correctIndex} onChange={(e) => setForm({ ...form, correctIndex: Number(e.target.value) })}>
              <option value={0}>Option A</option>
              <option value={1}>Option B</option>
              <option value={2}>Option C</option>
              <option value={3}>Option D</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Answer Explanation</label>
            <textarea className="form-textarea" placeholder="Explain why this answer is correct..." value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} />
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={17} /> {existing ? 'Update Question' : 'Save Question'}
          </button>
        </form>
      </div>
    </div>
  );
}
