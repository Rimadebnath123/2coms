import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const Topbar: React.FC = () => {
  const {
    currentUser,
    searchQuery,
    setSearchQuery,
    theme,
    toggleTheme,
    isSidebarOpen,
    toggleSidebar,
    notifications,
    dismissNotification,
    clearAllNotifications,
    currentUserRole,
    viewMode,
    setViewMode,
    logout,
  } = useApp();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogoClick = () => {
    toggleSidebar();
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isAdminMode = currentUserRole === 'admin' && viewMode === 'admin';

  const notifIconMap: Record<string, string> = {
    announcement: 'campaign',
    recognition: 'workspace_premium',
    event: 'event',
    system: 'info',
  };

  return (
    <nav className="flex justify-between items-center w-full px-6 h-16 z-50 sticky top-0 bg-white/80 dark:bg-gray-950/90 border-b border-gray-200/80 dark:border-gray-800/80 backdrop-blur-xl shadow-sm transition-all duration-200">
      {/* ── LEFT: Logo + Nav links ── */}
      <div className="flex items-center gap-6">
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-md transition-transform group-hover:scale-105 ${isAdminMode ? 'from-amber-500 to-orange-600' : 'from-indigo-500 to-violet-600'}`}>
            <span className="material-symbols-outlined text-white text-base">
              menu
            </span>
          </div>
          <span className="font-black text-lg text-gray-900 dark:text-white tracking-tight">
            2coms
          </span>
          {isAdminMode && (
            <span className="text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 px-1.5 py-0.5 rounded-md uppercase tracking-wider">
              Admin
            </span>
          )}
        </button>

        {/* Top nav links */}
        <div className="hidden md:flex gap-1 items-center">
          {isAdminMode ? (
            <>
              {[
                { to: '/admin', label: 'Dashboard' },
                { to: '/admin/content', label: 'Communications' },
                { to: '/admin/employees', label: 'Employees' },
                { to: '/admin/moderation', label: 'Moderation' },
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/admin'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 font-semibold'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/50'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </>
          ) : (
            <>
              {[
                { to: '/', label: 'Dashboard', end: true },
                { to: '/leadership', label: 'Updates', end: false },
                { to: '/recognition', label: 'Recognition', end: false },
                { to: '/people', label: 'People', end: false },
              ].map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 font-semibold'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/50'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </>
          )}
        </div>
      </div>

      {/* ── RIGHT: Actions ── */}
      <div className="flex items-center gap-2">
        {/* Search Bar */}
        <div className={`relative hidden lg:flex items-center transition-all duration-300 ${searchFocused ? 'w-72' : 'w-52'}`}>
          <span className="absolute left-3 material-symbols-outlined text-base text-gray-400 pointer-events-none">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search…"
            className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl pl-9 pr-4 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          )}
        </div>

        {/* Portal Switcher for Admins */}
        {currentUserRole === 'admin' && (
          <button
            onClick={() => {
              const next = viewMode === 'admin' ? 'employee' : 'admin';
              setViewMode(next);
              navigate(next === 'admin' ? '/admin' : '/');
            }}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              viewMode === 'admin'
                ? 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800 hover:bg-violet-100'
                : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100'
            }`}
          >
            <span className="material-symbols-outlined text-base">
              {viewMode === 'admin' ? 'person' : 'admin_panel_settings'}
            </span>
            {viewMode === 'admin' ? 'Employee View' : 'Admin View'}
          </button>
        )}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all cursor-pointer"
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          <span className="material-symbols-outlined text-base">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setShowNotifDropdown(!showNotifDropdown); setShowProfileMenu(false); }}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all cursor-pointer relative"
          >
            <span className="material-symbols-outlined text-base">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifDropdown && (
            <div className="absolute right-0 mt-2 w-88 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150" style={{ width: '340px' }}>
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-gray-900 dark:text-white">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold rounded-full">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={() => { clearAllNotifications(); setShowNotifDropdown(false); }}
                    className="text-xs text-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold cursor-pointer transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <div className="py-12 flex flex-col items-center text-gray-400 dark:text-gray-600">
                  <span className="material-symbols-outlined text-4xl mb-2">notifications_off</span>
                  <p className="text-sm font-medium">You're all caught up!</p>
                </div>
              ) : (
                <div className="max-h-72 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800/50">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                      <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center mt-0.5 ${
                        notif.type === 'announcement' ? 'bg-blue-100 dark:bg-blue-900/30' :
                        notif.type === 'recognition' ? 'bg-amber-100 dark:bg-amber-900/30' :
                        notif.type === 'event' ? 'bg-emerald-100 dark:bg-emerald-900/30' :
                        'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <span className={`material-symbols-outlined text-sm ${
                          notif.type === 'announcement' ? 'text-blue-500' :
                          notif.type === 'recognition' ? 'text-amber-500' :
                          notif.type === 'event' ? 'text-emerald-500' :
                          'text-gray-500'
                        }`}>
                          {notifIconMap[notif.type] || 'info'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">{notif.text}</p>
                        <span className="text-[10px] text-gray-400 dark:text-gray-600 mt-0.5 block">{notif.time}</span>
                      </div>
                      <button
                        onClick={() => dismissNotification(notif.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 dark:text-gray-600 hover:text-red-400 dark:hover:text-red-500 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifDropdown(false); }}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all cursor-pointer"
          >
            {currentUser.avatar ? (
              <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-full object-cover border border-gray-200 dark:border-gray-700" />
            ) : (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-xs font-bold flex items-center justify-center">
                {currentUser.initials}
              </div>
            )}
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 hidden sm:block max-w-[100px] truncate">
              {currentUser.name.split(' ')[0]}
            </span>
            <span className="material-symbols-outlined text-base text-gray-400">expand_more</span>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              {/* User info */}
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-sm font-bold text-gray-900 dark:text-white">{currentUser.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{currentUser.email}</p>
                <span className={`inline-flex mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase ${
                  currentUserRole === 'admin'
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                    : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                }`}>
                  {currentUserRole}
                </span>
              </div>
              <div className="py-1">
                <Link
                  to="/profile"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <span className="material-symbols-outlined text-base text-gray-400">account_circle</span>
                  View Profile
                </Link>
                <button
                  onClick={() => { logout(); setShowProfileMenu(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">logout</span>
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Topbar;
