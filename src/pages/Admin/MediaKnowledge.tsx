import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const inputClass = "w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all";
const labelClass = "block text-[10px] font-black text-gray-450 dark:text-gray-500 uppercase tracking-widest mb-1.5";

const MediaKnowledge: React.FC = () => {
  const { handbookCategories, faqItems, addFAQ, deleteFAQ, addAlbum, addPolicy } = useApp();

  // FAQ Form State
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [faqCategory, setFaqCategory] = useState('HR');

  // Policy Form State
  const [policyCatId, setPolicyCatId] = useState('cat-ethics');
  const [policyName, setPolicyName] = useState('');
  const [policySize, setPolicySize] = useState('1.5 MB');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Album Form State
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumCover, setAlbumCover] = useState('');
  const [albumPhotosStr, setAlbumPhotosStr] = useState('');

  // Status Alerts
  const [successMsg, setSuccessMsg] = useState('');

  const handleFAQSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion || !faqAnswer) return;

    addFAQ(faqQuestion, faqAnswer, faqCategory);
    setFaqQuestion('');
    setFaqAnswer('');
    
    showSuccess('New FAQ item published successfully!');
  };

  const handlePolicySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!policyName) return;

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress animation
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          addPolicy(policyCatId, policyName, policySize);
          setUploading(false);
          setPolicyName('');
          showSuccess('Corporate policy file uploaded and cataloged!');
          return 0;
        }
        return prev + 25;
      });
    }, 30);
  };

  const handleAlbumSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumTitle) return;

    const photos = albumPhotosStr
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    addAlbum(albumTitle, albumCover, photos);
    setAlbumTitle('');
    setAlbumCover('');
    setAlbumPhotosStr('');

    showSuccess('New photo album published to Gallery!');
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          Resources & Media Manager 📚
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
          Publish knowledge handbook PDFs, configure FAQs, and upload team event albums.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-350 rounded-2xl border border-indigo-200 dark:border-indigo-850 flex items-center gap-3 text-sm font-semibold shadow-sm">
          <span className="material-symbols-outlined">library_add</span>
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Section 1: Policies & Handbooks */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-500">picture_as_pdf</span>
            Handbook Policy Upload
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Upload policies directly to handbook sections. Files will appear instantly inside the Knowledge Hub.
          </p>

          <form onSubmit={handlePolicySubmit} className="space-y-4 pt-2">
            <div>
              <label className={labelClass}>
                Policy Category
              </label>
              <select
                value={policyCatId}
                onChange={(e) => setPolicyCatId(e.target.value)}
                className={inputClass}
              >
                {handbookCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.fileCount} files)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                Document Name *
              </label>
              <input
                type="text"
                required
                value={policyName}
                onChange={(e) => setPolicyName(e.target.value)}
                placeholder="e.g. Remote_Stipend_Guidelines_2026.pdf"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>
                  File Size (Approx)
                </label>
                <input
                  type="text"
                  value={policySize}
                  onChange={(e) => setPolicySize(e.target.value)}
                  placeholder="1.2 MB"
                  className={inputClass}
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full bg-indigo-600 text-white disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-500 font-bold py-2.5 rounded-xl text-sm shadow-md cursor-pointer hover:bg-indigo-500 active:scale-95 transition-all"
                >
                  {uploading ? 'Uploading...' : 'Simulate Upload'}
                </button>
              </div>
            </div>

            {uploading && (
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-gray-500 dark:text-gray-400 font-bold">
                  <span>Uploading to cloud servers</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-150"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Section 2: FAQ Manager */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-500">help</span>
            FAQ Configuration
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Create or delete FAQ items cataloged in the Knowledge Hub accordion layout.
          </p>

          <form onSubmit={handleFAQSubmit} className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>
                  FAQ Category
                </label>
                <select
                  value={faqCategory}
                  onChange={(e) => setFaqCategory(e.target.value)}
                  className={inputClass}
                >
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="IT">IT Support</option>
                  <option value="Security">Security</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Question *
              </label>
              <input
                type="text"
                required
                value={faqQuestion}
                onChange={(e) => setFaqQuestion(e.target.value)}
                placeholder="Question text..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Answer *
              </label>
              <textarea
                required
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="Answer text..."
                className={`${inputClass} h-20 resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-650 hover:bg-indigo-600 text-white py-2.5 rounded-xl font-bold text-sm cursor-pointer shadow-md active:scale-95 transition-all"
            >
              Publish FAQ Entry
            </button>
          </form>

          {/* Delete FAQ Quick View */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
            <span className="font-bold text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-2">
              Active FAQ Catalog ({faqItems.length})
            </span>
            <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
              {faqItems.map((faq) => (
                <div key={faq.id} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-150 dark:border-gray-800">
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate flex-1 pr-2">
                    {faq.question}
                  </p>
                  <button
                    onClick={() => deleteFAQ(faq.id)}
                    className="material-symbols-outlined text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded-lg text-base cursor-pointer transition-all"
                  >
                    delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3: Photo Album Creator */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-500">collections</span>
            Gallery Album Creator
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Add team events and celebration folders directly into the responsive Media Gallery grid.
          </p>

          <form onSubmit={handleAlbumSubmit} className="space-y-4 pt-2">
            <div>
              <label className={labelClass}>
                Album Title *
              </label>
              <input
                type="text"
                required
                value={albumTitle}
                onChange={(e) => setAlbumTitle(e.target.value)}
                placeholder="e.g. Q4 Kickoff & BBQ"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Cover Image URL
              </label>
              <input
                type="url"
                value={albumCover}
                onChange={(e) => setAlbumCover(e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Photo URLs (comma separated)
              </label>
              <textarea
                value={albumPhotosStr}
                onChange={(e) => setAlbumPhotosStr(e.target.value)}
                placeholder="https://url1.jpg, https://url2.jpg..."
                className={`${inputClass} h-24 resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-650 hover:bg-indigo-600 text-white py-2.5 rounded-xl font-bold text-sm cursor-pointer shadow-md active:scale-95 transition-all"
            >
              Create Gallery Album
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default MediaKnowledge;
