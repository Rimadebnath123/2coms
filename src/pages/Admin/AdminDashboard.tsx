import React from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';

/* ─── shared card wrapper ─── */
const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm ${className}`}>
    {children}
  </div>
);

/* ─── Section heading ─── */
const SectionTitle: React.FC<{ icon: string; children: React.ReactNode; iconClass?: string }> = ({
  icon, children, iconClass = 'text-amber-500',
}) => (
  <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white mb-5">
    <span className={`material-symbols-outlined text-xl ${iconClass}`}>{icon}</span>
    {children}
  </h2>
);

const DEPT_GRADIENTS = [
  'from-violet-500 to-indigo-600',
  'from-blue-500 to-cyan-500',
  'from-amber-500 to-orange-500',
  'from-emerald-500 to-teal-500',
  'from-fuchsia-500 to-pink-500',
  'from-rose-500 to-pink-600',
];

const AdminDashboard: React.FC = () => {
  const { employees, announcements, forumThreads } = useApp();

  const totalEmployees = employees.length;
  const totalAnnouncements = announcements.length;
  const totalForumThreads = forumThreads.length;
  const avgParticipation = Math.round(
    employees.reduce((acc, emp) => acc + emp.participationScore, 0) / (totalEmployees || 1)
  );

  const departments: { [key: string]: number } = employees.reduce((acc: any, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  const kpis = [
    { label: 'Active Employees', value: totalEmployees, sub: 'Directory accounts', icon: 'groups', gradient: 'from-violet-500 to-indigo-600', light: 'bg-violet-50 dark:bg-violet-900/20', iconColor: 'text-violet-600 dark:text-violet-400' },
    { label: 'Announcements', value: totalAnnouncements, sub: 'Published alerts', icon: 'campaign', gradient: 'from-amber-500 to-orange-500', light: 'bg-amber-50 dark:bg-amber-900/20', iconColor: 'text-amber-600 dark:text-amber-400' },
    { label: 'Forum Threads', value: totalForumThreads, sub: 'Active discussions', icon: 'forum', gradient: 'from-blue-500 to-cyan-500', light: 'bg-blue-50 dark:bg-blue-900/20', iconColor: 'text-blue-600 dark:text-blue-400' },
    { label: 'Avg Pulse Score', value: `${avgParticipation}%`, sub: 'Participation rate', icon: 'insights', gradient: 'from-emerald-500 to-teal-500', light: 'bg-emerald-50 dark:bg-emerald-900/20', iconColor: 'text-emerald-600 dark:text-emerald-400' },
  ];

  const quickActions = [
    { to: '/admin/content', icon: 'add_alert', label: 'Publish Alert', sub: 'Global announcement', gradient: 'from-amber-500 to-orange-500', hover: 'hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:border-amber-300 dark:hover:border-amber-700' },
    { to: '/admin/employees', icon: 'person_add', label: 'Add Employee', sub: 'Directory registration', gradient: 'from-violet-500 to-indigo-600', hover: 'hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:border-violet-300 dark:hover:border-violet-700' },
    { to: '/admin/moderation', icon: 'gavel', label: 'Audit Feed', sub: 'Moderate content', gradient: 'from-red-500 to-rose-500', hover: 'hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-700' },
    { to: '/admin/engagement', icon: 'analytics', label: 'Analytics', sub: 'Engagement insights', gradient: 'from-emerald-500 to-teal-500', hover: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:border-emerald-300 dark:hover:border-emerald-700' },
    { to: '/admin/media-knowledge', icon: 'library_books', label: 'Knowledge Base', sub: 'Docs & media', gradient: 'from-fuchsia-500 to-purple-600', hover: 'hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/20 hover:border-fuchsia-300 dark:hover:border-fuchsia-700' },
  ];

  const auditLogs = [
    { time: '15:02:16', type: 'SYSTEM', msg: 'Compiling platform analytics dashboard. Uptime 99.98%', color: 'text-emerald-500', border: 'border-emerald-500' },
    { time: '14:32:00', type: 'AUTH', msg: 'Admin token refreshed for Sarah Jenkins.', color: 'text-blue-400', border: 'border-blue-400' },
    { time: '12:15:05', type: 'DATA', msg: 'Jamie Doe updated skills tags in preferences panel.', color: 'text-violet-400', border: 'border-violet-400' },
    { time: '10:04:12', type: 'POST', msg: 'Rohan Verma appreciated Aisha Mahfouz.', color: 'text-amber-400', border: 'border-amber-400' },
    { time: '09:22:40', type: 'ALERT', msg: 'New announcement published: Q2 All-Hands Townhall.', color: 'text-rose-400', border: 'border-rose-400' },
  ];

  return (
    <div className="space-y-8 animate-in">

      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-8 shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.3),transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-amber-400 text-lg">admin_panel_settings</span>
              </div>
              <span className="text-amber-400 text-xs font-black tracking-[0.2em] uppercase">Admin Console</span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Pulse Control Tower 🏛️</h1>
            <p className="text-white/50 text-sm mt-2 max-w-lg">
              Publish communications, manage the employee directory, moderate discussions, and track cultural analytics.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/content" className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-amber-500/30">
              <span className="material-symbols-outlined text-base">add_alert</span>
              New Alert
            </Link>
            <Link to="/admin/employees" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-bold px-5 py-2.5 rounded-xl border border-white/20 transition-all">
              <span className="material-symbols-outlined text-base">person_add</span>
              Add Employee
            </Link>
          </div>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="p-6 flex items-center justify-between group hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">{kpi.label}</p>
              <p className="text-3xl font-black text-gray-900 dark:text-white mt-1 tracking-tight">{kpi.value}</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">{kpi.sub}</p>
            </div>
            <div className={`w-12 h-12 rounded-2xl ${kpi.light} flex items-center justify-center flex-shrink-0`}>
              <span className={`material-symbols-outlined text-2xl ${kpi.iconColor}`}>{kpi.icon}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* ── Main Content ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left 2/3 */}
        <div className="lg:col-span-2 space-y-6">

          {/* Quick Actions */}
          <Card className="p-6">
            <SectionTitle icon="bolt" iconClass="text-amber-500">Quick Management Shortcuts</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {quickActions.map((action) => (
                <Link
                  key={action.to}
                  to={action.to}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 ${action.hover} transition-all group cursor-pointer text-center`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-white text-xl">{action.icon}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-200 leading-tight">{action.label}</span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight hidden sm:block">{action.sub}</span>
                </Link>
              ))}
            </div>
          </Card>

          {/* Dept Breakdown */}
          <Card className="p-6">
            <SectionTitle icon="analytics" iconClass="text-blue-500">Departmental Footprint</SectionTitle>
            <div className="space-y-4">
              {Object.entries(departments).map(([dept, count], idx) => {
                const percentage = Math.round((count / totalEmployees) * 100);
                const grad = DEPT_GRADIENTS[idx % DEPT_GRADIENTS.length];
                return (
                  <div key={dept}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-semibold text-gray-700 dark:text-gray-300">{dept}</span>
                      <span className="text-gray-400 dark:text-gray-500 text-xs font-medium">{count} members · {percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`bg-gradient-to-r ${grad} h-full rounded-full transition-all duration-700`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right 1/3 */}
        <div className="space-y-6">

          {/* Admin Tasks */}
          <Card className="p-6">
            <SectionTitle icon="task_alt" iconClass="text-emerald-500">Actions Required</SectionTitle>
            <div className="space-y-3">
              {[
                { icon: 'pending_actions', label: 'Review Q3 Survey Outlines', due: 'Due in 2 days', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                { icon: 'verified_user', label: 'Audit IT Security Policy', due: 'Auto-renew next week', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                { icon: 'celebration', label: 'Post Summer Offsite Photos', due: 'Requires album creation', color: 'text-fuchsia-500', bg: 'bg-fuchsia-50 dark:bg-fuchsia-900/20' },
              ].map((task) => (
                <div key={task.label} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer group">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${task.bg}`}>
                    <span className={`material-symbols-outlined text-lg ${task.color}`}>{task.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-tight">{task.label}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{task.due}</p>
                  </div>
                  <span className="material-symbols-outlined text-base text-gray-300 dark:text-gray-600 group-hover:text-indigo-500 transition-colors">chevron_right</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Audit Log */}
          <Card className="p-6">
            <SectionTitle icon="history" iconClass="text-violet-500">Live Audit Log</SectionTitle>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {auditLogs.map((log, idx) => (
                <div key={idx} className={`p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl border-l-2 ${log.border}`}>
                  <p className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                    <span className={`font-black ${log.color}`}>[{log.time}] {log.type}:</span>{' '}
                    <span className="text-gray-700 dark:text-gray-300">{log.msg}</span>
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
