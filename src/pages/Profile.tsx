import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Toast } from '../components/UI/InteractiveWidgets';

const Profile: React.FC = () => {
  const { currentUser, updateCurrentUser, employees } = useApp();

  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio);
  const [skills, setSkills] = useState<string[]>([...currentUser.skills]);
  const [newSkill, setNewSkill] = useState('');
  const [funFact, setFunFact] = useState(currentUser.funFact || '');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      email,
      phone,
      location,
      bio,
      skills,
      funFact,
    });
    setToastMessage('Profile settings saved successfully!');
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSkill = newSkill.trim();
    if (cleanSkill && !skills.includes(cleanSkill)) {
      setSkills((prev) => [...prev, cleanSkill]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove));
  };

  // Find user's leaderboard rank
  const sortedScoreboard = [...employees].sort((a, b) => b.participationScore - a.participationScore);
  const rankIndex = sortedScoreboard.findIndex((emp) => emp.id === currentUser.id);
  const userRank = rankIndex !== -1 ? rankIndex + 1 : 4;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter animate-in fade-in duration-300">
      {/* Save success toast */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
          type="success"
        />
      )}

      {/* Header */}
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">account_circle</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">My Profile 💼</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Manage your contact info, biography, core skills, and account preferences.</p>
          </div>
        </div>
      </div>

      {/* Left Column: Overview Card (1/3 width) */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm text-center transition-colors duration-200 space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-blue-500 dark:border-blue-400 shadow-md"
              />
              <span className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold text-xs shadow">
                {currentUser.initials}
              </span>
            </div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white font-black mt-4">
              {currentUser.name}
            </h3>
            <p className="text-sm text-blue-600 dark:text-blue-400 font-bold">{currentUser.role}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {currentUser.department} • {currentUser.location}
            </p>
          </div>

          {/* Stats metrics */}
<div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <p className="text-[10px] text-gray-600 dark:text-gray-400 font-bold uppercase">
                RANK
              </p>
              <p className="text-2xl text-gray-900 dark:text-white font-black">
                #{userRank}
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-gray-600 dark:text-gray-400 font-bold uppercase">
                SCORE
              </p>
              <p className="text-2xl text-gray-900 dark:text-white font-black">
                {currentUser.participationScore}
              </p>
            </div>
          </div>

          {/* Earned Badges */}
          <div className="space-y-2 text-left">
            <p className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
              Earned Badges
            </p>
            <div className="flex flex-wrap gap-1.5">
              {currentUser.badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-bold px-2.5 py-1 rounded-lg text-[10px] shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Biography and fun fact display */}
          <div className="space-y-4 text-left pt-2">
            <div>
              <p className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1">
                About Me
              </p>
              <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
                {currentUser.bio}
              </p>
            </div>
            {currentUser.funFact && (
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border-l-2 border-blue-500">
                <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase mb-1">Fun Fact</p>
                <p className="text-xs italic text-gray-700 dark:text-gray-300 font-medium">
                  "{currentUser.funFact}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Preferences Form (2/3 width) */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-6">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white pb-2 border-b border-gray-200 dark:border-gray-700">
            Edit Profile Preferences
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 font-medium transition-all"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                  PHONE NUMBER
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 font-medium transition-all"
                />
              </div>

              {/* Office Location */}
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                  OFFICE LOCATION
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 font-medium transition-all"
                />
              </div>

              {/* Fun Fact */}
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                  FUN FACT (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={funFact}
                  placeholder="Share a lighthearted fact with the team"
                  onChange={(e) => setFunFact(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 font-medium transition-all"
                />
              </div>
            </div>

            {/* Biography */}
            <div>
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                BIOGRAPHY
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none font-medium transition-all"
              />
            </div>

            {/* Skill tags builder */}
            <div>
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                CORE SKILLS
              </label>
              <div className="flex flex-wrap gap-1.5 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 mb-3">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded text-xs font-bold shadow-sm"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 text-[10px] cursor-pointer"
                    >
                      ✕
                    </button>
                  </span>
                ))}
                {skills.length === 0 && (
                  <span className="text-xs text-gray-600 dark:text-gray-400 italic">No skills listed yet.</span>
                )}
              </div>

              {/* Add Skill row */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a new skill (e.g. Tailwind, Node)"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 flex-1 outline-none font-medium transition-all"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/60 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Add Tag
                </button>
              </div>
            </div>

            {/* Notification settings checkboxes */}
            <div>
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-2">
                ACCOUNT PREFERENCES
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-gray-700 dark:text-gray-300">
                  <input type="checkbox" defaultChecked className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400 w-4 h-4 cursor-pointer" />
                  <span>Receive email alerts for company-wide announcements</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-gray-700 dark:text-gray-300">
                  <input type="checkbox" defaultChecked className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400 w-4 h-4 cursor-pointer" />
                  <span>Notify me when a colleague appreciates me on the Recognition feed</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-gray-700 dark:text-gray-300">
                  <input type="checkbox" className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400 w-4 h-4 cursor-pointer" />
                  <span>Digest weekly scoreboard rankings report</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-blue-500/30 cursor-pointer flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">save</span>
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
