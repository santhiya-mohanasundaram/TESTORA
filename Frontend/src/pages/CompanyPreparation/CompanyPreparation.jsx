import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Info } from 'lucide-react';
import { companies } from '../../data/companies';
import { useApp } from '../../context/AppContext';

export default function CompanyPreparation() {
  const { questions } = useApp();

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Company-Wise Placement Preparation</h1>
          <p className="page-subtitle">
            Dedicated company-specific practice sets organized across 5 core placement sections.
          </p>
        </div>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 22 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          <strong>Practice Material Disclaimer:</strong> All questions are original practice questions modeled on publicly known preparation patterns. They are <strong>not</strong> actual or guaranteed company examination questions.
        </span>
      </div>

      <div className="grid-3">
        {companies.map((company) => {
          const totalCount = questions.filter(
            (q) => q.companyId === company.id && q.status !== 'rejected'
          ).length;

          return (
            <div key={company.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: company.bgColor,
                    color: company.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Building2 size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem' }}>{company.name}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{company.fullName}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <span className="badge badge-primary">{company.badge}</span>
                <span className="badge badge-neutral">5 Topics</span>
                <span className="badge badge-success">{totalCount} Questions</span>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', flex: 1, marginBottom: 18 }}>
                {company.description}
              </p>

              <Link to={`/companies/${company.id}`} className="btn btn-primary btn-sm">
                Open {company.name} Preparation
                <ArrowRight size={14} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
