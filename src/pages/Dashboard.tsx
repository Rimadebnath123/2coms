import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AnimatedCounter, Modal } from '../components/UI/InteractiveWidgets';
import { projectWins, businessUpdates } from '../data/mockData';

/* ── Mini pulse dot ── */
const PulseDot: React.FC<{ color?: string }> = ({ color = 'bg-emerald-500' }) => (
  <span className="relative flex h-2 w-2">
    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${color} opacity-75`} />
    <span className={`relative inline-flex rounded-full h-2 w-2 ${color}`} />
  </span>
);

/* ── Metric Card ── */
interface MetricCardProps {
  icon: string;
  label: string;
  value: number;
  badge: string;
  gradient: string;
  iconBg: string;
}
const MetricCard: React.FC<MetricCardProps> = ({ icon, label, value, badge, gradient, iconBg }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden rounded-2xl p-6 cursor-default transition-all duration-300 shadow-sm hover:shadow-xl ${hovered ? 'scale-[1.02]' : 'scale-100'} bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800`}
    >
      {/* Background gradient blob */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 ${hovered ? 'opacity-5' : ''}`} />
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-5">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${iconBg} flex items-center justify-center shadow-lg`}>
            <span className="material-symbols-outlined text-white text-xl">{icon}</span>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${gradient} text-white shadow`}>
            {badge}
          </span>
        </div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-3xl font-black text-gray-900 dark:text-white mt-1 tracking-tight">
          <AnimatedCounter value={value} />
        </p>
      </div>
    </div>
  );
};

/* ── Activity feed item ── */
const activityFeed = [
  { id: 1, icon: 'workspace_premium', text: 'Jamie Doe recognized Alex Rivera for Innovation', time: '2m ago', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { id: 2, icon: 'campaign', text: 'New announcement: Health Benefits enrollment opens', time: '15m ago', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { id: 3, icon: 'event', text: 'Q2 All-Hands RSVP deadline tomorrow at 5 PM', time: '1h ago', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { id: 4, icon: 'people', text: 'Priya Sharma joined the Engineering team', time: '3h ago', color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  { id: 5, icon: 'hub', text: 'New knowledge article: "Remote Work Best Practices"', time: '5h ago', color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
];

const milestones = [
  { year: '2019', title: 'Company Founded', desc: 'Pulse Systems was born in San Francisco with a team of 12.', done: true },
  { year: '2021', title: 'Series B Funding', desc: '$45M raised to expand globally across 8 new markets.', done: true },
  { year: '2023', title: '1,000 Employees', desc: 'Hit the milestone of 1,000 team members worldwide.', done: true },
  { year: '2025', title: 'IPO Launch', desc: 'Pulse goes public on NASDAQ under ticker PLSI.', done: true },
  { year: '2026', title: 'AI-First Initiative', desc: 'Rolling out AI-powered tools across all departments.', done: false },
];

const Dashboard: React.FC = () => {
  const { events, rsvpToEvent, recognitions, announcements, currentUser } = useApp();
  const [selectedUpdate, setSelectedUpdate] = useState<any>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);
  const [showCEOMessage, setShowCEOMessage] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'SALES' | 'PRODUCT' | 'L&D'>('ALL');
  const [activeTicker, setActiveTicker] = useState(0);

  // Ticker auto-cycle
  useEffect(() => {
    const t = setInterval(() => setActiveTicker((p) => (p + 1) % activityFeed.length), 4000);
    return () => clearInterval(t);
  }, []);

  const filteredUpdates =
    activeCategory === 'ALL' ? businessUpdates : businessUpdates.filter((u) => u.category === activeCategory);

  const metricCards: MetricCardProps[] = [
    { icon: 'groups', label: 'Total Employees', value: 1240, badge: '+12 this month', gradient: 'from-indigo-500 to-violet-600', iconBg: 'from-indigo-500 to-violet-600' },
    { icon: 'emoji_events', label: 'Project Wins', value: 45, badge: '+5 new', gradient: 'from-amber-500 to-orange-500', iconBg: 'from-amber-500 to-orange-500' },
    { icon: 'workspace_premium', label: 'Recognitions', value: 856 + recognitions.length - 3, badge: `+${recognitions.length * 3} pts`, gradient: 'from-emerald-500 to-teal-500', iconBg: 'from-emerald-500 to-teal-500' },
    { icon: 'event', label: 'Upcoming Events', value: 12, badge: '3 this week', gradient: 'from-rose-500 to-pink-500', iconBg: 'from-rose-500 to-pink-500' },
  ];

  const categoryColors: Record<string, string> = {
    SALES: 'from-emerald-500 to-teal-500',
    PRODUCT: 'from-violet-500 to-purple-500',
    'L&D': 'from-blue-500 to-cyan-500',
    ALL: 'from-indigo-500 to-violet-500',
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* ── Hero Header ── */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <PulseDot />
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Live</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'},{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              {currentUser.name.split(' ')[0]}
            </span>{' '}
            👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1.5 text-base">
            Here's what's happening at Pulse today · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Live Ticker */}
        <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-4 py-3 shadow-sm min-w-[300px] max-w-sm overflow-hidden">
          <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${activityFeed[activeTicker].bg}`}>
            <span className={`material-symbols-outlined text-base ${activityFeed[activeTicker].color}`}>
              {activityFeed[activeTicker].icon}
            </span>
          </div>
          <div className="overflow-hidden">
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Latest activity</p>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate transition-all duration-500">
              {activityFeed[activeTicker].text}
            </p>
          </div>
        </div>
      </div>

      {/* ── Metric Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </div>

      {/* ── Main 3-col Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* CEO Vision Banner */}
          <div className="relative overflow-hidden rounded-2xl min-h-[220px] flex flex-col justify-end p-8 shadow-xl group cursor-pointer" onClick={() => setShowCEOMessage(true)}>
            <img
              alt="Modern Office"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPKuY-v2i1pFbZu5si3Z-rdLrU6T8oBcGYaJQlM5zcd3Vjazr5MYWM9snwNZ8U2VR23BRz7C6Ik-R7Eh42UFBFuFsFB54Fat81LEWB4uHFj8LTYAdaZjFYcepexhN21AQSNh1scH3CNY-ev60VTSD1hDpIROxyMjf3xv6nOsij_BBhZiGvH4uRMqZ6OjqFl-sS_Rya2LRYfAJ-F6sxyNsHZnPasIbC7VXebw5d5wR007znaIZjn9IDZWfRoU6Uka_B7Nq3xwLaDRnZ"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-900/50 to-transparent" />
            <div className="relative z-10">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase bg-indigo-500/80 text-white px-3 py-1 rounded-full backdrop-blur-sm mb-3 inline-block">
                CEO Vision
              </span>
              <h2 className="text-white text-xl font-bold leading-snug max-w-md mb-4">
                "To empower every employee to reach their peak potential through innovation and connection."
              </h2>
              <div className="flex items-center gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx4xAxdIC2hScNKz0NYI501TOD4v7_ME5u1HCoZq5u_4WwMWCCCDMrMrp2keEC1jBDqvI36iVqmH8xq_9XfqbzDR5Wg4Fpa0myLpqR7rOgP0UKDZaW_u5-Q8d3hIrwuBcNG0ZSvCFf2fBW_u4hlYYQa3uLS4OaBWATbPNbW5ua41QQnfED0rUh4I8QDb3v9m19_TmJG1KSLdlF_uLCLkhvQt3Vp9wsikuCDM0gX25pXkCc0J6NgVuqgCbY15sLFA906qMkUkihv4zM"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white/30"
                  alt="CEO"
                />
                <div>
                  <p className="text-white text-sm font-bold">Sarah Jenkins</p>
                  <p className="text-white/60 text-xs">CEO, Pulse Systems</p>
                </div>
                <button
                  className="ml-auto flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-xl border border-white/20 transition-all"
                  onClick={(e) => { e.stopPropagation(); setShowCEOMessage(true); }}
                >
                  Read Full Message
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>

          {/* Announcements + Project Wins */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Announcements */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-blue-500 text-base">campaign</span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Announcements</h3>
                </div>
                <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 px-2 py-0.5 rounded-full">
                  {announcements.length} new
                </span>
              </div>
              <div className="space-y-3">
                {announcements.slice(0, 4).map((ann, idx) => (
                  <button
                    key={ann.id}
                    onClick={() => setSelectedAnnouncement(ann)}
                    className={`w-full text-left p-3 rounded-xl transition-all group ${
                      idx === 0
                        ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {ann.isImportant && (
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                          {ann.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5">{ann.summary}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Project Wins */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-amber-50 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-amber-500 text-base">emoji_events</span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Project Wins</h3>
                </div>
                <PulseDot color="bg-amber-500" />
              </div>
              <div className="space-y-3">
                {projectWins.map((win) => (
                  <div
                    key={win.id}
                    className="flex gap-3 p-3 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-colors group cursor-default"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                      <span className="material-symbols-outlined text-white text-lg">{win.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{win.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{win.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Company Milestones Timeline */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-violet-50 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-violet-500 text-base">timeline</span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm">Company Milestones</h3>
            </div>
            <div className="relative pl-6">
              {/* Vertical line */}
              <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-gray-200 dark:to-gray-700" />
              <div className="space-y-5">
                {milestones.map((m, i) => (
                  <div key={i} className="relative flex gap-4 items-start group">
                    <div className={`absolute -left-4 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                      m.done
                        ? 'bg-indigo-500 border-indigo-500 shadow-lg shadow-indigo-500/30'
                        : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600'
                    }`}>
                      {m.done && <span className="material-symbols-outlined text-white text-[10px]">check</span>}
                    </div>
                    <div className={`flex-1 transition-all ${!m.done ? 'opacity-50' : ''}`}>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-xs font-black ${m.done ? 'text-indigo-500' : 'text-gray-400'}`}>{m.year}</span>
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{m.title}</span>
                        {!m.done && (
                          <span className="text-[10px] font-bold bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-300 px-1.5 py-0.5 rounded-full">In Progress</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 1/3 */}
        <div className="space-y-6">
          {/* Upcoming Events */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-emerald-500 text-base">calendar_month</span>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm">Upcoming Events</h3>
              </div>
              <PulseDot color="bg-emerald-500" />
            </div>
            <div className="space-y-3">
              {events.slice(0, 4).map((evt) => (
                <div key={evt.id} className="flex gap-3 items-center group">
                  <div
                    onClick={() => rsvpToEvent(evt.id)}
                    className={`w-12 h-14 flex flex-col items-center justify-center rounded-xl border-2 cursor-pointer select-none transition-all flex-shrink-0 ${
                      evt.userRsvped
                        ? 'bg-gradient-to-br from-emerald-500 to-teal-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                    }`}
                  >
                    <span className="text-[9px] font-bold uppercase">{evt.month}</span>
                    <span className="text-lg font-black leading-none">{evt.day}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{evt.title}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{evt.time} · {evt.location}</p>
                    <button
                      onClick={() => rsvpToEvent(evt.id)}
                      className={`mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full cursor-pointer transition-all ${
                        evt.userRsvped
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-indigo-100 hover:text-indigo-600'
                      }`}
                    >
                      {evt.userRsvped ? '✓ Going' : '+ RSVP'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-rose-50 dark:bg-rose-900/30 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-rose-500 text-base">dynamic_feed</span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm">Live Activity</h3>
              <PulseDot color="bg-rose-500" />
            </div>
            <div className="space-y-3">
              {activityFeed.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                    idx === activeTicker ? 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50' : ''
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${item.bg}`}>
                    <span className={`material-symbols-outlined text-base ${item.color}`}>{item.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug line-clamp-2">{item.text}</p>
                    <span className="text-[10px] text-gray-400 dark:text-gray-600">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Card: Host a Workshop */}
          <div className="relative overflow-hidden rounded-2xl cursor-pointer group">
            <img
              alt="Workshop"
              className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuARsOBasfQimYKFiBnM_TpeLbl1BCuRoVNPQKUoweETzyD1GqhWjk8oYvxuuOn7lInS04APzqFH7HtHVuZHobEpmIx1Ii_W5QEmQ2Q1lX2sgwpZ4nUbJS_R4Ro52YLUSzMUJbZb76fWcg5mAJnjrUAbBCZxtCzUrQL1ghvtskRYcJMoAVqL4Bg-w8vzCncNjsUlGXgHYaiqnkoaWIEXEerAglVkjlV_XQDBL7bC87V0tVl7XZ0gkVpOGXMzKCHJOUXCdN_yHrWZVRnu"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex flex-col justify-end p-5">
              <p className="text-white font-bold text-sm">Host a Workshop</p>
              <p className="text-white/70 text-xs mt-0.5">Share your skills — apply to the Pulse L&D program.</p>
              <button className="mt-3 self-start flex items-center gap-1.5 bg-white text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
                Apply Now
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Business Updates Feed ── */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Business Updates</h3>
            <p className="text-xs text-gray-400 dark:text-gray-500">Latest from across departments</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {(['ALL', 'SALES', 'PRODUCT', 'L&D'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? `bg-gradient-to-r ${categoryColors[cat]} text-white shadow-md`
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat === 'ALL' ? 'All Updates' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredUpdates.map((upd) => (
            <button
              key={upd.id}
              onClick={() => setSelectedUpdate(upd)}
              className="text-left bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group flex flex-col"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${
                upd.category === 'SALES' ? 'from-emerald-500 to-teal-500' :
                upd.category === 'PRODUCT' ? 'from-violet-500 to-purple-500' :
                'from-blue-500 to-cyan-500'
              }`} />
              <div className="p-5 flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full text-white bg-gradient-to-r ${
                    upd.category === 'SALES' ? 'from-emerald-500 to-teal-500' :
                    upd.category === 'PRODUCT' ? 'from-violet-500 to-purple-500' :
                    'from-blue-500 to-cyan-500'
                  }`}>
                    {upd.category}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{upd.timeAgo}</span>
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {upd.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3">{upd.summary}</p>
              </div>
              <div className="px-5 py-3 border-t border-gray-50 dark:border-gray-800 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                  {upd.authorId === 'emp-sarah' ? 'SJ' : upd.authorId === 'emp-jordan' ? 'JS' : 'RV'}
                </div>
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                  {upd.authorId === 'emp-sarah' ? 'Sarah Jenkins' : upd.authorId === 'emp-jordan' ? 'Jordan Smith' : 'Rohan Verma'}
                </span>
                <span className="ml-auto material-symbols-outlined text-base text-gray-300 dark:text-gray-600 group-hover:text-indigo-500 transition-colors">
                  arrow_forward
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── CEO Message Modal ── */}
      <Modal isOpen={showCEOMessage} onClose={() => setShowCEOMessage(false)} title="CEO Message: Peak Potential">
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx4xAxdIC2hScNKz0NYI501TOD4v7_ME5u1HCoZq5u_4WwMWCCCDMrMrp2keEC1jBDqvI36iVqmH8xq_9XfqbzDR5Wg4Fpa0myLpqR7rOgP0UKDZaW_u5-Q8d3hIrwuBcNG0ZSvCFf2fBW_u4hlYYQa3uLS4OaBWATbPNbW5ua41QQnfED0rUh4I8QDb3v9m19_TmJG1KSLdlF_uLCLkhvQt3Vp9wsikuCDM0gX25pXkCc0J6NgVuqgCbY15sLFA906qMkUkihv4zM"
              alt="Sarah Jenkins"
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
            />
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white">Sarah Jenkins</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">Chief Executive Officer · Pulse Inc.</p>
              <p className="text-xs text-indigo-500 font-semibold mt-1">May 2026</p>
            </div>
          </div>
          <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-3">
            <p><strong>Dear Team,</strong></p>
            <p>
              As we navigate this transformative phase in our journey, our core vision remains absolute:{' '}
              <em>To empower every single employee to reach their peak potential through innovation and connection.</em>
            </p>
            <p>
              Technology is merely the vehicle; it is our collaborative energy, diversity of backgrounds, and commitment to excellence that drives real progress. Our corporate intranet platform "Pulse" represents this connectivity. I encourage each of you to participate actively, recognize your peers, share knowledge, and collaborate across department clusters.
            </p>
            <p>
              Thank you for your dedication and support. Let's make this quarter our most impactful yet.
            </p>
            <p className="italic font-medium mt-4">Warm regards,<br />Sarah Jenkins</p>
          </div>
        </div>
      </Modal>

      {/* Business Update Modal */}
      {selectedUpdate && (
        <Modal isOpen={true} onClose={() => setSelectedUpdate(null)} title={selectedUpdate.title}>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs">
              <span className={`font-bold px-3 py-1 rounded-full text-white bg-gradient-to-r ${
                selectedUpdate.category === 'SALES' ? 'from-emerald-500 to-teal-500' :
                selectedUpdate.category === 'PRODUCT' ? 'from-violet-500 to-purple-500' :
                'from-blue-500 to-cyan-500'
              }`}>{selectedUpdate.category}</span>
              <span className="text-gray-400">Posted {selectedUpdate.timeAgo}</span>
            </div>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-relaxed">{selectedUpdate.summary}</p>
            <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
              <p>{selectedUpdate.content}</p>
              <p>For further documentation, check the Knowledge Hub under Corporate Policy and Audits.</p>
            </div>
          </div>
        </Modal>
      )}

      {/* Announcement Modal */}
      {selectedAnnouncement && (
        <Modal isOpen={true} onClose={() => setSelectedAnnouncement(null)} title={selectedAnnouncement.title}>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300">{selectedAnnouncement.category}</span>
              <span className="text-gray-400">{selectedAnnouncement.date}</span>
              {selectedAnnouncement.isImportant && (
                <span className="flex items-center gap-1 text-red-500 font-bold">
                  <span className="material-symbols-outlined text-sm">priority_high</span> Important
                </span>
              )}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{selectedAnnouncement.content}</p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Dashboard;
