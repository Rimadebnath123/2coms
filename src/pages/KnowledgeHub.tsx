import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, Toast } from '../components/UI/InteractiveWidgets';

const forumCategories = ['All Categories', 'IT Support', 'Security', 'Product Feedback', 'HR & Benefits', 'General'];

const KnowledgeHub: React.FC = () => {
  const {
    employees,
    forumThreads,
    addForumThread,
    addReplyToForumThread,
    handbookCategories,
    faqItems,
  } = useApp();

  // Search and folder states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  
  // Download simulation states
  const [downloadingFile, setDownloadingFile] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Forum States
  const [activeForumCategory, setActiveForumCategory] = useState('All Categories');
  const [expandedThreadId, setExpandedThreadId] = useState<string | null>(null);
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadCategory, setNewThreadCategory] = useState('IT Support');
  const [newThreadBody, setNewThreadBody] = useState('');
  const [replyInputs, setReplyInputs] = useState<{ [key: string]: string }>({});

  // FAQ Accordion State
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // Get employee helper
  const getEmployeeName = (id: string) => {
    return employees.find((emp) => emp.id === id)?.name || 'Teammate';
  };

  // Simulate file download progress
  const triggerDownload = (fileName: string) => {
    if (downloadingFile) return;
    setDownloadingFile(fileName);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadingFile(null);
            setToastMessage(`Successfully downloaded ${fileName}!`);
          }, 100);
          return 100;
        }
        return prev + 20;
      });
    }, 40);
  };

  // Thread Form Submit
  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreadTitle.trim() || !newThreadBody.trim()) {
      setToastMessage('Please enter both title and body.');
      return;
    }

    addForumThread(newThreadTitle, newThreadCategory, newThreadBody);
    setToastMessage('Discussion thread created successfully!');
    setShowNewThreadModal(false);
    
    // Reset forms
    setNewThreadTitle('');
    setNewThreadCategory('IT Support');
    setNewThreadBody('');
  };

  // Forum Reply Submit
  const handleReplySubmit = (threadId: string, e: React.FormEvent) => {
    e.preventDefault();
    const replyText = replyInputs[threadId] || '';
    if (!replyText.trim()) return;

    addReplyToForumThread(threadId, replyText);
    setReplyInputs((prev) => ({ ...prev, [threadId]: '' }));
    setToastMessage('Reply posted successfully!');
  };

  // Filtered Forum threads
  const filteredThreads = forumThreads.filter((thr) => {
    const matchesCategory =
      activeForumCategory === 'All Categories' || thr.category === activeForumCategory;
    const matchesSearch =
      thr.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thr.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filtered FAQs
  const filteredFaqs = faqItems.filter((faq) => {
    const query = faqSearchQuery.toLowerCase();
    return (
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-margin-desktop animate-in fade-in duration-300">
      {/* Toast notifications */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
          type="success"
        />
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">hub</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Knowledge Hub 📚</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Centralized policies, reference manuals, and community discussion boards.</p>
          </div>
        </div>
      </div>

      {/* Split Layout: Folders + Discussions vs Helpdesk Accordion */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Left Column (2/3 width): Folders + Forum */}
        <div className="lg:col-span-2 space-y-gutter">
          
          {/* Folders and Policies */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
              <span className="material-symbols-outlined text-pink-600 dark:text-pink-400 text-2xl">folder</span>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                Corporate Policies & Guides
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {handbookCategories.map((folder) => {
                const isSelected = selectedFolderId === folder.id;
                return (
                  <div
                    key={folder.id}
                    className={`p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300 border-pink-400 dark:border-pink-700'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:border-pink-400 dark:hover:border-pink-600 hover:shadow-sm'
                    }`}
                  >
                    <div
                      className="flex justify-between items-start cursor-pointer select-none"
                      onClick={() => setSelectedFolderId(isSelected ? null : folder.id)}
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-base text-gray-900 dark:text-white truncate">{folder.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-snug opacity-80">{folder.description}</p>
                      </div>
                      <span className="material-symbols-outlined shrink-0 opacity-80">
                        {isSelected ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                      </span>
                    </div>

                    {/* Folder files list, visible when expanded */}
                    {isSelected && (
                      <div className="mt-4 pt-3 border-t border-gray-300 dark:border-gray-700 space-y-2.5 animate-in fade-in duration-200">
                        {folder.files.map((file, fIdx) => {
                          const isDownloading = downloadingFile === file.name;
                          return (
                            <div
                              key={fIdx}
                              className="flex items-center justify-between gap-4 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs text-gray-700 dark:text-gray-300"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="material-symbols-outlined text-sm opacity-60">description</span>
                                <span className="font-semibold truncate">{file.name}</span>
                                <span className="opacity-60">({file.size})</span>
                              </div>

                              {isDownloading ? (
                                <div className="flex items-center gap-2 shrink-0">
                                  <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                    <div className="bg-blue-500 h-1.5 transition-all duration-100" style={{ width: `${downloadProgress}%` }} />
                                  </div>
                                  <span className="font-bold text-[10px] text-gray-900 dark:text-white">{downloadProgress}%</span>
                                </div>
                              ) : (
                                <button
                                  onClick={() => triggerDownload(file.name)}
                                  className="text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5 shrink-0"
                                >
                                  Download <span className="material-symbols-outlined text-xs">download</span>
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Forum Discussion Board */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">forum</span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Community Discussion Board
                </h3>
              </div>
              <div className="flex gap-3 items-center w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search threads..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-900 dark:text-white focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 w-40 outline-none placeholder:text-gray-500"
                />
                <button
                  onClick={() => setShowNewThreadModal(true)}
                  className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 px-4 py-2 rounded-lg text-xs font-bold transition-all scale-100 hover:scale-[1.02] active:scale-95 flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">add</span> Start Thread
                </button>
              </div>
            </div>

            {/* Forum category filter tabs */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {forumCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveForumCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    (cat === 'All Categories' && activeForumCategory === 'All Categories') || activeForumCategory === cat
                      ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                      : 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Threads List */}
            {filteredThreads.length === 0 ? (
              <div className="py-12 text-center text-gray-600 dark:text-gray-400">
                <span className="material-symbols-outlined text-4xl opacity-50 mb-2">comments_disabled</span>
                <p className="font-medium text-sm">No discussion threads found in this category.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredThreads.map((thread) => {
                  const authorName = getEmployeeName(thread.authorId);
                  const isExpanded = expandedThreadId === thread.id;

                  return (
                    <div
                      key={thread.id}
                      className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 space-y-3"
                    >
                      <div
                        className="flex justify-between items-start cursor-pointer select-none"
                        onClick={() => setExpandedThreadId(isExpanded ? null : thread.id)}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold">
                              {thread.category}
                            </span>
                            <span className="text-xs text-gray-600 dark:text-gray-400">
                              Started by {authorName} • {thread.date}
                            </span>
                          </div>
                          <h4 className="font-bold text-base text-gray-900 dark:text-white mt-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            {thread.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-4 shrink-0 text-gray-600 dark:text-gray-400 text-xs font-bold">
                          <span className="flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-sm">visibility</span> {thread.views + (isExpanded ? 1 : 0)}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-sm">chat_bubble</span> {thread.replies.length}
                          </span>
                          <span className="material-symbols-outlined">
                            {isExpanded ? 'expand_less' : 'expand_more'}
                          </span>
                        </div>
                      </div>

                      {/* Expanded Replies board */}
                      {isExpanded && (
                        <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700 animate-in fade-in duration-200">
                          {/* Replies listing */}
                          <div className="space-y-3 pl-4 border-l-2 border-blue-500 dark:border-blue-400">
                            {thread.replies.map((reply, rIdx) => {
                              const replyAuthor = employees.find((emp) => emp.id === reply.authorId) || employees[0];
                              const isFirst = rIdx === 0;

                              return (
                                <div key={reply.id} className="space-y-1">
                                  <div className="flex items-center gap-2 text-[10px] text-gray-600 dark:text-gray-400">
                                    <span className="font-bold text-gray-900 dark:text-white">
                                      {replyAuthor.name} ({replyAuthor.role})
                                    </span>
                                    <span>• {reply.date}</span>
                                    {isFirst && <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 px-1.5 py-0.5 rounded font-bold text-[8px]">OP</span>}
                                  </div>
                                  <p className="text-xs text-gray-800 dark:text-gray-200 leading-relaxed bg-white dark:bg-gray-900 p-2.5 rounded-lg font-medium border border-gray-100 dark:border-gray-800">
                                    {reply.text}
                                  </p>
                                </div>
                              );
                            })}
                          </div>

                          {/* Reply write form */}
                          <form
                            onSubmit={(e) => handleReplySubmit(thread.id, e)}
                            className="flex gap-2.5 items-center pt-2"
                          >
                            <input
                              type="text"
                              placeholder="Write a reply..."
                              value={replyInputs[thread.id] || ''}
                              onChange={(e) =>
                                setReplyInputs((prev) => ({
                                  ...prev,
                                  [thread.id]: e.target.value,
                                }))
                              }
                              className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-900 dark:text-white focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 flex-1 outline-none placeholder:text-gray-500"
                            />
                            <button
                              type="submit"
                              className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
                            >
                              Reply
                            </button>
                          </form>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (1/3 width): FAQ Helpdesk */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between transition-colors duration-200">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-gray-200 dark:border-gray-700 mb-4">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">help_outline</span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Helpdesk FAQ
              </h3>
            </div>

            {/* FAQ Search */}
            <input
              type="text"
              placeholder="Search help topics..."
              value={faqSearchQuery}
              onChange={(e) => setFaqSearchQuery(e.target.value)}
              className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 w-full mb-6 outline-none placeholder:text-gray-500"
            />

            {/* Accordion List */}
            {filteredFaqs.length === 0 ? (
              <div className="py-6 text-center text-gray-600 dark:text-gray-400 text-xs">
                <span className="material-symbols-outlined opacity-50 text-2xl mb-1">search_off</span>
                <p>No matching FAQs found.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFaqs.map((faq) => {
                  const isExpanded = expandedFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="border-b border-gray-200 dark:border-gray-700 last:border-0 pb-3"
                    >
                      <div
                        onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                        className="flex justify-between items-start gap-4 cursor-pointer select-none py-1 group"
                      >
                        <p className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                          {faq.question}
                        </p>
                        <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-base">
                          {isExpanded ? 'remove' : 'add'}
                        </span>
                      </div>
                      {isExpanded && (
                        <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg font-medium animate-in fade-in duration-200">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-700 text-center">
            <p className="text-[10px] text-gray-600 dark:text-gray-400 mb-2">
              Still need assistance?
            </p>
            <a
              href="mailto:support@pulse.com"
              className="inline-block bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-200 dark:hover:bg-blue-900/60 transition-colors"
            >
              Contact IT Helpdesk
            </a>
          </div>
        </div>
      </div>

      {/* Start Thread Modal */}
      <Modal isOpen={showNewThreadModal} onClose={() => setShowNewThreadModal(false)} title="Start Discussion Thread">
        <form onSubmit={handleCreateThread} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">
              DISCUSSION TITLE
            </label>
            <input
              type="text"
              placeholder="What is your topic or question?"
              value={newThreadTitle}
              onChange={(e) => setNewThreadTitle(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 placeholder:text-gray-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">
              CATEGORY
            </label>
            <select
              value={newThreadCategory}
              onChange={(e) => setNewThreadCategory(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 cursor-pointer"
            >
              {forumCategories.slice(1).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">
              DESCRIPTION / BODY TEXT
            </label>
            <textarea
              rows={5}
              placeholder="Elaborate on your question or idea so others can help..."
              value={newThreadBody}
              onChange={(e) => setNewThreadBody(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none placeholder:text-gray-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowNewThreadModal(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-xs font-bold hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              Post Thread (+10 pts)
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default KnowledgeHub;
