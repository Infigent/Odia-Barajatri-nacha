import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { playCrackerExplosion } from '../utils/webAudioSynth';

export interface FireworksHandle {
  triggerBurst: (x?: number, y?: number) => void;
  triggerGrandFinale: () => void;
}

interface FireworksCanvasProps {
  active: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
}

export const FireworksCanvas = forwardRef<FireworksHandle, FireworksCanvasProps>(({ active }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  const colors = [
    '#FF0055', '#00E5FF', '#FFEA00', '#76FF03', '#FF00FF', '#FF6D00', '#FFFFFF'
  ];

  const spawnBurst = (x: number, y: number) => {
    playCrackerExplosion();

    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        decay: Math.random() * 0.02 + 0.015,
        size: Math.random() * 3 + 2,
      });
    }
  };

  useImperativeHandle(ref, () => ({
    triggerBurst: (x?: number, y?: number) => {
      const cvs = canvasRef.current;
      const bx = x ?? (cvs ? cvs.width * (0.2 + Math.random() * 0.6) : 300);
      const by = y ?? (cvs ? cvs.height * (0.2 + Math.random() * 0.4) : 200);
      spawnBurst(bx, by);
    },
    triggerGrandFinale: () => {
      for (let f = 0; f < 5; f++) {
        setTimeout(() => {
          const cvs = canvasRef.current;
          if (cvs) {
            spawnBurst(
              cvs.width * (0.1 + Math.random() * 0.8),
              cvs.height * (0.1 + Math.random() * 0.5)
            );
          }
        }, f * 300);
      }
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Auto trigger random fireworks if active mode enabled
      if (active && Math.random() < 0.04) {
        spawnBurst(width * (0.15 + Math.random() * 0.7), height * (0.15 + Math.random() * 0.45));
      }

      particlesRef.current.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12; // Gravity
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particlesRef.current.splice(idx, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Sparkle glow
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.restore();
      });

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
});

FireworksCanvas.displayName = 'FireworksCanvas';
