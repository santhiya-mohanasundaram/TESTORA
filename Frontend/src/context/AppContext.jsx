import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  STORAGE_KEYS,
  ensureSeedData,
  readStorage,
  writeStorage,
  removeStorage,
} from '../services/storageService';
import { getTodayKey } from '../services/quizService';

const AppContext = createContext(null);

const EMPTY_DAILY = { history: [], totalPoints: 0, streak: 0 };

export const AppProvider = ({ children }) => {
  ensureSeedData();

  const [theme, setTheme] = useState(() => readStorage(STORAGE_KEYS.theme, 'light'));
  const [users, setUsers] = useState(() => readStorage(STORAGE_KEYS.users, []));
  const [currentUser, setCurrentUser] = useState(() => readStorage(STORAGE_KEYS.currentUser, null));
  const [categories, setCategories] = useState(() => readStorage(STORAGE_KEYS.categories, []));
  const [topics, setTopics] = useState(() => readStorage(STORAGE_KEYS.topics, []));
  const [questions, setQuestions] = useState(() => readStorage(STORAGE_KEYS.questions, []));
  const [quizAttempts, setQuizAttempts] = useState(() => readStorage(STORAGE_KEYS.quizAttempts, []));
  const [bookmarksByUser, setBookmarksByUser] = useState(() =>
    readStorage(STORAGE_KEYS.bookmarksByUser, {})
  );
  const [dailyByUser, setDailyByUser] = useState(() =>
    readStorage(STORAGE_KEYS.dailyByUser, {})
  );
  const [reportedQuestions, setReportedQuestions] = useState(() =>
    readStorage(STORAGE_KEYS.reportedQuestions, [])
  );
  const [notifications, setNotifications] = useState(() =>
    readStorage(STORAGE_KEYS.notifications, [])
  );
  const [activeQuiz, setActiveQuiz] = useState(() => readStorage(STORAGE_KEYS.activeQuiz, null));
  const [lastResult, setLastResult] = useState(null);
  const [quizSettings, setQuizSettings] = useState(() =>
    readStorage(STORAGE_KEYS.quizSettings, { defaultCount: 10, timerEnabled: true, secondsPerQuestion: 60 })
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => writeStorage(STORAGE_KEYS.topics, topics), [topics]);
  useEffect(() => writeStorage(STORAGE_KEYS.questions, questions), [questions]);
  useEffect(() => writeStorage(STORAGE_KEYS.quizAttempts, quizAttempts), [quizAttempts]);
  useEffect(() => writeStorage(STORAGE_KEYS.bookmarksByUser, bookmarksByUser), [bookmarksByUser]);
  useEffect(() => writeStorage(STORAGE_KEYS.dailyByUser, dailyByUser), [dailyByUser]);
  useEffect(() => writeStorage(STORAGE_KEYS.reportedQuestions, reportedQuestions), [reportedQuestions]);
  useEffect(() => writeStorage(STORAGE_KEYS.notifications, notifications), [notifications]);
  useEffect(() => writeStorage(STORAGE_KEYS.quizSettings, quizSettings), [quizSettings]);

  useEffect(() => {
    if (currentUser) writeStorage(STORAGE_KEYS.currentUser, currentUser);
    else removeStorage(STORAGE_KEYS.currentUser);
  }, [currentUser]);

  useEffect(() => {
    if (activeQuiz) writeStorage(STORAGE_KEYS.activeQuiz, activeQuiz);
    else removeStorage(STORAGE_KEYS.activeQuiz);
  }, [activeQuiz]);

  const userId = currentUser?.id || null;

  // Strictly isolated per-user bookmarks & daily challenges (new students always start at 0!)
  const bookmarks = useMemo(
    () => (userId ? bookmarksByUser[userId] || [] : []),
    [userId, bookmarksByUser]
  );

  const dailyChallenges = useMemo(
    () => (userId ? dailyByUser[userId] || EMPTY_DAILY : EMPTY_DAILY),
    [userId, dailyByUser]
  );

  const studentAttempts = useMemo(
    () => (userId ? quizAttempts.filter((a) => a.userId === userId) : []),
    [userId, quizAttempts]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const login = useCallback(
    ({ email, password, role }) => {
      const normalized = email.trim().toLowerCase();
      const found = users.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password && u.role === role
      );
      if (!found) {
        return {
          ok: false,
          error:
            role === 'admin'
              ? 'Invalid admin email or password.'
              : 'Invalid student email or password.',
        };
      }
      setCurrentUser(found);
      return { ok: true, user: found };
    },
    [users]
  );

  const registerStudent = useCallback(
    ({ name, email, password, college, branch, year }) => {
      const normalized = email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newUser = {
        id: `student-${Date.now()}`,
        name: name.trim(),
        email: normalized,
        password,
        role: 'student',
        college: college?.trim() || 'Not specified',
        branch: branch?.trim() || 'Computer Science',
        year: year || 'Final Year',
        joinedAt: new Date().toISOString(),
      };
      setUsers((prev) => [newUser, ...prev]);
      // Ensure explicitly zeroed per-user records
      setBookmarksByUser((prev) => ({ ...prev, [newUser.id]: [] }));
      setDailyByUser((prev) => ({ ...prev, [newUser.id]: { history: [], totalPoints: 0, streak: 0 } }));
      setCurrentUser(newUser);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: 'Account Created',
          message: `Welcome to Testora, ${newUser.name}! Your progress starts fresh at 0%.`,
          time: 'Just now',
          read: false,
        },
        ...prev,
      ]);
      return { ok: true, user: newUser };
    },
    [users]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    setActiveQuiz(null);
    setLastResult(null);
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      if (!currentUser) return;
      const updated = { ...currentUser, ...updates };
      setCurrentUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    },
    [currentUser]
  );

  const startQuiz = useCallback((quizConfig) => {
    const payload = { ...quizConfig, startedAt: Date.now() };
    setActiveQuiz(payload);
    return payload;
  }, []);

  const clearActiveQuiz = useCallback(() => setActiveQuiz(null), []);

  const saveAttempt = useCallback(
    (attempt, evaluationResult) => {
      const uid = currentUser?.id || 'guest';
      const fullAttempt = {
        ...attempt,
        id: `att-${Date.now()}`,
        userId: uid,
        date: new Date().toISOString(),
      };
      setQuizAttempts((prev) => [fullAttempt, ...prev]);
      setLastResult({ attempt: fullAttempt, evaluation: evaluationResult });

      if (attempt.mode === 'daily' && uid !== 'guest') {
        const today = getTodayKey();
        const points = attempt.correct * 10;
        setDailyByUser((prev) => {
          const cur = prev[uid] || { history: [], totalPoints: 0, streak: 0 };
          if (cur.history.some((h) => h.date === today)) return prev;
          const yesterdayDate = new Date();
          yesterdayDate.setDate(yesterdayDate.getDate() - 1);
          const yKey = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;
          const hadYesterday = cur.history.some((h) => h.date === yKey);
          const newStreak = hadYesterday ? (cur.streak || 0) + 1 : 1;
          return {
            ...prev,
            [uid]: {
              history: [
                { date: today, score: attempt.correct, total: attempt.totalQuestions, points, completedAt: fullAttempt.date },
                ...cur.history,
              ],
              totalPoints: (cur.totalPoints || 0) + points,
              streak: newStreak,
            },
          };
        });
      }

      setActiveQuiz(null);
      return fullAttempt;
    },
    [currentUser]
  );

  const toggleBookmark = useCallback(
    (questionId) => {
      if (!userId) return;
      setBookmarksByUser((prev) => {
        const list = prev[userId] || [];
        const updated = list.includes(questionId)
          ? list.filter((id) => id !== questionId)
          : [...list, questionId];
        return { ...prev, [userId]: updated };
      });
    },
    [userId]
  );

  const reportQuestion = useCallback(
    (questionId, reason) => {
      const report = {
        id: `rep-${Date.now()}`,
        questionId,
        reportedBy: currentUser?.email || 'student',
        reason: reason.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      setReportedQuestions((prev) => [report, ...prev]);
      return report;
    },
    [currentUser]
  );

  const updateReportStatus = useCallback((reportId, status) => {
    setReportedQuestions((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
  }, []);

  const deleteReport = useCallback((reportId) => {
    setReportedQuestions((prev) => prev.filter((r) => r.id !== reportId));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // Admin CRUD
  const addCategory = useCallback((cat) => {
    const newCat = { ...cat, id: cat.id || `cat-${Date.now()}` };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  }, []);
  const updateCategory = useCallback((id, updates) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }, []);
  const deleteCategory = useCallback((id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setTopics((prev) => prev.filter((t) => t.categoryId !== id));
    setQuestions((prev) => prev.filter((q) => q.categoryId !== id));
  }, []);

  const addTopic = useCallback((topic) => {
    const newTopic = { ...topic, id: topic.id || `topic-${Date.now()}` };
    setTopics((prev) => [...prev, newTopic]);
    return newTopic;
  }, []);
  const updateTopic = useCallback((id, updates) => {
    setTopics((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, []);
  const deleteTopic = useCallback((id) => {
    setTopics((prev) => prev.filter((t) => t.id !== id));
    setQuestions((prev) => prev.filter((q) => q.topicId !== id));
  }, []);

  const addQuestion = useCallback((question) => {
    const newQ = { ...question, id: `q-${Date.now()}`, status: question.status || 'approved' };
    setQuestions((prev) => [newQ, ...prev]);
    return newQ;
  }, []);
  const updateQuestion = useCallback((id, updates) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  }, []);
  const deleteQuestion = useCallback((id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    setBookmarksByUser((prev) => {
      const next = {};
      Object.entries(prev).forEach(([uid, list]) => {
        next[uid] = list.filter((bId) => bId !== id);
      });
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        users,
        currentUser,
        login,
        registerStudent,
        logout,
        updateProfile,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        topics,
        addTopic,
        updateTopic,
        deleteTopic,
        questions,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        quizAttempts,
        studentAttempts,
        saveAttempt,
        activeQuiz,
        startQuiz,
        clearActiveQuiz,
        lastResult,
        setLastResult,
        bookmarks,
        toggleBookmark,
        dailyChallenges,
        reportedQuestions,
        reportQuestion,
        updateReportStatus,
        deleteReport,
        notifications,
        markAllNotificationsRead,
        quizSettings,
        setQuizSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
