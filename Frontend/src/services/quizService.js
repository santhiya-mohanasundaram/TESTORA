export const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const uniqueById = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    if (!item || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

export const filterQuestions = (questions, { categoryId, topicId, difficulty, type } = {}) => {
  return questions.filter((q) => {
    if (q.status === 'rejected') return false;
    if (categoryId && categoryId !== 'all' && q.categoryId !== categoryId) return false;
    if (topicId && topicId !== 'all' && q.topicId !== topicId) return false;
    if (difficulty && difficulty !== 'all' && q.difficulty !== difficulty) return false;
    if (type && type !== 'all' && q.type !== type) return false;
    return true;
  });
};

export const generateCustomQuiz = (questions, settings) => {
  const matching = uniqueById(filterQuestions(questions, settings));
  const desired = Number(settings.count) || 10;
  const selected = shuffle(matching).slice(0, desired);
  return {
    selected,
    availableCount: matching.length,
  };
};

export const getTodayKey = (dateObj = new Date()) => {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const parseDayUtcMs = (dateKey) => {
  const [y, m, d] = dateKey.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

/**
 * Calculates the active consecutive-day streak strictly from completed challenge dates.
 * - First completed challenge today = 1 day
 * - Yesterday + today = 2 days
 * - Yesterday + 2 days ago + today = 3 days
 * - Missing a calendar day resets the active streak to 0
 */
export const calculateConsecutiveStreak = (history = [], referenceDateKey = getTodayKey()) => {
  if (!Array.isArray(history) || history.length === 0) return 0;

  const uniqueDates = Array.from(new Set(history.map((h) => h.date).filter(Boolean))).sort((a, b) =>
    b.localeCompare(a)
  );
  if (uniqueDates.length === 0) return 0;

  const ONE_DAY_MS = 86400000;
  const refMs = parseDayUtcMs(referenceDateKey);
  const latestMs = parseDayUtcMs(uniqueDates[0]);
  const gapFromToday = Math.round((refMs - latestMs) / ONE_DAY_MS);

  // If user missed yesterday AND hasn't completed today, active streak is reset to 0
  if (gapFromToday > 1) return 0;

  let streak = 1;
  for (let i = 1; i < uniqueDates.length; i += 1) {
    const prevMs = parseDayUtcMs(uniqueDates[i - 1]);
    const currMs = parseDayUtcMs(uniqueDates[i]);
    const diff = Math.round((prevMs - currMs) / ONE_DAY_MS);
    if (diff === 1) {
      streak += 1;
    } else if (diff > 1) {
      break;
    }
  }
  return streak;
};

// Deterministic pseudo-random based on date string for Question of the Day & Daily Challenge
const dateSeed = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 2147483647;
  }
  return hash;
};

export const getQuestionOfTheDay = (questions) => {
  const approved = questions.filter((q) => q.status !== 'rejected');
  if (!approved.length) return null;
  const idx = dateSeed(getTodayKey()) % approved.length;
  return approved[idx];
};

export const getDailyChallengeQuestions = (questions, count = 5, dateKey = getTodayKey()) => {
  const approved = uniqueById(questions.filter((q) => q.status !== 'rejected'));
  if (approved.length <= count) return approved;
  const start = dateSeed(`daily-${dateKey}`) % approved.length;
  const stride = 37; // coprime-like stride across 1,260 questions for diverse daily mix
  const picked = [];
  for (let i = 0; i < approved.length && picked.length < count; i += 1) {
    picked.push(approved[(start + i * stride) % approved.length]);
  }
  return uniqueById(picked).slice(0, count);
};

export const buildMockPlacementSections = (questions) => {
  const approved = uniqueById(questions.filter((q) => q.status !== 'rejected'));
  const pickFrom = (catIds, count, alreadyUsed) => {
    const primary = shuffle(approved.filter((q) => catIds.includes(q.categoryId) && !alreadyUsed.has(q.id)));
    const result = primary.slice(0, count);
    if (result.length < count) {
      const fallback = shuffle(approved.filter((q) => !alreadyUsed.has(q.id) && !result.some((r) => r.id === q.id)));
      result.push(...fallback.slice(0, count - result.length));
    }
    result.forEach((q) => alreadyUsed.add(q.id));
    return result;
  };

  const used = new Set();
  const sections = [
    { id: 'aptitude', label: 'Quantitative Aptitude', targetCount: 15, questions: pickFrom(['aptitude'], 15, used) },
    { id: 'reasoning', label: 'Logical Reasoning', targetCount: 10, questions: pickFrom(['reasoning'], 10, used) },
    { id: 'english', label: 'Verbal Ability', targetCount: 10, questions: pickFrom(['english'], 10, used) },
    { id: 'programming', label: 'Programming', targetCount: 15, questions: pickFrom(['programming'], 15, used) },
    { id: 'technical', label: 'Technical MCQ', targetCount: 10, questions: pickFrom(['core-cs', 'placement'], 10, used) },
  ];

  const allQuestions = sections.flatMap((s) =>
    s.questions.map((q) => ({ ...q, sectionId: s.id, sectionLabel: s.label }))
  );

  return { sections, allQuestions };
};
