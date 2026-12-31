export const evaluateQuiz = ({ questions, answers, timeTakenSec, sections }) => {
  const totalQuestions = questions.length;
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  const review = questions.map((q, index) => {
    const selectedIndex = answers[q.id];
    const hasAnswer = selectedIndex !== undefined && selectedIndex !== null;
    const isCorrect = hasAnswer && selectedIndex === q.correctIndex;

    if (!hasAnswer) unanswered += 1;
    else if (isCorrect) correct += 1;
    else incorrect += 1;

    return {
      index,
      question: q,
      selectedIndex: hasAnswer ? selectedIndex : null,
      isCorrect,
      status: !hasAnswer ? 'unanswered' : isCorrect ? 'correct' : 'incorrect',
    };
  });

  const attempted = correct + incorrect;
  const percentage = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  let sectionBreakdown = [];
  if (sections && sections.length > 0) {
    sectionBreakdown = sections.map((sec) => {
      const items = review.filter((r) => r.question.sectionId === sec.id);
      const secCorrect = items.filter((r) => r.status === 'correct').length;
      const secIncorrect = items.filter((r) => r.status === 'incorrect').length;
      const secUnanswered = items.filter((r) => r.status === 'unanswered').length;
      const secAttempted = secCorrect + secIncorrect;
      return {
        id: sec.id,
        label: sec.label,
        total: items.length,
        correct: secCorrect,
        incorrect: secIncorrect,
        unanswered: secUnanswered,
        accuracy: secAttempted > 0 ? Math.round((secCorrect / secAttempted) * 100) : 0,
        percentage: items.length > 0 ? Math.round((secCorrect / items.length) * 100) : 0,
      };
    });
  }

  return {
    totalQuestions,
    correct,
    incorrect,
    unanswered,
    score: correct,
    percentage,
    accuracy,
    timeTakenSec: Math.max(1, Math.round(timeTakenSec || 0)),
    review,
    sectionBreakdown,
  };
};

export const formatDuration = (seconds = 0) => {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${rem}s`;
  if (mins > 0) return `${mins}m ${rem}s`;
  return `${rem}s`;
};

export const formatTimerClock = (seconds = 0) => {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
};

export const computeStudentStats = (attempts, categories) => {
  const totalQuizzes = attempts.length;
  const totalQuestions = attempts.reduce((acc, a) => acc + (a.totalQuestions || 0), 0);
  const totalCorrect = attempts.reduce((acc, a) => acc + (a.correct || 0), 0);
  const totalTimeSec = attempts.reduce((acc, a) => acc + (a.timeTakenSec || 0), 0);
  const avgScore =
    totalQuizzes > 0
      ? Math.round(attempts.reduce((acc, a) => acc + (a.percentage || 0), 0) / totalQuizzes)
      : 0;
  const avgAccuracy =
    totalQuizzes > 0
      ? Math.round(attempts.reduce((acc, a) => acc + (a.accuracy || 0), 0) / totalQuizzes)
      : 0;

  // Category-wise aggregation
  const catMap = {};
  categories.forEach((cat) => {
    catMap[cat.id] = {
      id: cat.id,
      name: cat.shortName || cat.name,
      fullName: cat.name,
      color: cat.color,
      attempts: 0,
      questions: 0,
      correct: 0,
      accuracy: 0,
    };
  });

  attempts.forEach((a) => {
    if (a.categoryId && catMap[a.categoryId]) {
      catMap[a.categoryId].attempts += 1;
      catMap[a.categoryId].questions += a.totalQuestions || 0;
      catMap[a.categoryId].correct += a.correct || 0;
    }
  });

  const categoryStats = Object.values(catMap).map((c) => ({
    ...c,
    accuracy: c.questions > 0 ? Math.round((c.correct / c.questions) * 100) : 0,
  }));

  const attemptedCats = categoryStats.filter((c) => c.attempts > 0);
  const weakTopics = attemptedCats.filter((c) => c.accuracy < 60).sort((a, b) => a.accuracy - b.accuracy);
  const strongTopics = attemptedCats.filter((c) => c.accuracy >= 75).sort((a, b) => b.accuracy - a.accuracy);

  const recommendations = [];
  weakTopics.forEach((c) => {
    recommendations.push({
      categoryId: c.id,
      title: `Strengthen ${c.fullName}`,
      reason: `Your current accuracy is ${c.accuracy}%. Practice 10 targeted questions to raise it above 75%.`,
      priority: 'high',
    });
  });

  if (recommendations.length === 0) {
    const unattempted = categoryStats.filter((c) => c.attempts === 0);
    unattempted.slice(0, 2).forEach((c) => {
      recommendations.push({
        categoryId: c.id,
        title: `Explore ${c.fullName}`,
        reason: `You have not practiced this category yet. Take a quick 5-question warm-up quiz.`,
        priority: 'medium',
      });
    });
  }

  return {
    totalQuizzes,
    totalQuestions,
    totalCorrect,
    totalTimeSec,
    avgScore,
    avgAccuracy,
    categoryStats,
    weakTopics,
    strongTopics,
    recommendations,
  };
};

export const computeAchievements = (attempts, dailyChallenges, bookmarks) => {
  const count = attempts.length;
  const perfect = attempts.some((a) => a.percentage === 100);
  const mockDone = attempts.some((a) => a.mode === 'mock');
  const streak = dailyChallenges?.streak || 0;

  return [
    {
      id: 'first-quiz',
      title: 'First Step',
      desc: 'Complete your first quiz on Testora',
      unlocked: count >= 1,
    },
    {
      id: 'quiz-5',
      title: 'Consistent Learner',
      desc: 'Attempt 5 or more quizzes',
      unlocked: count >= 5,
    },
    {
      id: 'perfect-score',
      title: 'Perfectionist',
      desc: 'Score 100% in any quiz',
      unlocked: perfect,
    },
    {
      id: 'streak-3',
      title: 'On Fire',
      desc: 'Reach a 3-day learning streak',
      unlocked: streak >= 3,
    },
    {
      id: 'mock-hero',
      title: 'Placement Ready',
      desc: 'Complete a full Mock Placement Exam',
      unlocked: mockDone,
    },
    {
      id: 'collector',
      title: 'Smart Collector',
      desc: 'Bookmark 3 or more questions for revision',
      unlocked: (bookmarks?.length || 0) >= 3,
    },
  ];
};
