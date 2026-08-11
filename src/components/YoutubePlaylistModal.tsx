import React from 'react';
import { YOUTUBE_PLAYLIST_URL } from '../data/barajatriData';

interface YoutubePlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const YoutubePlaylistModal: React.FC<YoutubePlaylistModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-xl rounded-t border-2 border-t-white border-l-white border-r-gray-900 border-b-gray-900 bg-gray-200 p-1 shadow-2xl">
        {/* Title Bar */}
        <div className="flex items-center justify-between bg-gradient-to-r from-red-800 to-red-900 px-2 py-1 text-white select-none">
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <span>🔴</span>
            <span>YOUTUBE MUSIC BARAJATRI PLAYLIST</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-4 w-4 items-center justify-center bg-red-600 font-mono text-xs font-bold text-white hover:bg-red-500"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="border border-t-gray-800 border-l-gray-800 border-r-white border-b-white bg-gray-100 p-4 text-gray-900">
          <div className="flex items-center gap-3 mb-4 rounded bg-red-50 p-3 border border-red-300">
            <span className="text-3xl">🎧</span>
            <div>
              <h4 className="font-mono text-xs font-bold text-red-900">
                OFFICIAL BARAJATRI YOUTUBE PLAYLIST
              </h4>
              <p className="text-[11px] text-red-700 font-sans mt-0.5">
                Curated high-voltage Odia & Sambalpuri wedding dance tracks!
              </p>
            </div>
          </div>

          <div className="rounded border border-gray-400 bg-white p-3 font-mono text-xs mb-4">
            <div className="text-[11px] font-bold text-gray-600 mb-1">Playlist URL:</div>
            <a
              href={YOUTUBE_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline font-semibold break-all hover:text-blue-900"
            >
              {YOUTUBE_PLAYLIST_URL}
            </a>
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={onClose}
              className="border-2 border-t-white border-l-white border-r-gray-800 border-b-gray-800 bg-gray-300 px-3 py-1 font-mono text-xs font-bold text-black"
            >
              CLOSE
            </button>
            <a
              href={YOUTUBE_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-t-white border-l-white border-r-gray-800 border-b-gray-800 bg-red-600 px-4 py-1 font-mono text-xs font-bold text-white hover:bg-red-500 flex items-center gap-1"
            >
              <span>OPEN IN YT MUSIC</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
