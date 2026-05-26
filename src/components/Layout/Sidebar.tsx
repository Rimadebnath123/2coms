import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const Sidebar: React.FC = () => {
  const { currentUser, currentUserRole, viewMode, setViewMode, logout, theme, isSidebarOpen } = useApp();
  const navigate = useNavigate();

  const employeeNavItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: 'dashboard',
      gradient: 'from-violet-500 to-indigo-600',
      lightBg: 'bg-violet-100 dark:bg-violet-900/30',
      textColor: 'text-violet-600 dark:text-violet-300',
    },
    {
      name: 'Leadership & Updates',
      path: '/leadership',
      icon: 'campaign',
      gradient: 'from-blue-500 to-cyan-500',
      lightBg: 'bg-blue-100 dark:bg-blue-900/30',
      textColor: 'text-blue-600 dark:text-blue-300',
    },
    {
      name: 'Recognition Hub',
      path: '/recognition',
      icon: 'workspace_premium',
      gradient: 'from-amber-500 to-orange-500',
      lightBg: 'bg-amber-100 dark:bg-amber-900/30',
      textColor: 'text-amber-600 dark:text-amber-300',
    },
    {
      name: 'People Directory',
      path: '/people',
      icon: 'groups',
      gradient: 'from-emerald-500 to-teal-500',
      lightBg: 'bg-emerald-100 dark:bg-emerald-900/30',
      textColor: 'text-emerald-600 dark:text-emerald-300',
    },
    {
      name: 'Knowledge Hub',
      path: '/knowledge',
      icon: 'hub',
      gradient: 'from-fuchsia-500 to-pink-500',
      lightBg: 'bg-fuchsia-100 dark:bg-fuchsia-900/30',
      textColor: 'text-fuchsia-600 dark:text-fuchsia-300',
    },
    {
      name: 'Gallery',
      path: '/gallery',
      icon: 'gallery_thumbnail',
      gradient: 'from-rose-500 to-pink-500',
      lightBg: 'bg-rose-100 dark:bg-rose-900/30',
      textColor: 'text-rose-600 dark:text-rose-300',
    },
    {
      name: 'My Profile',
      path: '/profile',
      icon: 'account_circle',
      gradient: 'from-sky-500 to-blue-600',
      lightBg: 'bg-sky-100 dark:bg-sky-900/30',
      textColor: 'text-sky-600 dark:text-sky-300',
    },
  ];

  const adminNavItems = [
    {
      name: 'Admin Dashboard',
      path: '/admin',
      icon: 'dashboard',
      gradient: 'from-violet-600 to-indigo-700',
      lightBg: 'bg-violet-100 dark:bg-violet-900/30',
      textColor: 'text-violet-600 dark:text-violet-300',
    },
    {
      name: 'Employee Management',
      path: '/admin/employees',
      icon: 'manage_accounts',
      gradient: 'from-blue-500 to-cyan-500',
      lightBg: 'bg-blue-100 dark:bg-blue-900/30',
      textColor: 'text-blue-600 dark:text-blue-300',
    },
    {
      name: 'Content & Announcements',
      path: '/admin/content',
      icon: 'campaign',
      gradient: 'from-amber-500 to-orange-500',
      lightBg: 'bg-amber-100 dark:bg-amber-900/30',
      textColor: 'text-amber-600 dark:text-amber-300',
    },
    {
      name: 'Moderation Centre',
      path: '/admin/moderation',
      icon: 'gavel',
      gradient: 'from-red-500 to-rose-600',
      lightBg: 'bg-red-100 dark:bg-red-900/30',
      textColor: 'text-red-600 dark:text-red-300',
    },
    {
      name: 'Engagement & Analysis',
      path: '/admin/engagement',
      icon: 'analytics',
      gradient: 'from-emerald-500 to-teal-500',
      lightBg: 'bg-emerald-100 dark:bg-emerald-900/30',
      textColor: 'text-emerald-600 dark:text-emerald-300',
    },
    {
      name: 'Media & Knowledge',
      path: '/admin/media-knowledge',
      icon: 'library_books',
      gradient: 'from-fuchsia-500 to-purple-600',
      lightBg: 'bg-fuchsia-100 dark:bg-fuchsia-900/30',
      textColor: 'text-fuchsia-600 dark:text-fuchsia-300',
    },
  ];

  const navItems = currentUserRole === 'admin' && viewMode === 'admin' ? adminNavItems : employeeNavItems;
  const isAdminMode = currentUserRole === 'admin' && viewMode === 'admin';

  return (
    <aside className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-64 flex flex-col z-40 overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      {/* ── Vibrant gradient background ── */}
      <div className={`absolute inset-0 transition-colors duration-200 ${
        theme === 'dark'
          ? (isAdminMode
              ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-gray-950'
              : 'bg-gradient-to-b from-indigo-950 via-violet-950 to-slate-950')
          : (isAdminMode
              ? 'bg-gradient-to-b from-amber-50/95 via-orange-50/90 to-yellow-50/95 border-r border-amber-200/50'
              : 'bg-gradient-to-b from-indigo-50/95 via-violet-50/90 to-slate-50/95 border-r border-indigo-100/50')
      }`} />

      {/* Decorative blobs */}
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 ${
        theme === 'dark' ? (isAdminMode ? 'bg-amber-500' : 'bg-violet-500') : (isAdminMode ? 'bg-amber-300' : 'bg-violet-300')
      }`} />
      <div className={`absolute bottom-20 left-0 w-24 h-24 rounded-full blur-3xl opacity-15 ${
        theme === 'dark' ? (isAdminMode ? 'bg-orange-500' : 'bg-indigo-400') : (isAdminMode ? 'bg-orange-300' : 'bg-indigo-300')
      }`} />

      {/* ── Content wrapper ── */}
      <div className="relative z-10 flex flex-col h-full">

        {/* Header */}
        <div className={`px-4 pt-5 pb-4 border-b transition-colors duration-200 ${theme === 'dark' ? 'border-white/10' : 'border-slate-200/60'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg shadow-black/10 flex-shrink-0 ${isAdminMode ? 'from-amber-400 to-orange-600' : 'from-violet-400 to-indigo-600'}`}>
              <span className="material-symbols-outlined text-white text-xl">
                {isAdminMode ? 'admin_panel_settings' : 'corporate_fare'}
              </span>
            </div>
            <div>
              <h2 className={`font-black text-base leading-tight transition-colors duration-200 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>2coms</h2>
              <p className={`text-[10px] font-medium transition-colors duration-200 ${theme === 'dark' ? 'text-white/40' : 'text-slate-400'}`}>Corporate Intranet</p>
            </div>
          </div>

          {/* User card */}
          <div className={`flex items-center gap-2.5 border rounded-xl px-3 py-2.5 backdrop-blur-sm transition-colors duration-200 ${
            theme === 'dark'
              ? 'bg-white/8 border-white/10'
              : 'bg-white/70 border-indigo-100/80 shadow-sm'
          }`}>
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-white/20 flex-shrink-0"
              />
            ) : (
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-black flex-shrink-0 ${isAdminMode ? 'from-amber-400 to-orange-500' : 'from-violet-400 to-indigo-500'}`}>
                {currentUser.initials}
              </div>
            )}
            <div className="overflow-hidden">
              <p className={`text-xs font-bold truncate leading-tight transition-colors duration-200 ${theme === 'dark' ? 'text-white' : 'text-slate-850'}`}>{currentUser.name}</p>
              <p className={`text-[10px] truncate transition-colors duration-200 ${theme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>{currentUser.role}</p>
            </div>
            <span className={`ml-auto text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider flex-shrink-0 transition-colors duration-200 ${
              theme === 'dark'
                ? (isAdminMode ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-violet-500/20 text-violet-300 border border-violet-500/30')
                : (isAdminMode ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-violet-100 text-violet-850 border border-violet-200')
            }`}>
              {isAdminMode ? 'Admin' : 'Staff'}
            </span>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
          <p className={`text-[9px] font-black uppercase tracking-[0.18em] px-2 mb-3 transition-colors duration-200 ${theme === 'dark' ? 'text-white/25' : 'text-slate-400'}`}>
            {isAdminMode ? 'Administration' : 'Main Menu'}
          </p>

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/' || item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group relative overflow-hidden ${
                  isActive
                    ? (theme === 'dark' ? 'bg-white/15 shadow-lg' : 'bg-white/80 shadow-md border border-indigo-100/40')
                    : (theme === 'dark' ? 'hover:bg-white/8' : 'hover:bg-white/60')
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active background glow */}
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-10 rounded-xl`} />
                  )}

                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-150 relative z-10 ${
                    isActive
                      ? `bg-gradient-to-br ${item.gradient} shadow-lg`
                      : (theme === 'dark' ? `bg-white/8 group-hover:bg-white/15` : `bg-slate-100 group-hover:bg-slate-200/80`)
                  }`}>
                    <span className={`material-symbols-outlined text-base ${
                      isActive 
                        ? 'text-white' 
                        : (theme === 'dark' ? 'text-white/60 group-hover:text-white/90' : 'text-slate-500 group-hover:text-indigo-600')
                    }`}>
                      {item.icon}
                    </span>
                  </div>

                  {/* Label */}
                  <span className={`text-sm font-semibold relative z-10 flex-1 leading-tight transition-colors duration-200 ${
                    isActive 
                      ? (theme === 'dark' ? 'text-white' : 'text-indigo-950') 
                      : (theme === 'dark' ? 'text-white/55 group-hover:text-white/90' : 'text-slate-600 group-hover:text-indigo-950')
                  }`}>
                    {item.name}
                  </span>

                  {/* Active dot */}
                  {isActive && (
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-b ${item.gradient} relative z-10 flex-shrink-0`} />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Divider */}
          <div className={`my-4 h-px mx-2 transition-colors duration-200 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200/60'}`} />

          {/* Section label */}
          <p className={`text-[9px] font-black uppercase tracking-[0.18em] px-2 mb-2 transition-colors duration-200 ${theme === 'dark' ? 'text-white/25' : 'text-slate-400'}`}>
            Account
          </p>

          {/* Admin/Employee toggle */}
          {currentUserRole === 'admin' && (
            <button
              onClick={() => {
                const newMode = viewMode === 'admin' ? 'employee' : 'admin';
                setViewMode(newMode);
                navigate(newMode === 'admin' ? '/admin' : '/');
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer w-full text-left group ${
                theme === 'dark' ? 'hover:bg-white/8' : 'hover:bg-white/60'
              }`}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-white text-base">
                  {viewMode === 'admin' ? 'person' : 'admin_panel_settings'}
                </span>
              </div>
              <span className={`text-sm font-semibold transition-colors duration-200 ${
                theme === 'dark' ? 'text-white/55 group-hover:text-white/90' : 'text-slate-600 group-hover:text-indigo-950'
              }`}>
                {viewMode === 'admin' ? 'Employee View' : 'Admin View'}
              </span>
            </button>
          )}

          {/* Logout */}
          <button
            onClick={logout}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer w-full text-left group ${
              theme === 'dark' ? 'hover:bg-red-500/15' : 'hover:bg-red-50'
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
              theme === 'dark' 
                ? 'bg-red-500/20 border border-red-500/20 group-hover:bg-red-500/30' 
                : 'bg-red-50 border border-red-100 group-hover:bg-red-100/50'
            }`}>
              <span className={`material-symbols-outlined text-base ${theme === 'dark' ? 'text-red-400' : 'text-red-500'}`}>logout</span>
            </div>
            <span className={`text-sm font-semibold transition-colors duration-200 ${
              theme === 'dark' ? 'text-red-400/70 group-hover:text-red-400' : 'text-red-500/80 group-hover:text-red-600'
            }`}>
              Sign Out
            </span>
          </button>
        </nav>

        {/* Bottom version badge */}
        <div className={`px-5 py-4 border-t transition-colors duration-200 ${theme === 'dark' ? 'border-white/10' : 'border-slate-200/60'}`}>
          <p className={`text-[10px] font-medium transition-colors duration-200 ${theme === 'dark' ? 'text-white/20' : 'text-slate-400'}`}>2coms Intranet v2.1</p>
          <p className={`text-[9px] transition-colors duration-200 ${theme === 'dark' ? 'text-white/15' : 'text-slate-300'}`}>© 2026 2coms Systems</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
