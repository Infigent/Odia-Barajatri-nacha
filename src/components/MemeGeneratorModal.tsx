import React, { useState } from 'react';
import { RETRO_MEMES } from '../data/barajatriData';
import { RetroWindow } from './RetroWindow';
import { playCoinSound } from '../utils/webAudioSynth';

interface MemeGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemeGeneratorModal: React.FC<MemeGeneratorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextMeme = () => {
    playCoinSound();
    setCurrentIndex((prev) => (prev + 1) % RETRO_MEMES.length);
  };

  const currentMeme = RETRO_MEMES[currentIndex];

  return (
    <RetroWindow title="VIRAL BARAJATRI MEMES & QUOTES" icon="🤡" isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-3">
        {/* Tag Badge */}
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="rounded bg-yellow-400 px-2 py-0.5 font-bold text-black border border-black">
            [{currentMeme.tag}]
          </span>
          <span className="text-gray-500 font-bold">
            {currentIndex + 1} / {RETRO_MEMES.length}
          </span>
        </div>

        {/* Meme Quote Box */}
        <div className="rounded border-2 border-dashed border-gray-500 bg-yellow-50 p-4 shadow-inner">
          <p className="font-mono text-xs font-black text-gray-900 leading-relaxed">
            "{currentMeme.quote}"
          </p>
          <p className="mt-2 text-sm font-bold text-blue-900 border-t border-yellow-200 pt-2 font-sans">
            🇮🇳 {currentMeme.odiaQuote}
          </p>
          <p className="mt-2 font-mono text-[11px] text-gray-600 text-right font-bold">
            — {currentMeme.author}
          </p>
        </div>

        {/* Shuffle Button */}
        <div className="flex justify-end gap-2 mt-1">
          <button
            onClick={handleNextMeme}
            className="border-2 border-t-white border-l-white border-r-gray-800 border-b-gray-800 bg-cyan-600 px-4 py-1.5 font-mono text-xs font-bold text-white hover:bg-cyan-500"
          >
            NEXT MEME QUOTE 🎲
          </button>
        </div>
      </div>
    </RetroWindow>
  );
};
