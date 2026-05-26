import React from 'react';
import { useApp } from '../../context/AppContext';

const EngagementAnalysis: React.FC = () => {
  const { employees, recognitions, forumThreads } = useApp();

  // 1. Department averages
  const deptGroup = employees.reduce((acc: { [key: string]: { sum: number; count: number } }, emp) => {
    if (!acc[emp.department]) {
      acc[emp.department] = { sum: 0, count: 0 };
    }
    acc[emp.department].sum += emp.participationScore;
    acc[emp.department].count += 1;
    return acc;
  }, {});

  const deptAverages = Object.keys(deptGroup).map((dept) => ({
    name: dept,
    avg: Math.round(deptGroup[dept].sum / deptGroup[dept].count),
  })).sort((a, b) => b.avg - a.avg);

  // 2. Leaderboard: Top Contributors
  const topContributors = [...employees]
    .sort((a, b) => b.participationScore - a.participationScore)
    .slice(0, 5);

  // 3. Activity aggregates
  const totalAppreciations = recognitions.length;
  const totalComments = recognitions.reduce((acc, rec) => acc + rec.comments.length, 0);
  const totalForumReplies = forumThreads.reduce((acc, thr) => acc + thr.replies.length, 0);
  const totalInteractions = totalAppreciations + totalComments + totalForumReplies;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="border-b border-gray-250 dark:border-gray-800 pb-4">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          Engagement & Analytics 📊
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
          Monitor cultural stats, departmental metrics, and peer appreciation activity levels.
        </p>
      </div>

      {/* Main Grid: Departmental Performance & Contributor Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left Column: Department averages (col-span-3) */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-base font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-500">bar_chart</span>
            Departmental Participation Ratings
          </h2>

          <div className="space-y-6">
            {deptAverages.map((dept, index) => {
              // Color scale depending on score range
              let colorClass = 'bg-indigo-500';
              if (dept.avg >= 85) colorClass = 'bg-gradient-to-r from-indigo-500 to-violet-600';
              else if (dept.avg < 50) colorClass = 'bg-red-500';

              return (
                <div key={dept.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-[10px] font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-800 dark:text-gray-200 font-bold">{dept.name}</span>
                    </div>
                    <span className="text-indigo-600 dark:text-indigo-400 font-black">{dept.avg}% Avg</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-800 h-4 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
                      style={{ width: `${dept.avg}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Top Contributors Leaderboard (col-span-2) */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-base font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500">workspace_premium</span>
            Top Cultural Contributors
          </h2>

          <div className="space-y-4">
            {topContributors.map((emp, idx) => {
              const placementColors = [
                'bg-gradient-to-br from-yellow-300 to-yellow-500 text-white',
                'bg-slate-300 text-slate-700',
                'bg-amber-600 text-white',
              ];
              const badgeBg = placementColors[idx] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';

              return (
                <div
                  key={emp.id}
                  className="flex items-center justify-between p-3 bg-gray-55 dark:bg-gray-800/40 rounded-2xl border border-gray-200/50 dark:border-gray-800"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${badgeBg}`}>
                      {idx + 1}
                    </div>
                    {emp.avatar ? (
                      <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-full object-cover border border-gray-200 dark:border-gray-750" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">
                        {emp.initials}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-sm text-gray-800 dark:text-gray-200 leading-tight">
                        {emp.name}
                      </p>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500">
                        {emp.role}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">
                      {emp.participationScore}
                    </span>
                    <span className="text-[8px] text-gray-400 dark:text-gray-500 block uppercase font-bold leading-none">
                      points
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Row 2: Cultural Interactions & Participation Funnel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric Card 1 */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <span className="material-symbols-outlined text-rose-500 text-3xl">favorite</span>
            <h3 className="font-bold text-sm text-gray-850 dark:text-gray-200">Appreciation Density</h3>
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white">
            {totalAppreciations} Cards
          </p>
          <span className="text-xs text-gray-400 dark:text-gray-550 block mt-1">
            Total positive peer actions logged on the intranet.
          </span>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <span className="material-symbols-outlined text-blue-500 text-3xl">chat</span>
            <h3 className="font-bold text-sm text-gray-855 dark:text-gray-200">Conversational Replies</h3>
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white">
            {totalComments + totalForumReplies} Comments
          </p>
          <span className="text-xs text-gray-400 dark:text-gray-560 block mt-1">
            Activity counts from handbook threads and recognition wall remarks.
          </span>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <span className="material-symbols-outlined text-violet-500 text-3xl">network_intelligence_history</span>
            <h3 className="font-bold text-sm text-gray-850 dark:text-gray-200">Total Cultural Operations</h3>
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white">
            {totalInteractions} Interactions
          </p>
          <span className="text-xs text-gray-400 dark:text-gray-570 block mt-1">
            Overall peer-to-peer micro-interaction index score.
          </span>
        </div>

      </div>

    </div>
  );
};

export default EngagementAnalysis;
