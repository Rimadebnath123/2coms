import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const categoryColors: Record<string, string> = {
  General: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
  HR: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
  Townhall: 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violetald-300',
  Workshop: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
};

const ContentAnnouncements: React.FC = () => {
  const { announcements, addAnnouncement, deleteAnnouncement } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'HR' | 'Townhall' | 'Workshop' | 'General'>('General');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [isImportant, setIsImportant] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary || !content) return;
    addAnnouncement(title, summary, content, category, isImportant);
    setTitle(''); setSummary(''); setContent(''); setIsImportant(false);
    setSuccess('Announcement published and notifications dispatched!');
    setTimeout(() => setSuccess(''), 4000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this announcement? It will be removed from all dashboards.')) {
      deleteAnnouncement(id);
    }
  };

  const inputClass = "w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-amber-500 transition-all";
  const labelClass = "block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5";

  return (
    <div className="space-y-8 animate-in">

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
          <span className="material-symbols-outlined text-white text-xl">campaign</span>
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Corporate Communications</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Publish alerts, policy updates, and workshop announcements.</p>
        </div>
      </div>

      {/* Success Banner */}
      {success && (
        <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-2xl text-sm font-semibold">
          <span className="material-symbols-outlined text-xl">check_circle</span>
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* ── Compose Form ── */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm p-6 h-fit">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-lg">edit_note</span>
            </div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Compose Alert</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={labelClass}>Announcement Title *</label>
              <input
                type="text" required value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. New Policy on Remote Work Allowances"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className={inputClass}
                >
                  <option value="General">General</option>
                  <option value="HR">HR & Benefits</option>
                  <option value="Townhall">Townhall</option>
                  <option value="Workshop">Workshop / Training</option>
                </select>
              </div>
              <div className="flex items-end pb-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <div
                    onClick={() => setIsImportant(!isImportant)}
                    className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative flex-shrink-0 ${isImportant ? 'bg-red-500' : 'bg-gray-300 dark:bg-gray-700'}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${isImportant ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </div>
                  <span className={`text-xs font-bold ${isImportant ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                    {isImportant ? 'Important!' : 'Mark Important'}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className={labelClass}>Summary (1 sentence) *</label>
              <input
                type="text" required value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Short outline shown on feed lists…"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Detailed Content *</label>
              <textarea
                required value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the full announcement body…"
                className={`${inputClass} h-36 resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white py-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-amber-500/20 cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">send</span>
              Publish Announcement
            </button>
          </form>
        </div>

        {/* ── Published List ── */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-lg">feed</span>
              </div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Active Bulletins
                <span className="ml-2 text-xs font-normal text-gray-400 dark:text-gray-500">({announcements.length})</span>
              </h2>
            </div>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {announcements.length === 0 ? (
              <div className="py-16 flex flex-col items-center text-gray-400 dark:text-gray-600">
                <span className="material-symbols-outlined text-5xl mb-3">inbox</span>
                <p className="text-sm font-medium">No announcements published yet.</p>
              </div>
            ) : (
              announcements.map((ann) => (
                <div
                  key={ann.id}
                  className={`p-4 rounded-2xl border flex justify-between gap-4 transition-all hover:shadow-sm ${
                    ann.isImportant
                      ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/60'
                      : 'bg-gray-50 dark:bg-gray-800/60 border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${categoryColors[ann.category] || categoryColors['General']}`}>
                        {ann.category}
                      </span>
                      {ann.isImportant && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-500 text-white uppercase">
                          ⚠ Important
                        </span>
                      )}
                      <span className="text-[10px] text-gray-400 dark:text-gray-500">{ann.date}</span>
                    </div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white leading-snug">{ann.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{ann.summary}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(ann.id)}
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-all cursor-pointer"
                    title="Delete announcement"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentAnnouncements;
