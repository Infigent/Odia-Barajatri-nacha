import React, { useState, useEffect } from 'react';
import { getAudioContext, playAirHorn } from '../utils/webAudioSynth';

interface SplashScreenProps {
  onEnter: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsReady(true);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  const handleStart = () => {
    getAudioContext();
    playAirHorn();
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-950 via-gray-950 to-black p-4 text-center">
      {/* Retro Title Logo */}
      <div className="relative mb-6">
        <div className="text-4xl sm:text-6xl font-black font-mono tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-500 to-cyan-400 drop-shadow-[0_0_25px_rgba(255,235,59,0.8)] animate-pulse">
          ODIA BARAJATRI NACHA
        </div>
        <div className="mt-2 text-sm sm:text-base font-mono font-bold text-cyan-300 tracking-wider">
          🔊 10000 WATT RETRO DJ SOUND TRUCK EXPERIENCE 🥁
        </div>
      </div>

      {/* Cassette / Sound Box Pixel Icon */}
      <div className="my-6 relative flex items-center justify-center">
        <div className="text-7xl animate-bounce">🚚</div>
        <div className="absolute -top-3 -right-3 text-3xl animate-spin" style={{ animationDuration: '3s' }}>
          💿
        </div>
      </div>

      {/* Retro Loading Progress Bar */}
      <div className="w-full max-w-md rounded-lg border-2 border-yellow-400 bg-gray-900 p-2 shadow-2xl">
        <div className="flex justify-between font-mono text-xs text-yellow-300 mb-1">
          <span>BOOTING BASS BOOSTER 5000...</span>
          <span>{progress}%</span>
        </div>
        <div className="h-5 w-full overflow-hidden rounded bg-gray-800 p-0.5 border border-gray-700">
          <div
            className="h-full rounded bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Start Button */}
      {isReady && (
        <button
          onClick={handleStart}
          className="mt-8 transform rounded-xl border-4 border-yellow-300 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 px-8 py-4 font-mono text-lg font-black text-black shadow-[0_0_30px_rgba(255,235,59,0.8)] transition-all hover:scale-110 active:scale-95 animate-pulse"
        >
          🚀 PRESS START / ENTER BARAJATRI!
        </button>
      )}

      <div className="mt-8 font-mono text-[11px] text-gray-500">
        [ RETRO ODISHA WEDDING PROCESSION ARCHIVE • 1998 EDITION ]
      </div>
    </div>
  );
};
