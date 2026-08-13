import { useState, useRef, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { fetchAndIncrementVisitorCount } from './utils/visitorCounter';
import { SplashScreen } from './components/SplashScreen';
import { MarqueeTicker } from './components/MarqueeTicker';
import { DJTruckScene } from './components/DJTruckScene';
import { RetroSoundboard } from './components/RetroSoundboard';
import { MusicPlayer } from './components/MusicPlayer';
import { FireworksCanvas, FireworksHandle } from './components/FireworksCanvas';
import { RetroWindow } from './components/RetroWindow';
import { RetroGuestbook } from './components/RetroGuestbook';
import { MemeGeneratorModal } from './components/MemeGeneratorModal';
import { YoutubePlaylistModal } from './components/YoutubePlaylistModal';
import { playAirHorn, playCoinSound } from './utils/webAudioSynth';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [laserMode, setLaserMode] = useState<'normal' | 'strobe' | 'rainbow'>('rainbow');
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [currentTrackTitle, setCurrentTrackTitle] = useState('SAMBALPURI NON-STOP REMIX');
  const [currentTime, setCurrentTime] = useState('');
  const [visitorCount, setVisitorCount] = useState<number>(8492);

  // Modal Window States
  const [isGuestbookOpen, setIsGuestbookOpen] = useState(false);
  const [isMemesOpen, setIsMemesOpen] = useState(false);
  const [isYoutubeOpen, setIsYoutubeOpen] = useState(false);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  // Fireworks Ref
  const fireworksRef = useRef<FireworksHandle | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);

    fetchAndIncrementVisitorCount().then((count) => {
      setVisitorCount(count);
    });

    return () => clearInterval(interval);
  }, []);

  const showNotification = (msg: string) => {
    setActiveNotification(msg);
    setTimeout(() => setActiveNotification(null), 3000);
  };

  const handleTriggerFireworks = () => {
    if (fireworksRef.current) {
      fireworksRef.current.triggerGrandFinale();
      showNotification('🎆 DIGITAL FIREWORKS GRAND FINALE LAUNCHED!');
    }
  };

  const handleTriggerFlowerShower = () => {
    playCoinSound();
    showNotification('💸 PAISA & FLOWER SHOWER ON BARAJATRI ROAD!');
  };

  const handleLaserToggle = () => {
    const modes: ('normal' | 'strobe' | 'rainbow')[] = ['normal', 'strobe', 'rainbow'];
    const nextMode = modes[(modes.indexOf(laserMode) + 1) % modes.length];
    setLaserMode(nextMode);
    playAirHorn();
    showNotification(`🎛️ DJ LIGHT MODE: ${nextMode.toUpperCase()} LASERS!`);
  };

  if (!hasEntered) {
    return <SplashScreen onEnter={() => setHasEntered(true)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-[#00ff00] font-mono selection:bg-yellow-400 selection:text-black pb-14 overflow-x-hidden">
      {/* Immersive UI CRT Overlay & Animated Scanline */}
      <div className="crt-overlay" />
      <div className="scanline animate-scan" />

      {/* Digital Fireworks Canvas */}
      <FireworksCanvas ref={fireworksRef} active={false} />

      {/* OS Top Menu Bar (Immersive UI Chrome) */}
      <div className="bg-[#c0c0c0] border-b-2 border-[#808080] p-1 flex justify-between items-center z-40 text-black text-xs px-4 select-none font-mono">
        <div className="flex gap-4 font-bold text-[11px] sm:text-xs">
          <span className="hover:bg-blue-900 hover:text-white px-1 cursor-pointer">File</span>
          <span className="hover:bg-blue-900 hover:text-white px-1 cursor-pointer">Edit</span>
          <span className="hover:bg-blue-900 hover:text-white px-1 cursor-pointer">Effects</span>
          <span className="hover:bg-blue-900 hover:text-white px-1 cursor-pointer" onClick={() => setIsYoutubeOpen(true)}>Playlist</span>
          <span className="hover:bg-blue-900 hover:text-white px-1 cursor-pointer" onClick={() => setIsMemesOpen(true)}>Help</span>
        </div>

        <div className="font-bold uppercase tracking-widest text-[11px] sm:text-xs hidden md:block">
          Sambalpuri High-Volume v2.0
        </div>

        <div className="flex items-center gap-2 text-[11px] font-bold">
          <div className={`w-3 h-3 rounded-full ${isPlayingMusic ? 'bg-red-600 animate-pulse shadow-[0_0_8px_red]' : 'bg-gray-500'}`} />
          <span>{isPlayingMusic ? 'ON AIR' : 'READY'}</span>
        </div>
      </div>

      {/* Retro Marquee Banner */}
      <MarqueeTicker />

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 py-4 flex flex-col gap-5">
        {/* Header Title with Immersive UI Neon Glow */}
        <header className="rounded-xl border-4 border-[#333] bg-[#111] p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-yellow-400 bg-yellow-400/20 text-3xl animate-pulse">
              🚚
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-black neon-glow italic tracking-tighter text-white font-sans">
                ODIA BARAJATRI NACHA
              </h1>
              <p className="font-mono text-xs text-[#ff00ff] font-bold mt-0.5">
                DJ ROCKSTAR SYSTEM • 10000 WATT SAMBALPURI BASS
              </p>
            </div>
          </div>

          {/* Action Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsGuestbookOpen(true)}
              className="btn-retro flex items-center gap-1.5 shadow"
            >
              <span>📜</span>
              <span>GUESTBOOK</span>
            </button>

            <button
              onClick={() => setIsMemesOpen(true)}
              className="btn-retro flex items-center gap-1.5 shadow"
            >
              <span>🤡</span>
              <span>MEMES & QUOTES</span>
            </button>

            <button
              onClick={() => setIsYoutubeOpen(true)}
              className="btn-retro flex items-center gap-1.5 shadow !bg-red-700 !text-white"
            >
              <span>🔴</span>
              <span>YT PLAYLIST</span>
            </button>

            <button
              onClick={handleLaserToggle}
              className="btn-retro flex items-center gap-1.5 shadow"
            >
              <span>🎛️</span>
              <span>LASERS: {laserMode.toUpperCase()}</span>
            </button>
          </div>
        </header>

        {/* Floating STATUS.EXE Window Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-1 retro-window h-full flex flex-col justify-between">
            <div className="window-title">
              <span>STATUS.EXE</span>
              <span className="px-1 cursor-pointer">×</span>
            </div>
            <div className="p-3 text-black text-xs font-mono leading-relaxed space-y-1.5">
              <div className="flex justify-between">
                <span>BUFFERING:</span>
                <span className="font-bold text-green-700">100%</span>
              </div>
              <div className="flex justify-between">
                <span>VIBE CHECK:</span>
                <span className="font-bold text-pink-600 animate-pulse">EXTREME</span>
              </div>
              <div className="truncate">
                <span className="text-gray-600">CURRENT:</span>{' '}
                <span className="font-bold text-blue-900">{currentTrackTitle}</span>
              </div>
              <div className="mt-2 bg-black h-3 w-full border border-gray-600 p-0.5">
                <div
                  className="bg-green-500 h-full transition-all duration-300"
                  style={{ width: isPlayingMusic ? '100%' : '35%' }}
                />
              </div>
              <div className="text-[10px] text-gray-500 pt-1 border-t border-gray-300 flex justify-between">
                <span>BASS: 10000W</span>
                <span>EST. 1998</span>
              </div>
            </div>
          </div>

          {/* Live Notification Banner */}
          <div className="lg:col-span-3 flex items-center">
            {activeNotification ? (
              <div className="w-full rounded border-2 border-green-500 bg-black p-3 text-center font-mono text-xs font-bold text-green-400 shadow-[0_0_15px_rgba(0,255,0,0.3)] animate-bounce">
                {activeNotification}
              </div>
            ) : (
              <div className="w-full rounded border-2 border-dashed border-gray-700 bg-[#111] p-3 text-center font-mono text-xs text-gray-400">
                💡 TIP: CLICK ANY DANCER FOR NAGIN DANCE OR TAP SOUNDBOARD BUTTONS BELOW!
              </div>
            )}
          </div>
        </div>

        {/* Main Canvas Scene (DJ Sound Box Truck & Dancers) */}
        <section className="relative">
          <DJTruckScene
            isPlaying={isPlayingMusic}
            bpm={138}
            laserMode={laserMode}
            onDancerClick={(name, quote) => showNotification(`🗣️ ${name}: "${quote}"`)}
            onCoinCollect={() => showNotification('💰 PAISA URANI COLLECTED BY BARAJATRI KIDS!')}
          />
        </section>

        {/* Control Center Grid: Soundboard + Music Player */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Soundboard & Sound Effects */}
          <RetroSoundboard
            onTriggerFireworks={handleTriggerFireworks}
            onTriggerFlowerShower={handleTriggerFlowerShower}
          />

          {/* Music Player Deck */}
          <MusicPlayer
            onTrackChange={(title) => {
              setIsPlayingMusic(true);
              setCurrentTrackTitle(title);
              showNotification(`🎵 NOW PLAYING: ${title}`);
            }}
            onOpenYoutubeModal={() => setIsYoutubeOpen(true)}
          />
        </div>

        {/* Footer info */}
        <footer className="rounded border-2 border-gray-800 bg-[#111] p-3 font-mono text-xs text-gray-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span>✨</span>
            <span>Made with 💖 for Odia Wedding & Barajatri Dance Heritage</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="rounded border border-gray-700 bg-black px-2 py-1 font-bold text-yellow-400">
              VISITOR NO: {String(visitorCount).padStart(7, '0')}
            </span>
            <span className="rounded border border-gray-700 bg-black px-2 py-1 font-bold text-cyan-400">
              SOUND: 10000W BASS
            </span>
          </div>
        </footer>
      </div>

      {/* Win98 Taskbar (Immersive UI Footer Bar) */}
      <div className="fixed bottom-0 left-0 right-0 h-9 bg-[#000080] p-1 flex items-center justify-between z-50 px-2 select-none font-mono text-xs border-t-2 border-[#808080]">
        <div className="flex items-center gap-2">
          {/* Start Button */}
          <div className="relative">
            <button
              onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
              className="btn-retro !px-2.5 !py-0.5 text-black font-bold flex items-center gap-1.5"
            >
              <div className="w-3 h-3 bg-blue-800 border border-white flex items-center justify-center text-[8px] text-white">
                🪟
              </div>
              <span>Start</span>
            </button>

            {/* Start Menu Popup */}
            {isStartMenuOpen && (
              <div className="absolute bottom-9 left-0 w-48 retro-window p-1 shadow-2xl z-50 animate-in slide-in-from-bottom-2">
                <div className="bg-[#000080] text-white font-bold p-1 text-xs mb-1">
                  Barajatri OS v2.0
                </div>
                <div className="flex flex-col text-xs text-black font-mono">
                  <button
                    onClick={() => { setIsGuestbookOpen(true); setIsStartMenuOpen(false); }}
                    className="p-1.5 text-left hover:bg-blue-900 hover:text-white flex items-center gap-2"
                  >
                    <span>📜</span> Guestbook.exe
                  </button>
                  <button
                    onClick={() => { setIsMemesOpen(true); setIsStartMenuOpen(false); }}
                    className="p-1.5 text-left hover:bg-blue-900 hover:text-white flex items-center gap-2"
                  >
                    <span>🤡</span> Memes.exe
                  </button>
                  <button
                    onClick={() => { setIsYoutubeOpen(true); setIsStartMenuOpen(false); }}
                    className="p-1.5 text-left hover:bg-blue-900 hover:text-white flex items-center gap-2"
                  >
                    <span>🔴</span> YT_Playlist.url
                  </button>
                  <button
                    onClick={() => { handleTriggerFireworks(); setIsStartMenuOpen(false); }}
                    className="p-1.5 text-left hover:bg-blue-900 hover:text-white flex items-center gap-2 border-t border-gray-400 mt-1 pt-1"
                  >
                    <span>🎆</span> Fireworks.exe
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Open Windows / Tasks */}
          <div className="hidden sm:flex items-center gap-1">
            <div className="bg-[#c0c0c0] border border-gray-600 px-2 py-0.5 text-black text-[11px] flex items-center gap-1 font-bold shadow-inner">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
              <span>Barajatri.exe</span>
            </div>
            <div className="bg-[#c0c0c0] border border-gray-600 px-2 py-0.5 text-black text-[11px] flex items-center gap-1 opacity-75">
              <span>DJ_Truck.bmp</span>
            </div>
          </div>
        </div>

        {/* System Tray & Clock */}
        <div className="bg-[#c0c0c0] border-2 border-gray-400 px-2 py-0.5 text-black text-[11px] flex items-center gap-2 font-bold">
          <div className="w-2 h-2 bg-green-600 rounded-full" />
          <span>{currentTime || '11:59 PM'}</span>
        </div>
      </div>

      {/* MODAL WINDOWS */}
      <RetroWindow
        title="BARAJATRI RETRO GUESTBOOK"
        icon="📜"
        isOpen={isGuestbookOpen}
        onClose={() => setIsGuestbookOpen(false)}
        widthClass="max-w-lg"
      >
        <RetroGuestbook />
      </RetroWindow>

      <MemeGeneratorModal
        isOpen={isMemesOpen}
        onClose={() => setIsMemesOpen(false)}
      />

      <YoutubePlaylistModal
        isOpen={isYoutubeOpen}
        onClose={() => setIsYoutubeOpen(false)}
      />
      <Analytics />
    </div>
  );
}
