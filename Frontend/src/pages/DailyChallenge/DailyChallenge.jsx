import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle2, Flame, Play, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getDailyChallengeQuestions, getTodayKey } from '../../services/quizService';

export default function DailyChallenge() {
  const { questions, dailyChallenges, startQuiz } = useApp();
  const navigate = useNavigate();

  const todayKey = getTodayKey();
  const todayEntry = dailyChallenges?.history?.find((h) => h.date === todayKey);
  const dailyQs = useMemo(() => getDailyChallengeQuestions(questions, 5), [questions]);

  const handleStart = () => {
    startQuiz({
      title: `Daily Challenge (${todayKey})`,
      categoryId: 'all',
      topicId: 'daily',
      mode: 'daily',
      questions: dailyQs,
      timerEnabled: true,
      durationSec: 5 * 60,
    });
    navigate('/quiz-play');
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Daily Quiz Challenge</h1>
          <p className="page-subtitle">Complete today’s 5-question sprint to earn points and maintain your streak.</p>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 22 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Current Streak</span>
            <Flame size={19} color="var(--warning)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{dailyChallenges?.streak || 0} Days</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Daily Points Earned</span>
            <Trophy size={19} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{dailyChallenges?.totalPoints || 0} pts</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Today’s Status</span>
            <Calendar size={19} color="var(--info)" />
          </div>
          <div style={{ marginTop: 4 }}>
            <span className={`badge ${todayEntry ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
              {todayEntry ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>
      </div>

      <div
        className="card"
        style={{
          marginBottom: 22,
          background: 'linear-gradient(135deg, #6D28D9, #4F46E5)',
          color: '#FFFFFF',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 10 }}>
            {todayKey}
          </span>
          <h2 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: 6 }}>
            {todayEntry ? 'You completed today’s challenge!' : 'Today’s 5-Question Mixed Challenge'}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.86)', fontSize: '0.92rem' }}>
            {todayEntry
              ? `Score: ${todayEntry.score}/${todayEntry.total} (+${todayEntry.points} pts). You can still replay it for practice!`
              : 'Earn 10 points per correct answer. Timer: 5 minutes.'}
          </p>
        </div>
        <button className="btn btn-lg" style={{ background: '#FFFFFF', color: '#5B21B6' }} onClick={handleStart}>
          <Play size={17} />
          {todayEntry ? 'Practice Again' : 'Start Challenge'}
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Previous Challenge History</h3>
        </div>
        {(dailyChallenges?.history || []).length === 0 ? (
          <div className="empty-state">
            <p>No daily challenges completed yet.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Points</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {dailyChallenges.history.map((h) => (
                  <tr key={h.date}>
                    <td style={{ fontWeight: 600 }}>{h.date}</td>
                    <td>{h.score} / {h.total}</td>
                    <td><span className="badge badge-primary">+{h.points} pts</span></td>
                    <td>
                      <span className="badge badge-success">
                        <CheckCircle2 size={13} /> Completed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
