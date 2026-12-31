import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  SlidersHorizontal,
  Flame,
  Bookmark,
  History,
  TrendingUp,
  Building2,
  ClipboardCheck,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import '../Layout.css';

const navGroups = [
  {
    label: 'Practice',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/categories', label: 'Quiz Categories', icon: Layers },
      { to: '/quiz-generator', label: 'Custom Quiz', icon: SlidersHorizontal },
      { to: '/daily-challenge', label: 'Daily Challenge', icon: Flame },
    ],
  },
  {
    label: 'Placement',
    items: [
      { to: '/companies', label: 'Company Prep', icon: Building2 },
      { to: '/mock-placement', label: 'Mock Exam', icon: ClipboardCheck },
    ],
  },
  {
    label: 'Insights',
    items: [
      { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
      { to: '/history', label: 'Quiz History', icon: History },
      { to: '/progress', label: 'Progress & Analytics', icon: TrendingUp },
      { to: '/question-search', label: 'Question Bank', icon: Search },
      { to: '/settings', label: 'Profile Settings', icon: Settings },
    ],
  },
];

export default function StudentLayout() {
  const {
    currentUser,
    logout,
    theme,
    toggleTheme,
    notifications,
    markAllNotificationsRead,
    dailyChallenges,
  } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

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
          <div className="brand-mark">T</div>
          <div style={{ flex: 1 }}>
            <div className="brand-name">TESTORA</div>
            <div className="brand-sub">Student Portal</div>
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
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="nav-section-label">{group.label}</div>
              {group.items.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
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
            <span className="badge badge-primary">
              <Flame size={13} />
              {dailyChallenges?.streak || 0} Day Streak
            </span>
          </div>

          <div className="topbar-right">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <div style={{ position: 'relative' }}>
              <button
                className="icon-btn"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Notifications"
                style={{ position: 'relative' }}
              >
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 6,
                      right: 6,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--danger)',
                    }}
                  />
                )}
              </button>
              {notifOpen && (
                <div className="notif-popover">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <strong style={{ fontSize: '0.9rem' }}>Notifications</strong>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => markAllNotificationsRead()}
                    >
                      Mark all read
                    </button>
                  </div>
                  {notifications.slice(0, 4).map((n) => (
                    <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                      <div style={{ fontWeight: 600 }}>{n.title}</div>
                      <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{n.message}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="user-pill">
              <div className="user-avatar">
                {(currentUser?.name || 'S').charAt(0).toUpperCase()}
              </div>
              <span>{currentUser?.name?.split(' ')[0] || 'Student'}</span>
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
