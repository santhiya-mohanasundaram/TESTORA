import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  ListTree,
  Database,
  FilePlus2,
  Flag,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import '../Layout.css';

const adminNav = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/categories', label: 'Categories', icon: Layers },
  { to: '/admin/topics', label: 'Topics', icon: ListTree },
  { to: '/admin/question-bank', label: 'Question Bank', icon: Database },
  { to: '/admin/manage-questions', label: 'Manage Questions', icon: FilePlus2 },
  { to: '/admin/reported-questions', label: 'Reported Questions', icon: Flag },
  { to: '/admin/students', label: 'Student Management', icon: Users },
  { to: '/admin/statistics', label: 'Quiz Statistics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { currentUser, logout, theme, toggleTheme, reportedQuestions } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingReports = reportedQuestions.filter((r) => r.status === 'pending').length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark" style={{ background: 'linear-gradient(135deg, #1E1B4B, #4F46E5)' }}>
            T
          </div>
          <div style={{ flex: 1 }}>
            <div className="brand-name">TESTORA</div>
            <div className="brand-sub">Admin Console</div>
          </div>
          <button
            className="icon-btn mobile-menu-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Administration</div>
          {adminNav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={18} />
              <span style={{ flex: 1 }}>{label}</span>
              {label === 'Reported Questions' && pendingReports > 0 && (
                <span className="badge badge-danger" style={{ padding: '2px 7px' }}>
                  {pendingReports}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item" onClick={handleLogout} style={{ color: 'var(--danger)' }}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-btn mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <span className="badge badge-info">
              <ShieldCheck size={13} />
              Admin Role
            </span>
          </div>

          <div className="topbar-right">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <div className="user-pill">
              <div className="user-avatar" style={{ background: '#312E81' }}>
                A
              </div>
              <span>{currentUser?.name || 'Admin'}</span>
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
