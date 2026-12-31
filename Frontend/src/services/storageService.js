import { initialCategories } from '../data/categories';
import { initialTopics } from '../data/topics';
import { initialQuestions } from '../data/questions';

export const DATA_VERSION = '2.0-1200q';

export const STORAGE_KEYS = {
  dataVersion: 'testora_data_version',
  users: 'testora_users',
  currentUser: 'testora_current_user',
  categories: 'testora_categories',
  topics: 'testora_topics',
  questions: 'testora_questions',
  quizSettings: 'testora_quiz_settings',
  quizAttempts: 'testora_quiz_attempts',
  bookmarksByUser: 'testora_bookmarks_by_user',
  dailyByUser: 'testora_daily_by_user',
  reportedQuestions: 'testora_reported_questions',
  notifications: 'testora_notifications',
  theme: 'testora_theme',
  activeQuiz: 'testora_active_quiz',
};

const defaultUsers = [
  {
    id: 'admin-1',
    name: 'Testora Admin',
    email: 'admin@testora.com',
    password: 'admin123',
    role: 'admin',
    department: 'Platform Operations',
    joinedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'student-1',
    name: 'Aarav Sharma',
    email: 'aarav@student.com',
    password: 'password123',
    role: 'student',
    college: 'National Institute of Technology',
    branch: 'Computer Science',
    year: 'Final Year',
    joinedAt: '2026-02-14T10:30:00.000Z',
  },
  {
    id: 'student-2',
    name: 'Meera Nair',
    email: 'meera@student.com',
    password: 'password123',
    role: 'student',
    college: 'PSG College of Technology',
    branch: 'Information Technology',
    year: 'Third Year',
    joinedAt: '2026-03-02T14:15:00.000Z',
  },
];

const defaultNotifications = [
  {
    id: 'notif-1',
    title: 'Welcome to Testora',
    message: 'Practice Smarter. Perform Better. Explore 6 categories and 6 company placement tracks.',
    time: 'Today',
    read: false,
  },
];

export const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
};

export const removeStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore
  }
};

export const ensureSeedData = () => {
  const currentVersion = localStorage.getItem(STORAGE_KEYS.dataVersion);

  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    writeStorage(STORAGE_KEYS.users, defaultUsers);
  }
  if (!localStorage.getItem(STORAGE_KEYS.categories)) {
    writeStorage(STORAGE_KEYS.categories, initialCategories);
  }
  if (!localStorage.getItem(STORAGE_KEYS.topics)) {
    writeStorage(STORAGE_KEYS.topics, initialTopics);
  }
  // Upgrade question bank cleanly to the 1,200 unique verified dataset
  if (!localStorage.getItem(STORAGE_KEYS.questions) || currentVersion !== DATA_VERSION) {
    writeStorage(
      STORAGE_KEYS.questions,
      initialQuestions.map((q) => ({ ...q, status: 'approved' }))
    );
    localStorage.setItem(STORAGE_KEYS.dataVersion, DATA_VERSION);
  }
  if (!localStorage.getItem(STORAGE_KEYS.quizAttempts)) {
    writeStorage(STORAGE_KEYS.quizAttempts, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.bookmarksByUser)) {
    writeStorage(STORAGE_KEYS.bookmarksByUser, {});
  }
  if (!localStorage.getItem(STORAGE_KEYS.dailyByUser)) {
    writeStorage(STORAGE_KEYS.dailyByUser, {});
  }
  if (!localStorage.getItem(STORAGE_KEYS.reportedQuestions)) {
    writeStorage(STORAGE_KEYS.reportedQuestions, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.notifications)) {
    writeStorage(STORAGE_KEYS.notifications, defaultNotifications);
  }
  if (!localStorage.getItem(STORAGE_KEYS.quizSettings)) {
    writeStorage(STORAGE_KEYS.quizSettings, {
      defaultCount: 10,
      timerEnabled: true,
      secondsPerQuestion: 60,
    });
  }
};
