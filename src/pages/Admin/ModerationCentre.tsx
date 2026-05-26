import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const ModerationCentre: React.FC = () => {
  const { recognitions, forumThreads, employees, deleteRecognition, deleteForumThread, deleteForumReply } = useApp();
  const [activeTab, setActiveTab] = useState<'recognitions' | 'forums'>('recognitions');
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);

  const getUserDetails = (userId: string) => {
    const found = employees.find((emp) => emp.id === userId);
    return { name: found?.name ?? 'Unknown User', avatar: found?.avatar ?? '', initials: found?.initials ?? 'UU' };
  };

  const handleDeleteRecognition = (id: string) => {
    if (window.confirm('Delete this peer appreciation?')) deleteRecognition(id);
  };
  const handleDeleteThread = (id: string) => {
    if (window.confirm('Delete this thread and all its replies?')) {
      deleteForumThread(id);
      if (selectedThreadId === id) setSelectedThreadId(null);
    }
  };
  const handleDeleteReply = (threadId: string, replyId: string) => {
    if (window.confirm('Delete this reply?')) deleteForumReply(threadId, replyId);
  };

  const selectedThread = forumThreads.find((t) => t.id === selectedThreadId);

  const THREAD_CAT_COLORS: Record<string, string> = {
    'Help & Support': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    'General Chat': 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    'Ideas & Feedback': 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
    'Project Updates': 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
    'Announcements': 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
  };

  return (
    <div className="space-y-8 animate-in">

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg">
          <span className="material-symbols-outlined text-white text-xl">gavel</span>
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Moderation Centre ⚖️</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Review peer appreciations and moderate forum discussions.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 gap-1">
        {[
          { key: 'recognitions', icon: 'workspace_premium', label: `Appreciation Wall (${recognitions.length})` },
          { key: 'forums', icon: 'forum', label: `Community Forum (${forumThreads.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex items-center gap-2 px-5 py-3 font-bold text-sm border-b-2 transition-all cursor-pointer rounded-t-xl -mb-px ${
              activeTab === tab.key
                ? 'border-red-500 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/10'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
            }`}
          >
            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Recognitions */}
      {activeTab === 'recognitions' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-lg">workspace_premium</span>
            </div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Recognition Wall Submissions</h2>
          </div>
          <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
            {recognitions.length === 0 ? (
              <div className="py-16 flex flex-col items-center text-gray-400 dark:text-gray-600">
                <span className="material-symbols-outlined text-5xl mb-3">thumb_up</span>
                <p className="text-sm">No recognition records found.</p>
              </div>
            ) : (
              recognitions.map((rec) => {
                const sender = getUserDetails(rec.senderId);
                const receiver = getUserDetails(rec.receiverId);
                return (
                  <div key={rec.id} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-100 dark:border-gray-700 flex justify-between gap-4 hover:shadow-sm transition-shadow">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-gray-900 dark:text-white">{sender.name}</span>
                        <span className="text-xs text-gray-400 dark:text-gray-500">→ appreciated →</span>
                        <span className="font-bold text-sm text-gray-900 dark:text-white">{receiver.name}</span>
                        <span className="ml-auto text-[10px] text-gray-400 dark:text-gray-500">{rec.date}</span>
                      </div>
                      <div className="bg-white dark:bg-gray-900 p-3 rounded-xl border border-gray-100 dark:border-gray-800">
                        <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider block mb-1">{rec.type}</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed">"{rec.message}"</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteRecognition(rec.id)}
                      className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                      title="Delete appreciation"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Tab: Forums */}
      {activeTab === 'forums' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Thread list */}
          <div className="lg:col-span-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-lg">forum</span>
              </div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Discussion Threads</h2>
            </div>
            <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
              {forumThreads.length === 0 ? (
                <div className="py-12 text-center text-gray-400 dark:text-gray-600">
                  <span className="material-symbols-outlined text-5xl block mb-2">forum</span>
                  <p className="text-sm">No forum threads found.</p>
                </div>
              ) : (
                forumThreads.map((thr) => {
                  const author = getUserDetails(thr.authorId);
                  const isSelected = selectedThreadId === thr.id;
                  return (
                    <div
                      key={thr.id}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700'
                          : 'bg-gray-50 dark:bg-gray-800/60 border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800'
                      }`}
                      onClick={() => setSelectedThreadId(thr.id)}
                    >
                      <div className="flex justify-between gap-3">
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${THREAD_CAT_COLORS[thr.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                              {thr.category}
                            </span>
                            <span className="text-[10px] text-gray-400 dark:text-gray-500">By {author.name} · {thr.date}</span>
                          </div>
                          <h3 className="font-bold text-sm text-gray-900 dark:text-white leading-snug">{thr.title}</h3>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{thr.repliesCount} comments · {thr.views} views</p>
                        </div>
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <button onClick={() => setSelectedThreadId(thr.id)} className="w-8 h-8 flex items-center justify-center rounded-xl text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer" title="Inspect replies">
                            <span className="material-symbols-outlined text-base">visibility</span>
                          </button>
                          <button onClick={() => handleDeleteThread(thr.id)} className="w-8 h-8 flex items-center justify-center rounded-xl text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer" title="Delete thread">
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Reply inspector */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-violet-600 dark:text-violet-400 text-lg">comment</span>
              </div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Reply Inspector</h2>
            </div>
            <div className="p-6">
              {!selectedThread ? (
                <div className="py-12 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl">
                  <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-700 block mb-2">touch_app</span>
                  <p className="text-sm text-gray-400 dark:text-gray-600">Select a thread to review replies</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">Auditing</p>
                    <p className="font-bold text-sm text-gray-900 dark:text-white line-clamp-2">{selectedThread.title}</p>
                  </div>
                  <div className="space-y-2 max-h-[420px] overflow-y-auto">
                    {selectedThread.replies.length === 0 ? (
                      <p className="text-sm text-gray-400 dark:text-gray-600 text-center py-6">No replies yet.</p>
                    ) : (
                      selectedThread.replies.map((rep) => {
                        const author = getUserDetails(rep.authorId);
                        return (
                          <div key={rep.id} className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-700">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <span className="font-bold text-xs text-gray-900 dark:text-white">{author.name}</span>
                                <span className="text-[9px] text-gray-400 dark:text-gray-500 block">{rep.date}</span>
                              </div>
                              <button onClick={() => handleDeleteReply(selectedThread.id, rep.id)} className="w-7 h-7 flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer" title="Delete reply">
                                <span className="material-symbols-outlined text-sm">delete</span>
                              </button>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{rep.text}</p>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ModerationCentre;
