import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Toast } from '../components/UI/InteractiveWidgets';

const presetMessages = [
  'Thanks for going above and beyond to support our team during the migration last week!',
  'Your persistent deep-dives and problem-solving saved our deployment release cycle.',
  'Outstanding representation of our core values on the global stage. Keep it up!',
  'Thank you for mentoring me and helping me navigate the new codebase so quickly!'
];

const badgeTypes = [
  'Outstanding Collaboration',
  'Problem Solver',
  'Innovation Leadership',
  'Peer Mentor',
  'Culture Champion'
];

const RecognitionHub: React.FC = () => {
  const {
    currentUser,
    employees,
    recognitions,
    addRecognition,
    likeRecognition,
    addCommentToRecognition,
    reactToRecognition,
  } = useApp();

  const [recipientId, setRecipientId] = useState('');
  const [badgeType, setBadgeType] = useState(badgeTypes[0]);
  const [customMessage, setCustomMessage] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientId) {
      setToastMessage('Please select a recipient.');
      return;
    }
    if (!customMessage.trim()) {
      setToastMessage('Please enter an appreciation message.');
      return;
    }

    addRecognition(recipientId, badgeType, customMessage);
    const receiver = employees.find((emp) => emp.id === recipientId);
    setToastMessage(`Appreciation sent successfully to ${receiver?.name}!`);

    // Reset form
    setRecipientId('');
    setCustomMessage('');
  };

  const handleApplyTemplate = (msg: string) => {
    setCustomMessage(msg);
  };

  const handleCommentSubmit = (recId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[recId] || '';
    if (!text.trim()) return;

    addCommentToRecognition(recId, text);
    setCommentInputs((prev) => ({ ...prev, [recId]: '' }));
  };

  // Find employee helper
  const getEmployee = (id: string) => {
    return employees.find((emp) => emp.id === id) || employees[0];
  };

  // Filter out the current user from recipients list
  const eligibleRecipients = employees.filter((emp) => emp.id !== currentUser.id);

  const badgeColors: Record<string, string> = {
    'Outstanding Collaboration': 'from-violet-500 to-indigo-500',
    'Problem Solver': 'from-blue-500 to-cyan-500',
    'Innovation Leadership': 'from-amber-500 to-orange-500',
    'Peer Mentor': 'from-emerald-500 to-teal-500',
    'Culture Champion': 'from-pink-500 to-rose-500',
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in">
      {/* Toast Alert */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          type={toastMessage.includes('successfully') ? 'success' : 'error'}
          onClose={() => setToastMessage(null)}
        />
      )}

      {/* Title Header */}
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">workspace_premium</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Recognition Hub 🏆</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Celebrate successes and send appreciations to your colleagues.</p>
          </div>
        </div>
      </div>

      {/* Left Column: Form & Presets (1/3 width) */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm">volunteer_activism</span>
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm">Send Recognition</h3>
          </div>
          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Recipient</label>
              <select
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-2.5 text-sm text-gray-800 dark:text-gray-200 outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
              >
                <option value="">Select a teammate…</option>
                {eligibleRecipients.map((emp) => (
                  <option key={emp.id} value={emp.id}>{emp.name} — {emp.role}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Award Badge</label>
              <select
                value={badgeType}
                onChange={(e) => setBadgeType(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-2.5 text-sm text-gray-800 dark:text-gray-200 outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
              >
                {badgeTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Message</label>
              <textarea
                rows={4}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="What did they do that was awesome?"
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm text-gray-800 dark:text-gray-200 outline-none focus:ring-2 focus:ring-amber-400 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white py-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-amber-500/30 cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">send</span>
              Send Appreciation (+10 pts)
            </button>
          </form>
        </div>

        {/* Message Templates Box */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm">auto_awesome</span>
            </div>
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">Quick Templates</h4>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">Click any template to fill your message:</p>
          <div className="space-y-2">
            {presetMessages.map((msg, idx) => (
              <button
                key={idx}
                onClick={() => handleApplyTemplate(msg)}
                className="w-full text-left p-3 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-violet-300 dark:hover:border-violet-700 hover:bg-violet-50 dark:hover:bg-violet-900/20 text-xs text-gray-600 dark:text-gray-400 hover:text-violet-700 dark:hover:text-violet-300 transition-all cursor-pointer line-clamp-2 font-medium"
              >
                "{msg}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Wall of Fame Feed (2/3 width) */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-white text-lg">workspace_premium</span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">Wall of Fame 🌟</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500">Appreciation feed from across the organisation</p>
            </div>
          </div>

          <div className="space-y-5">
            {recognitions.map((rec) => {
              const sender = getEmployee(rec.senderId);
              const receiver = getEmployee(rec.receiverId);
              const badgeGrad = badgeColors[rec.type] || 'from-indigo-500 to-violet-500';

              return (
                <div
                  key={rec.id}
                  className="bg-gray-50 dark:bg-gray-800/60 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 space-y-4 hover:shadow-md transition-shadow"
                >
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <img src={sender.avatar} alt={sender.name} className="w-9 h-9 rounded-full object-cover border-2 border-white shadow" />
                      <div className="leading-tight">
                        <p className="font-bold text-sm text-gray-900 dark:text-white">{sender.name}</p>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">{sender.role}</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/30 dark:to-violet-900/30 flex items-center justify-center">
                        <span className="material-symbols-outlined text-indigo-500 text-base">arrow_forward</span>
                      </div>
                      <img src={receiver.avatar} alt={receiver.name} className="w-9 h-9 rounded-full object-cover border-2 border-white shadow" />
                      <div className="leading-tight">
                        <p className="font-bold text-sm text-gray-900 dark:text-white">{receiver.name}</p>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">{receiver.role}</span>
                      </div>
                    </div>
                    <span className={`bg-gradient-to-r ${badgeGrad} text-white px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shrink-0 shadow-md`}>
                      {rec.type}
                    </span>
                  </div>

                  {/* Recognition Message */}
                  <div className={`text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 p-4 rounded-xl italic leading-relaxed border-l-4 bg-gradient-to-r from-transparent to-transparent`} style={{borderLeftColor: 'rgb(139 92 246)'}}>
                    &ldquo;{rec.message}&rdquo;
                  </div>

                  {/* Likes and Reactions toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      {/* Like button */}
                      <button
                        onClick={() => likeRecognition(rec.id)}
                        className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-all px-2.5 py-1 rounded-full active:scale-95 ${
                          rec.userLiked
                            ? 'text-rose-500 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800'
                            : 'text-gray-400 dark:text-gray-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 border border-transparent'
                        }`}
                      >
                        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: rec.userLiked ? "'FILL' 1" : "'FILL' 0" }}>
                          favorite
                        </span>
                        <span>{rec.likes}</span>
                      </button>

                      {/* Comment counter */}
                      <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                        <span className="material-symbols-outlined text-sm">comment</span>
                        <span>{rec.comments.length} Comments</span>
                      </div>
                    </div>

                    {/* Emoji Quick Reactions */}
                    <div className="flex gap-1.5 flex-wrap">
                      {rec.reactions.map((r, idx) => (
                        <button
                          key={idx}
                          onClick={() => reactToRecognition(rec.id, r.emoji)}
                          className={`px-2.5 py-1 rounded-full text-xs transition-all flex items-center gap-1 cursor-pointer active:scale-95 ${
                            r.userReacted
                              ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border border-violet-300 dark:border-violet-700'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-transparent hover:border-violet-200'
                          }`}
                        >
                          <span>{r.emoji}</span>
                          <span className="font-bold text-[10px]">{r.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comments Section */}
                  {rec.comments.length > 0 && (
                    <div className="space-y-2 pt-2 pl-4 border-l-2 border-violet-200 dark:border-violet-800">
                      {rec.comments.map((comm) => {
                        const commenter = getEmployee(comm.authorId);
                        return (
                          <div key={comm.id} className="flex gap-2 text-xs">
                            <img src={commenter.avatar} alt={commenter.name} className="w-6 h-6 rounded-full object-cover shrink-0 border border-gray-200" />
                            <div className="bg-white dark:bg-gray-900 p-2 rounded-xl flex-1 border border-gray-100 dark:border-gray-800">
                              <span className="font-bold text-gray-800 dark:text-gray-200">{commenter.name}</span>
                              <p className="text-gray-600 dark:text-gray-400 mt-0.5">{comm.text}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Add Comment Input Form */}
                  <form onSubmit={(e) => handleCommentSubmit(rec.id, e)} className="flex gap-2 items-center pt-1">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-white flex items-center justify-center font-black text-[10px] flex-shrink-0">
                      {currentUser.initials}
                    </div>
                    <input
                      type="text"
                      placeholder="Write a comment…"
                      value={commentInputs[rec.id] || ''}
                      onChange={(e) => setCommentInputs((prev) => ({ ...prev, [rec.id]: e.target.value }))}
                      className="bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-violet-300 dark:focus:border-violet-700 rounded-xl px-3 py-1.5 text-xs text-gray-800 dark:text-gray-200 flex-1 outline-none transition-colors"
                    />
                    <button type="submit" className="bg-gradient-to-r from-violet-500 to-indigo-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer hover:from-violet-400 hover:to-indigo-400">
                      Post
                    </button>
                  </form>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecognitionHub;
