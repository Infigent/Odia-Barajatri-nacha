import React, { useState } from 'react';
import { SOUND_FX_LIST } from '../data/barajatriData';
import {
  playAirHorn,
  playDholBass,
  playMahuriSound,
  playWhistle,
  playCrackerExplosion,
  playNaginDanceTune,
  playCoinSound,
  playVocalQuoteFX
} from '../utils/webAudioSynth';

interface RetroSoundboardProps {
  onTriggerFireworks: () => void;
  onTriggerFlowerShower: () => void;
}

export const RetroSoundboard: React.FC<RetroSoundboardProps> = ({
  onTriggerFireworks,
  onTriggerFlowerShower,
}) => {
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const handleSoundClick = (soundId: string) => {
    setActiveButton(soundId);
    setTimeout(() => setActiveButton(null), 300);

    switch (soundId) {
      case 'horn':
        playAirHorn();
        break;
      case 'dhol':
        playDholBass();
        break;
      case 'mahuri':
        playMahuriSound();
        break;
      case 'cetti':
        playWhistle();
        break;
      case 'cracker':
        playCrackerExplosion();
        break;
      case 'nagin':
        playNaginDanceTune();
        break;
      case 'coin':
        playCoinSound();
        break;
      case 'vocal':
        playVocalQuoteFX();
        break;
      default:
        playDholBass();
    }
  };

  return (
    <div className="rounded-xl border-4 border-cyan-400 bg-gradient-to-b from-gray-900 to-black p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b-2 border-cyan-500/40 pb-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="animate-pulse text-2xl">🔊</span>
          <div>
            <h3 className="font-mono text-sm font-black tracking-wider text-cyan-300 uppercase">
              RETRO SOUNDBOARD & FX
            </h3>
            <p className="text-[10px] text-gray-400 font-mono">
              [ 10000 WATT SOUND BOX CONTROLLER ]
            </p>
          </div>
        </div>

        {/* Fireworks & Flower Shower Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onTriggerFireworks}
            className="flex items-center gap-1.5 rounded-lg border-2 border-yellow-400 bg-gradient-to-r from-red-600 via-amber-500 to-yellow-500 px-3 py-1.5 font-mono text-xs font-bold text-black shadow-md transition-all hover:scale-105 active:scale-95"
          >
            <span>🎆</span>
            <span>DIGITAL FIREWORKS</span>
          </button>

          <button
            onClick={onTriggerFlowerShower}
            className="flex items-center gap-1.5 rounded-lg border-2 border-emerald-400 bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1.5 font-mono text-xs font-bold text-white shadow-md transition-all hover:scale-105 active:scale-95"
          >
            <span>💸</span>
            <span>PAISA & FLOWER SHOWER</span>
          </button>
        </div>
      </div>

      {/* Sound Effect Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {SOUND_FX_LIST.map((fx) => {
          const isActive = activeButton === fx.id;
          return (
            <button
              key={fx.id}
              onClick={() => handleSoundClick(fx.id)}
              className={`group relative flex flex-col items-center justify-center rounded-lg border-2 p-3 transition-all duration-150 ${
                isActive
                  ? 'scale-95 border-yellow-300 bg-yellow-400 text-black shadow-[0_0_15px_rgba(255,235,59,0.8)]'
                  : 'border-cyan-500/60 bg-gray-900/80 text-cyan-100 hover:border-cyan-300 hover:bg-cyan-950/60 hover:shadow-[0_0_10px_rgba(0,229,255,0.4)]'
              }`}
            >
              <span className="text-2xl transition-transform group-hover:scale-110">
                {fx.icon}
              </span>
              <span className="mt-1 font-mono text-xs font-bold">
                {fx.name}
              </span>
              <span className="text-[10px] text-cyan-300 font-semibold opacity-90">
                {fx.labelOdia}
              </span>

              {/* Speaker wave indicator */}
              {isActive && (
                <span className="absolute top-1 right-1 text-[10px] animate-ping text-yellow-300">
                  ⚡
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
