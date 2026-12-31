export function getPerformanceBand(percentage = 0) {
  if (percentage >= 85) return { label: 'Excellent', tone: 'success' };
  if (percentage >= 65) return { label: 'Good', tone: 'primary' };
  if (percentage >= 45) return { label: 'Needs Practice', tone: 'warning' };
  return { label: 'Focus Area', tone: 'danger' };
}

export function calculateAccuracy(correct = 0, incorrect = 0) {
  const attempted = correct + incorrect;
  if (attempted === 0) return 0;
  return Math.round((correct / attempted) * 100);
}

export function buildImprovementTip(percentage = 0, unanswered = 0) {
  if (unanswered > 0) {
    return `You left ${unanswered} question(s) unanswered. Pace yourself to attempt all questions.`;
  }
  if (percentage >= 85) return 'Strong accuracy! Try a harder difficulty or a full mock exam.';
  if (percentage >= 60) return 'Solid progress. Review explanations for incorrect items to push above 85%.';
  return 'Focus on fundamentals in this topic and revisit the bookmarked questions.';
}
