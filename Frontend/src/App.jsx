import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';

import StudentLayout from './layouts/StudentLayout/StudentLayout';
import AdminLayout from './layouts/AdminLayout/AdminLayout';

import Home from './pages/Home/Home';
import StudentLogin from './pages/Login/StudentLogin';
import AdminLogin from './pages/Login/AdminLogin';
import ForgotPassword from './pages/Login/ForgotPassword';
import Register from './pages/Register/Register';

import StudentDashboard from './pages/StudentDashboard/StudentDashboard';
import Categories from './pages/Categories/Categories';
import Topics from './pages/Topics/Topics';
import QuizGenerator from './pages/QuizGenerator/QuizGenerator';
import QuizPlay from './pages/QuizPlay/QuizPlay';
import QuizResult from './pages/QuizResult/QuizResult';
import DailyChallenge from './pages/DailyChallenge/DailyChallenge';
import Bookmarks from './pages/Bookmarks/Bookmarks';
import QuizHistory from './pages/QuizHistory/QuizHistory';
import Progress from './pages/Progress/Progress';
import QuestionSearch from './pages/QuestionSearch/QuestionSearch';
import ProfileSettings from './pages/Settings/ProfileSettings';
import CompanyPreparation from './pages/CompanyPreparation/CompanyPreparation';
import CompanyDetail from './pages/CompanyPreparation/CompanyDetail';
import MockPlacement from './pages/MockPlacement/MockPlacement';

import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import AdminCategories from './pages/AdminDashboard/AdminCategories';
import AdminTopics from './pages/AdminDashboard/AdminTopics';
import QuestionBank from './pages/QuestionManagement/QuestionBank';
import ManageQuestions from './pages/QuestionManagement/ManageQuestions';
import ReportedQuestions from './pages/QuestionManagement/ReportedQuestions';
import StudentManagement from './pages/StudentManagement/StudentManagement';
import AdminStatistics from './pages/AdminDashboard/AdminStatistics';
import AdminSettings from './pages/AdminDashboard/AdminSettings';

function ProtectedStudent({ children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  return children;
}

function ProtectedAdmin({ children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/admin/login" replace />;
  if (currentUser.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public & Auth Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<StudentLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/register" element={<Register />} />

          {/* Student Portal Routes */}
          <Route
            element={
              <ProtectedStudent>
                <StudentLayout />
              </ProtectedStudent>
            }
          >
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:categoryId" element={<Topics />} />
            <Route path="/quiz-generator" element={<QuizGenerator />} />
            <Route path="/quiz-play" element={<QuizPlay />} />
            <Route path="/quiz-result" element={<QuizResult />} />
            <Route path="/daily-challenge" element={<DailyChallenge />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/history" element={<QuizHistory />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/question-search" element={<QuestionSearch />} />
            <Route path="/companies" element={<CompanyPreparation />} />
            <Route path="/companies/:companyId" element={<CompanyDetail />} />
            <Route path="/mock-placement" element={<MockPlacement />} />
            <Route path="/settings" element={<ProfileSettings />} />
          </Route>

          {/* Admin Console Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedAdmin>
                <AdminLayout />
              </ProtectedAdmin>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="topics" element={<AdminTopics />} />
            <Route path="question-bank" element={<QuestionBank />} />
            <Route path="manage-questions" element={<ManageQuestions />} />
            <Route path="reported-questions" element={<ReportedQuestions />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="statistics" element={<AdminStatistics />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
