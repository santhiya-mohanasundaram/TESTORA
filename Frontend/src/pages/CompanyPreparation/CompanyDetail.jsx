import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Building2, CheckCircle2, Info, Play } from 'lucide-react';
import { companies } from '../../data/companies';
import { useApp } from '../../context/AppContext';
import { shuffle, uniqueById } from '../../services/quizService';

const COUNTS = [5, 10, 20];
const DIFFICULTIES = ['all', 'Easy', 'Medium', 'Hard'];

export default function CompanyDetail() {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const { questions, startQuiz } = useApp();

  const company = companies.find((c) => c.id === companyId);

  const [selectedSectionId, setSelectedSectionId] = useState(company?.sections[0]?.id || 'quant');
  const [difficulty, setDifficulty] = useState('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [message, setMessage] = useState('');

  const companyQuestions = useMemo(
    () => questions.filter((q) => q.companyId === companyId && q.status !== 'rejected'),
    [questions, companyId]
  );

  const selectedSection = company?.sections.find((s) => s.id === selectedSectionId) || company?.sections[0];

  const matchingPool = useMemo(() => {
    return uniqueById(
      companyQuestions.filter((q) => {
        if (q.sectionId !== selectedSectionId) return false;
        if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
        return true;
      })
    );
  }, [companyQuestions, selectedSectionId, difficulty]);

  if (!company) {
    return (
      <div className="card empty-state">
        <h3>Company track not found</h3>
        <Link to="/companies" className="btn btn-primary btn-sm">Back to Companies</Link>
      </div>
    );
  }

  const handleStartTopicQuiz = () => {
    setMessage('');
    if (matchingPool.length === 0) {
      setMessage('No questions match the selected difficulty for this topic. Choose "All" difficulty.');
      return;
    }
    if (questionCount > matchingPool.length) {
      setMessage(
        `Only ${matchingPool.length} ${difficulty === 'all' ? '' : difficulty + ' '}questions are available in ${selectedSection.name}. Please choose a smaller count or select "All" difficulty.`
      );
      return;
    }

    const picked = shuffle(matchingPool).slice(0, questionCount);
    startQuiz({
      title: `${company.name} – ${selectedSection.name}`,
      categoryId: selectedSection.categoryId,
      topicId: `${company.id}-${selectedSection.id}`,
      mode: 'company',
      questions: picked,
      timerEnabled: true,
      durationSec: picked.length * 60,
    });
    navigate('/quiz-play');
  };

  return (
    <div className="animate-in">
      <Link
        to="/companies"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 14 }}
      >
        <ArrowLeft size={16} /> Back to Company Preparation
      </Link>

      <div className="card" style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: company.bgColor,
              color: company.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Building2 size={28} />
          </div>
          <div>
            <h1 className="page-title">{company.name} Placement Preparation</h1>
            <p className="page-subtitle">
              {company.fullName} • {company.badge} • {companyQuestions.length} unique practice questions
            </p>
          </div>
        </div>
      </div>

      <div className="alert alert-warning" style={{ marginBottom: 20 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          <strong>Original Practice Material:</strong> These questions are modeled on publicly known {company.name} preparation patterns and are <strong>not</strong> actual or guaranteed company examination questions.
        </span>
      </div>

      {/* 5 Preparation Section Cards */}
      <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12 }}>
        Select One of 5 Preparation Topics
      </h2>
      <div className="grid-5" style={{ marginBottom: 22 }}>
        {company.sections.map((sec) => {
          const secTotal = companyQuestions.filter((q) => q.sectionId === sec.id).length;
          const active = sec.id === selectedSectionId;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                setSelectedSectionId(sec.id);
                setMessage('');
              }}
              className="card"
              style={{
                textAlign: 'left',
                border: active ? '2px solid var(--primary)' : '1px solid var(--border)',
                background: active ? 'var(--primary-soft)' : 'var(--surface)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.94rem', color: active ? 'var(--primary)' : 'var(--text)' }}>
                {sec.name}
              </div>
              <span className={`badge ${active ? 'badge-primary' : 'badge-neutral'}`} style={{ alignSelf: 'flex-start' }}>
                {secTotal} Questions
              </span>
            </button>
          );
        })}
      </div>

      {/* Topic-wise Quiz Generator Card */}
      <div className="grid-2" style={{ alignItems: 'start', marginBottom: 22 }}>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 6 }}>
            Generate {company.name} Topic Quiz
          </h3>
          <p className="page-subtitle" style={{ marginBottom: 16 }}>
            Selected Company: <strong>{company.name}</strong> • Selected Topic: <strong>{selectedSection?.name}</strong>
          </p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
            <span className="badge badge-success">
              {matchingPool.length} Available Questions
            </span>
            <span className="badge badge-info">No Duplicates</span>
            <span className="badge badge-neutral">Randomized</span>
          </div>

          <div className="form-group">
            <label className="form-label">Difficulty Level</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`btn btn-sm ${difficulty === d ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => {
                    setDifficulty(d);
                    setMessage('');
                  }}
                >
                  {d === 'all' ? 'All Levels' : d}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Number of Questions</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {COUNTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`btn btn-sm ${questionCount === c ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => {
                    setQuestionCount(c);
                    setMessage('');
                  }}
                >
                  {c} Questions
                </button>
              ))}
            </div>
          </div>

          {message && (
            <div className="alert alert-warning" style={{ marginBottom: 16 }}>
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{message}</span>
            </div>
          )}

          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handleStartTopicQuiz}>
            <Play size={17} />
            Start {company.name} {selectedSection?.name} Quiz
          </button>
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 12 }}>
            Preparation Tips for {company.name}
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 14 }}>
            {selectedSection?.description}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {company.tips.map((tip) => (
              <div key={tip} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={17} color="var(--success)" style={{ flexShrink: 0 }} />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
