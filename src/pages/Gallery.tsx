import React, { useState } from 'react';
import { Modal } from '../components/UI/InteractiveWidgets';
import { useApp } from '../context/AppContext';
import { videos, polaroids } from '../data/mockData';

const MediaGallery: React.FC = () => {
  const { albums } = useApp();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const activeAlbum = albums.find((alb) => alb.id === selectedAlbumId);
  const activeVideo = videos.find((vid) => vid.id === playingVideoId);

  const handleNextImage = () => {
    if (lightboxImageIndex === null || !activeAlbum) return;
    setLightboxImageIndex((prev) => (prev! + 1) % activeAlbum.photos.length);
  };

  const handlePrevImage = () => {
    if (lightboxImageIndex === null || !activeAlbum) return;
    setLightboxImageIndex(
      (prev) => (prev! - 1 + activeAlbum.photos.length) % activeAlbum.photos.length
    );
  };

  return (
    <div className="space-y-margin-desktop animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">gallery_thumbnail</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Media Gallery 📸</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Relive team milestones, watch official briefings, and view shared memories.</p>
          </div>
        </div>
      </div>

      {/* Section 1: Social polaroids board */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-6">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
          <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-2xl">photo_camera</span>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Shared Social Snaps
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter">
          {polaroids.map((pol) => (
            <div
              key={pol.id}
              className="bg-white dark:bg-neutral-800 p-4 pb-6 rounded shadow-md hover:shadow-lg hover:-rotate-1 transition-all duration-300 border border-neutral-200 dark:border-neutral-700"
            >
              <div className="aspect-square w-full overflow-hidden rounded mb-4">
                <img
                  src={pol.image}
                  alt={pol.caption}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <p className="font-handwriting text-center text-neutral-800 dark:text-neutral-100 text-sm font-semibold select-none">
                {pol.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Event Albums & Video Briefings split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Left 2 Columns: Event Albums */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
            <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-2xl">collections</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Event Albums
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
            {albums.map((alb) => (
              <div
                key={alb.id}
                onClick={() => setSelectedAlbumId(alb.id)}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-rose-400 dark:hover:border-rose-600 hover:shadow-md transition-all group"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={alb.coverImage}
                    alt={alb.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent flex items-end p-4">
                    <span className="bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 text-[10px] font-bold px-2 py-0.5 rounded">
                      {alb.photoCount} Photos
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-base text-gray-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                    {alb.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Uploaded {alb.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Video Briefings */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
            <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-2xl">video_library</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Video Briefings
            </h3>
          </div>

          <div className="space-y-4">
            {videos.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setPlayingVideoId(vid.id)}
                className="relative bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-rose-400 dark:hover:border-rose-600 transition-all group"
              >
                <div className="relative aspect-video w-full">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900/20 group-hover:bg-gray-900/40 transition-all">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-800 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-3xl">play_arrow</span>
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-neutral-900/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="font-bold text-xs text-gray-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors line-clamp-1">
                    {vid.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Album Photo Grid Modal */}
      {activeAlbum && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedAlbumId(null)}
          title={`Album: ${activeAlbum.title}`}
          size="lg"
        >
          <div className="space-y-4">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Created {activeAlbum.date} • Click an image to view in lightbox.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {activeAlbum.photos.map((photo, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxImageIndex(idx)}
                  className="aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 cursor-zoom-in group hover:opacity-95 transition-opacity"
                >
                  <img
                    src={photo}
                    alt={`Photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* Lightbox Carousel Navigation Modal */}
      {lightboxImageIndex !== null && activeAlbum && (
        <Modal
          isOpen={true}
          onClose={() => setLightboxImageIndex(null)}
          title={`Photo ${lightboxImageIndex + 1} of ${activeAlbum.photos.length}`}
          size="lg"
        >
          <div className="flex flex-col items-center gap-4">
            {/* Image box */}
            <div className="relative w-full max-h-[60vh] flex items-center justify-center bg-black rounded-lg overflow-hidden border border-gray-800">
              <img
                src={activeAlbum.photos[lightboxImageIndex]}
                alt="Lightbox View"
                className="max-w-full max-h-[55vh] object-contain"
              />

              {/* Navigation controls overlay */}
              <button
                onClick={handlePrevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center select-none text-2xl font-bold cursor-pointer"
              >
                ‹
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center select-none text-2xl font-bold cursor-pointer"
              >
                ›
              </button>
            </div>

            <div className="text-center font-semibold text-xs text-gray-500 dark:text-gray-400">
              Use arrow keys or click overlay arrows to navigate
            </div>
          </div>
        </Modal>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <Modal
          isOpen={true}
          onClose={() => setPlayingVideoId(null)}
          title={activeVideo.title}
          size="lg"
        >
          <div className="space-y-4">
            <div className="aspect-video w-full bg-black rounded-lg overflow-hidden border border-gray-800 shadow-inner">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full"
              />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Now streaming official briefing session. Duration: {activeVideo.duration}
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MediaGallery;
