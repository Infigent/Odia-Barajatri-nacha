import React, { useEffect, useRef, useState } from 'react';
import { YOUTUBE_BARAJATRI_VIDEOS, YOUTUBE_PLAYLIST_URL, YOUTUBE_PLAYLIST_ID } from '../data/barajatriData';
import {
  getAnalyserNode,
  startMusicSequencer,
  stopMusicSequencer,
} from '../utils/webAudioSynth';

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: any;
  }
}

interface MusicPlayerProps {
  onTrackChange?: (trackName: string) => void;
  onOpenYoutubeModal?: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  onTrackChange,
  onOpenYoutubeModal,
}) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isYoutubeReady, setIsYoutubeReady] = useState(false);
  const [volume, setVolume] = useState(100);
  const [useYoutubeMode, setUseYoutubeMode] = useState(true);
  const [trackTitle, setTrackTitle] = useState(YOUTUBE_BARAJATRI_VIDEOS[0].title);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);

  const playerRef = useRef<any>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Poll current time and duration from YouTube Player
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
        try {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          if (!isSeeking) {
            setCurrentTime(cur);
          }
          if (dur > 0) {
            setDuration(dur);
          }
        } catch (e) {
          // ignore YouTube API ready state glitches
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isSeeking]);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Load YouTube IFrame API and initialize player
  useEffect(() => {
    const videoIds = YOUTUBE_BARAJATRI_VIDEOS.map((v) => v.id);

    const initPlayer = () => {
      if (playerRef.current || !window.YT || !window.YT.Player) return;

      playerRef.current = new window.YT.Player('yt-player-container', {
        height: '180',
        width: '100%',
        playerVars: {
          autoplay: 1,
          controls: 1,
          listType: 'playlist',
          list: YOUTUBE_PLAYLIST_ID,
          playlist: videoIds.join(','),
          loop: 1,
          enablejsapi: 1,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady: (event: any) => {
            setIsYoutubeReady(true);
            try {
              event.target.playVideo();
              setIsPlaying(true);
            } catch (e) {
              console.log('Autoplay deferred until user interaction');
            }
          },
          onStateChange: (event: any) => {
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === 1) {
              setIsPlaying(true);
              try {
                const data = event.target.getVideoData();
                if (data && data.title) {
                  setTrackTitle(data.title);
                  if (onTrackChange) onTrackChange(data.title);
                }
                const idx = event.target.getPlaylistIndex();
                if (typeof idx === 'number' && idx >= 0) {
                  setCurrentTrackIndex(idx);
                }
              } catch (e) {
                console.log(e);
              }
            } else if (event.data === 2) {
              setIsPlaying(false);
            } else if (event.data === 0) {
              // Automatically move to next video
              try {
                event.target.nextVideo();
              } catch (e) {
                console.log(e);
              }
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      // Inject YouTube script
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
    }

    return () => {
      // Clean up on unmount if needed
    };
  }, []);

  // Equalizer Visualizer Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 320);
    const height = (canvas.height = 48);

    const renderVisualizer = () => {
      ctx.clearRect(0, 0, width, height);

      // Dark background
      ctx.fillStyle = '#050a0f';
      ctx.fillRect(0, 0, width, height);

      const analyser = getAnalyserNode();
      const bufferLength = analyser ? analyser.frequencyBinCount : 24;
      const dataArray = new Uint8Array(bufferLength);

      if (analyser && isPlaying && !useYoutubeMode) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Simulated spectrum animation when YouTube or synth is playing
        for (let i = 0; i < 24; i++) {
          dataArray[i] = isPlaying
            ? Math.floor(Math.sin(Date.now() * 0.008 + i * 0.4) * 80 + 120 + Math.random() * 30)
            : 5;
        }
      }

      // Draw 24 Equalizer Frequency Bars
      const barWidth = width / 24 - 2;
      for (let i = 0; i < 24; i++) {
        const val = dataArray[i] || 10;
        const barHeight = (val / 255) * height;

        const x = i * (barWidth + 2) + 2;
        const y = height - barHeight;

        // Gradient color: Green bottom -> Yellow middle -> Red top
        const grad = ctx.createLinearGradient(0, height, 0, 0);
        grad.addColorStop(0, '#00ff00');
        grad.addColorStop(0.6, '#ffeb3b');
        grad.addColorStop(1, '#ff0055');

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Peak marker
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x, Math.max(0, y - 2), barWidth, 1.5);
      }

      animFrameRef.current = requestAnimationFrame(renderVisualizer);
    };

    renderVisualizer();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, useYoutubeMode]);

  // CONTROLS HANDLERS
  const handlePlayPause = () => {
    if (useYoutubeMode && playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    } else {
      if (isPlaying) {
        stopMusicSequencer();
        setIsPlaying(false);
      } else {
        startMusicSequencer(0, () => {});
        setIsPlaying(true);
      }
    }
  };

  const handleNextTrack = () => {
    if (useYoutubeMode && playerRef.current) {
      playerRef.current.nextVideo();
    } else {
      const nextIdx = (currentTrackIndex + 1) % YOUTUBE_BARAJATRI_VIDEOS.length;
      setCurrentTrackIndex(nextIdx);
      setTrackTitle(YOUTUBE_BARAJATRI_VIDEOS[nextIdx].title);
      if (onTrackChange) onTrackChange(YOUTUBE_BARAJATRI_VIDEOS[nextIdx].title);
    }
  };

  const handlePrevTrack = () => {
    if (useYoutubeMode && playerRef.current) {
      playerRef.current.previousVideo();
    } else {
      const prevIdx =
        (currentTrackIndex - 1 + YOUTUBE_BARAJATRI_VIDEOS.length) %
        YOUTUBE_BARAJATRI_VIDEOS.length;
      setCurrentTrackIndex(prevIdx);
      setTrackTitle(YOUTUBE_BARAJATRI_VIDEOS[prevIdx].title);
      if (onTrackChange) onTrackChange(YOUTUBE_BARAJATRI_VIDEOS[prevIdx].title);
    }
  };

  const handleSelectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setTrackTitle(YOUTUBE_BARAJATRI_VIDEOS[index].title);
    if (onTrackChange) onTrackChange(YOUTUBE_BARAJATRI_VIDEOS[index].title);

    if (useYoutubeMode && playerRef.current) {
      try {
        playerRef.current.playVideoAt(index);
        setIsPlaying(true);
      } catch (e) {
        console.log(e);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(val);
    }
  };

  return (
    <div className="retro-window p-3 shadow-2xl space-y-3">
      {/* OS Title Bar */}
      <div className="window-title select-none flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm animate-pulse">🎵</span>
          <span>BARAJATRI_MUSIC_PLAYER.EXE (AUDIO ONLY)</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <a
            href={YOUTUBE_PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-retro !px-1.5 !py-0 !bg-red-600 !text-white"
          >
            YT LINK ↗
          </a>
        </div>
      </div>

      {/* Main Track Info Banner */}
      <div className="bg-black border-2 border-[#00ff00] p-2.5 rounded text-[#00ff00] font-mono text-xs flex flex-col gap-1.5 shadow-[0_0_10px_rgba(0,255,0,0.2)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 truncate">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isPlaying ? 'bg-red-500 animate-ping' : 'bg-gray-600'
              }`}
            />
            <span className="font-bold truncate text-yellow-300">
              {currentTrackIndex + 1}. {trackTitle}
            </span>
          </div>
          <span className="text-[10px] bg-[#003300] px-1.5 py-0.5 rounded text-green-300 font-bold border border-green-600">
            {isPlaying ? 'PLAYING' : 'PAUSED'}
          </span>
        </div>

        {/* Equalizer Visualizer */}
        <div className="relative w-full overflow-hidden rounded border border-gray-800">
          <canvas ref={canvasRef} className="block w-full h-12" />
        </div>

        {/* Interactive Seek Bar / Scrubber */}
        <div className="flex flex-col gap-1 pt-1.5 border-t border-gray-800">
          <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300 font-bold">
            <span>⏱️ {formatTime(currentTime)}</span>
            <span className="text-gray-400 text-[10px] tracking-wider">SEEK / SCRUBBER</span>
            <span>{formatTime(duration)}</span>
          </div>
          <input
            type="range"
            min="0"
            max={duration || 100}
            step="1"
            value={currentTime}
            onMouseDown={() => setIsSeeking(true)}
            onTouchStart={() => setIsSeeking(true)}
            onChange={(e) => {
              setCurrentTime(Number(e.target.value));
            }}
            onMouseUp={(e) => {
              setIsSeeking(false);
              const newTime = Number((e.target as HTMLInputElement).value);
              if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
                playerRef.current.seekTo(newTime, true);
              }
            }}
            onTouchEnd={(e) => {
              setIsSeeking(false);
              const newTime = Number((e.target as HTMLInputElement).value);
              if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
                playerRef.current.seekTo(newTime, true);
              }
            }}
            className="w-full h-2 accent-yellow-400 bg-gray-800 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Hidden YouTube Iframe Container (Audio Only, Offscreen) */}
      <div className="pointer-events-none opacity-0 absolute w-0 h-0 -z-50 overflow-hidden">
        <div id="yt-player-container" className="w-1 h-1" />
      </div>

      {/* PLAYBACK CONTROLS DECK (Pause, Next, Previous) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        {/* Play / Pause / Next / Prev Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevTrack}
            className="btn-retro flex-1 !py-2 flex items-center justify-center gap-1 text-xs font-bold shadow"
            title="Previous Track"
          >
            <span>⏮</span>
            <span>PREV</span>
          </button>

          <button
            onClick={handlePlayPause}
            className={`btn-retro flex-1 !py-2 flex items-center justify-center gap-1.5 text-xs font-bold shadow ${
              isPlaying
                ? '!bg-red-600 !text-white animate-pulse'
                : '!bg-yellow-400 !text-black hover:!bg-yellow-300'
            }`}
            title="Play or Pause Track"
          >
            <span>{isPlaying ? '⏸' : '▶'}</span>
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <button
            onClick={handleNextTrack}
            className="btn-retro flex-1 !py-2 flex items-center justify-center gap-1 text-xs font-bold shadow"
            title="Next Track"
          >
            <span>NEXT</span>
            <span>⏭</span>
          </button>
        </div>

        {/* Volume & Mode Slider Controls */}
        <div className="flex items-center gap-3 bg-gray-300 p-1.5 rounded border border-gray-400">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-black flex-1">
            <span>🔊 VOL:</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full accent-red-600 cursor-pointer"
            />
            <span className="w-8 text-right text-[11px]">{volume}%</span>
          </div>
        </div>
      </div>

      {/* PLAYLIST SELECTION MENU */}
      <div className="bg-gray-200 border-2 border-gray-400 p-2 rounded">
        <div className="text-[11px] font-mono font-bold text-gray-800 mb-1.5 flex justify-between items-center">
          <span>📜 SAMBALPURI BARAJATRI TRACKLIST ({YOUTUBE_BARAJATRI_VIDEOS.length}):</span>
          <span className="text-[10px] text-gray-500">CLICK TO PLAY TRACK</span>
        </div>
        <div className="max-h-32 overflow-y-auto space-y-1 font-mono text-xs">
          {YOUTUBE_BARAJATRI_VIDEOS.map((video, idx) => (
            <button
              key={video.id}
              onClick={() => handleSelectTrack(idx)}
              className={`w-full text-left px-2 py-1 rounded flex items-center justify-between transition-all ${
                currentTrackIndex === idx
                  ? 'bg-blue-900 text-white font-bold'
                  : 'bg-white text-black hover:bg-yellow-100 border border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span className="text-[10px] opacity-75">{idx + 1}.</span>
                <span className="truncate">{video.title}</span>
              </div>
              <span className="text-[10px] opacity-80 shrink-0 ml-2">{video.duration}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
