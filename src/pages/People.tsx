import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/UI/InteractiveWidgets';
import type { Employee } from '../data/mockData';

const departments = [
  'ALL',
  'Executive Office',
  'Product & Design',
  'Engineering',
  'Growth & Marketing',
  'Human Resources',
  'Sales',
];

const PeopleDirectory: React.FC = () => {
  const { employees } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'org'>('grid');

  // Sorting employees by participation score
  const leaderboard = [...employees].sort((a, b) => b.participationScore - a.participationScore);

  // New joinees list (identified by join status / placeholder logic)
  const newJoinees = employees.filter((emp) =>
    ['emp-ananya', 'emp-julian', 'emp-sarahm', 'emp-kenji'].includes(emp.id)
  );

  // Directory filter matching search + department
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDept = selectedDept === 'ALL' || emp.department === selectedDept;

    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-margin-desktop animate-in fade-in duration-300">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">groups</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">People & Directory 👥</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Connect with colleagues, explore org structures, and welcome new members.</p>
          </div>
        </div>
      </div>

      {/* Row 1: New Joinees Carousel */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">celebration</span>
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">
            Welcome Our New Joiners!
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newJoinees.map((joinee, idx) => (
            <div
              key={joinee.id}
              onClick={() => setSelectedEmployee(joinee)}
              className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center gap-4 hover:border-blue-400 dark:hover:border-blue-600 transition-all cursor-pointer group"
            >
              <img
                src={joinee.avatar}
                alt={joinee.name}
                className="w-12 h-12 rounded-full object-cover border border-gray-200 dark:border-gray-600 group-hover:scale-105 transition-transform"
              />
              <div className="min-w-0">
                <p className="font-bold text-sm text-gray-900 dark:text-white truncate">
                  {joinee.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                  {joinee.role}
                </p>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold block mt-1">
                  {idx === 0
                    ? 'Joined today'
                    : idx === 1
                    ? 'Joined yesterday'
                    : `Joined ${idx + 1} days ago`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Split Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Left Column (2/3 width): Directory / Org Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                      : 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">grid_view</span> Grid View
                </button>
                <button
                  onClick={() => setViewMode('org')}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'org'
                      ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                      : 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">account_tree</span> Org Structure
                </button>
              </div>

              {viewMode === 'grid' && (
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="Search by name, role, skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 text-sm font-medium text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 w-full sm:w-60 outline-none transition-all"
                  />
                </div>
              )}
            </div>

            {/* Grid View Content */}
            {viewMode === 'grid' && (
              <div className="space-y-6">
                {/* Department filtering tags */}
                <div className="flex gap-1.5 flex-wrap">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        selectedDept === dept
                          ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                          : 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {dept === 'ALL' ? 'All Depts' : dept}
                    </button>
                  ))}
                </div>

                {/* Grid List */}
                {filteredEmployees.length === 0 ? (
                  <div className="py-12 text-center text-gray-600 dark:text-gray-400">
                    <span className="material-symbols-outlined text-4xl opacity-50 mb-2">person_off</span>
                    <p className="text-sm font-medium">No teammates match your search criteria.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-200">
                    {filteredEmployees.map((emp) => (
                      <div
                        key={emp.id}
                        className="bg-gray-50 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between hover:shadow-md transition-shadow"
                      >
                        <div className="flex gap-4">
                          <img
                            src={emp.avatar}
                            alt={emp.name}
                            className="w-14 h-14 rounded-full object-cover border border-gray-200 dark:border-gray-600"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-base text-gray-900 dark:text-white truncate">
                              {emp.name}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium truncate mt-0.5">
                              {emp.role}
                            </p>
                            <span className="text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded mt-1.5 inline-block">
                              {emp.department}
                            </span>
                          </div>
                        </div>

                        {/* Contacts & Skills */}
                        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                          <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                            ✉ {emp.email}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                            📍 {emp.location}
                          </p>
                          {/* Skills badges */}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {emp.skills.slice(0, 3).map((skill, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] font-bold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded"
                              >
                                {skill}
                              </span>
                            ))}
                            {emp.skills.length > 3 && (
                              <span className="text-[9px] font-bold bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-1.5 py-0.5 rounded">
                                +{emp.skills.length - 3}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() => setSelectedEmployee(emp)}
                          className="mt-4 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/60 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                        >
                          View Profile
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Org Chart View Content */}
            {viewMode === 'org' && (
              <div className="py-6 flex flex-col items-center space-y-8 animate-in fade-in duration-200">
                {/* Level 1: CEO */}
                <div className="flex flex-col items-center">
                  <div
                    onClick={() => setSelectedEmployee(employees.find(e => e.id === 'emp-sarah')!)}
                    className="bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-400 dark:border-indigo-700 p-4 rounded-xl shadow-md text-center cursor-pointer w-52 hover:scale-105 transition-transform"
                  >
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx4xAxdIC2hScNKz0NYI501TOD4v7_ME5u1HCoZq5u_4WwMWCCCDMrMrp2keEC1jBDqvI36iVqmH8xq_9XfqbzDR5Wg4Fpa0myLpqR7rOgP0UKDZaW_u5-Q8d3hIrwuBcNG0ZSvCFf2fBW_u4hlYYQa3uLS4OaBWATbPNbW5ua41QQnfED0rUh4I8QDb3v9m19_TmJG1KSLdlF_uLCLkhvQt3Vp9wsikuCDM0gX25pXkCc0J6NgVuqgCbY15sLFA906qMkUkihv4zM"
                      alt="CEO"
                      className="w-12 h-12 rounded-full object-cover mx-auto border mb-2 border-indigo-300 dark:border-indigo-600"
                    />
                    <p className="font-bold text-sm text-gray-900 dark:text-white">Sarah Jenkins</p>
                    <p className="text-xs text-gray-700 dark:text-gray-300 opacity-80">Chief Executive Officer</p>
                  </div>
                  <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-700 mt-2" />
                </div>

                {/* Level 2: Directors / Leads */}
                <div className="flex flex-col items-center w-full">
                  <div className="w-3/4 border-t border-outline-variant mb-4" />
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full justify-items-center">
                    {/* Ops Lead */}
                    <div className="flex flex-col items-center">
                      <div
                        onClick={() => setSelectedEmployee(employees.find(e => e.id === 'emp-alex')!)}
                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-3 rounded-xl shadow-sm text-center cursor-pointer w-40 hover:scale-105 transition-transform"
                      >
                        <p className="font-bold text-xs truncate text-gray-900 dark:text-white">Alex Rivera</p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">Global Operations Lead</p>
                      </div>
                      <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-700 mt-1" />
                    </div>

                    {/* Eng Lead */}
                    <div className="flex flex-col items-center">
                      <div
                        onClick={() => setSelectedEmployee(employees.find(e => e.id === 'emp-aisha')!)}
                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-3 rounded-xl shadow-sm text-center cursor-pointer w-40 hover:scale-105 transition-transform"
                      >
                        <p className="font-bold text-xs truncate text-gray-900 dark:text-white">Aisha Mahfouz</p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">Lead Developer</p>
                      </div>
                      <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-700 mt-1" />
                    </div>

                    {/* Marketing Lead */}
                    <div className="flex flex-col items-center">
                      <div
                        onClick={() => setSelectedEmployee(employees.find(e => e.id === 'emp-chen')!)}
                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-3 rounded-xl shadow-sm text-center cursor-pointer w-40 hover:scale-105 transition-transform"
                      >
                        <p className="font-bold text-xs truncate text-gray-900 dark:text-white">Chen Li</p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">Marketing Manager</p>
                      </div>
                      <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-700 mt-1" />
                    </div>

                    {/* HR Lead */}
                    <div className="flex flex-col items-center">
                      <div
                        onClick={() => setSelectedEmployee(employees.find(e => e.id === 'emp-rohan')!)}
                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-3 rounded-xl shadow-sm text-center cursor-pointer w-40 hover:scale-105 transition-transform"
                      >
                        <p className="font-bold text-xs truncate text-gray-900 dark:text-white">Rohan Verma</p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">HR Operations Manager</p>
                      </div>
                      <div className="w-0.5 h-6 bg-outline-variant mt-1" />
                    </div>
                  </div>
                </div>

                {/* Level 3: Individual Contributors (Grouped summary) */}
                <div className="text-center bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-300 dark:border-gray-700 border-dashed max-w-lg">
                  <p className="text-xs font-bold text-gray-900 dark:text-white mb-1">
                    Individual Contributors & Associates
                  </p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                    Jamie Doe, Jordan Smith, Ananya Rao, Julian Vosh, Sarah Miller, and Kenji Tanaka report directly under their corresponding departmental leads. Click grid view to search and contact them.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Leaderboard / Engagement Score (1/3 width) */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between transition-colors duration-200">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-gray-200 dark:border-gray-700 mb-4">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">leaderboard</span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Engagement Scoreboard
              </h3>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-6">
              Ranks based on forum activity, peer awards, and updates posted.
            </p>

            <div className="space-y-4">
              {leaderboard.map((emp, index) => {
                const isTop3 = index < 3;
                const medal = index === 0 ? '👑' : index === 1 ? '🥈' : index === 2 ? '🥉' : null;

                return (
                  <div
                    key={emp.id}
                    onClick={() => setSelectedEmployee(emp)}
                    className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Rank Index */}
                      <span className="text-xs font-black text-gray-500 dark:text-gray-400 w-4 shrink-0">
                        {medal || `${index + 1}`}
                      </span>

                      {/* Avatar */}
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="w-8 h-8 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                      />

                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 dark:text-white truncate">
                          {emp.name}
                        </p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">
                          {emp.role}
                        </p>
                      </div>
                    </div>

                    {/* Score badge */}
                    <span
                      className={`text-xs font-black px-2.5 py-1 rounded-full shrink-0 ${
                        isTop3
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      {emp.participationScore} pts
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedEmployee(null)}
          title={`Profile: ${selectedEmployee.name}`}
        >
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              <img
                src={selectedEmployee.avatar}
                alt={selectedEmployee.name}
                className="w-24 h-24 rounded-full object-cover border-2 border-blue-500 dark:border-blue-400 shadow"
              />
              <div className="text-center sm:text-left space-y-1">
                <h4 className="text-2xl font-black text-gray-900 dark:text-white">
                  {selectedEmployee.name}
                </h4>
                <p className="text-base font-medium text-blue-600 dark:text-blue-400">{selectedEmployee.role}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {selectedEmployee.department} • {selectedEmployee.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-800 dark:text-gray-200">
              <div className="space-y-4">
                {/* Contact list */}
                <div>
                  <p className="font-bold text-gray-500 dark:text-gray-400 uppercase text-[10px] tracking-wider mb-1.5">
                    Contact Details
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">✉ {selectedEmployee.email}</p>
                  <p className="font-medium text-gray-900 dark:text-white mt-1">📞 {selectedEmployee.phone}</p>
                </div>

                {/* Bio info */}
                <div>
                  <p className="font-bold text-gray-500 dark:text-gray-400 uppercase text-[10px] tracking-wider mb-1.5">
                    Bio
                  </p>
                  <p className="leading-relaxed font-medium text-gray-700 dark:text-gray-300">{selectedEmployee.bio}</p>
                </div>
              </div>

              <div className="space-y-4">
                {/* Custom badges */}
                <div>
                  <p className="font-bold text-gray-500 dark:text-gray-400 uppercase text-[10px] tracking-wider mb-1.5">
                    Earned Badges
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedEmployee.badges.map((badge, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 font-bold px-2 py-1 rounded text-[10px]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills listing */}
                <div>
                  <p className="font-bold text-gray-500 dark:text-gray-400 uppercase text-[10px] tracking-wider mb-1.5">
                    Core Skills
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {selectedEmployee.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Fun facts */}
                {selectedEmployee.funFact && (
                  <div>
                    <p className="font-bold text-gray-500 dark:text-gray-400 uppercase text-[10px] tracking-wider mb-1.5">
                      Fun Fact
                    </p>
                    <p className="italic bg-blue-50 dark:bg-blue-900/20 p-2 rounded border-l-2 border-blue-500 dark:border-blue-400 font-medium text-gray-700 dark:text-gray-300">
                      "{selectedEmployee.funFact}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PeopleDirectory;
