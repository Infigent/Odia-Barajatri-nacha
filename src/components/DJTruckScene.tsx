import React, { useEffect, useRef, useState } from 'react';
import { Dancer } from '../types';
import { playDholBass, playNaginDanceTune, playCoinSound } from '../utils/webAudioSynth';

interface DJTruckSceneProps {
  isPlaying: boolean;
  bpm: number;
  laserMode: 'normal' | 'strobe' | 'rainbow';
  onDancerClick?: (dancerName: string, quote: string) => void;
  onCoinCollect?: () => void;
}

export const DJTruckScene: React.FC<DJTruckSceneProps> = ({
  isPlaying,
  bpm,
  laserMode,
  onDancerClick,
  onCoinCollect,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [speechBubble, setSpeechBubble] = useState<{ x: number; y: number; text: string } | null>(null);

  // Animated state variables
  const animFrameRef = useRef<number | null>(null);
  const tickRef = useRef<number>(0);
  const laserAngleRef = useRef<number>(0);

  // Floating money/flower items generated on click
  const floatingItemsRef = useRef<{ x: number; y: number; vy: number; vx: number; type: 'coin' | 'flower'; symbol: string }[]>([]);

  // Dancers definitions
  const dancersRef = useRef<Dancer[]>([
    { id: '1', name: 'Barajatri Kaka (Uncle)', type: 'kaka', x: 280, y: 340, danceState: 0, shirtColor: '#FF5722', accessory: 'Gamuchha', scale: 1 },
    { id: '2', name: 'Dulha Raja (Groom)', type: 'groom', x: 120, y: 310, danceState: 0, shirtColor: '#FFD700', accessory: 'Sehra', scale: 1.1 },
    { id: '3', name: 'Barajatri Babuna', type: 'friend1', x: 380, y: 350, danceState: 0, shirtColor: '#00E676', accessory: 'Goggles', scale: 0.95 },
    { id: '4', name: 'Sambalpuri Dancer', type: 'friend2', x: 470, y: 345, danceState: 0, shirtColor: '#FF007F', accessory: 'Umbrella', scale: 1 },
    { id: '5', name: 'Little Babul', type: 'kid', x: 550, y: 365, danceState: 0, shirtColor: '#00E5FF', accessory: 'Whistle', scale: 0.75 },
    { id: '6', name: 'DJ Sound Master', type: 'dj_master', x: 740, y: 170, danceState: 0, shirtColor: '#AA00FF', accessory: 'Headphones', scale: 0.85 },
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = 480);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth || 900;
      height = canvas.height = 480;
    };
    window.addEventListener('resize', handleResize);

    // Main Canvas Render Loop
    const render = () => {
      tickRef.current += isPlaying ? (bpm / 120) * 0.08 : 0.02;
      laserAngleRef.current += isPlaying ? 0.04 : 0.01;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Night Sky Gradient & Stars
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.7);
      skyGrad.addColorStop(0, '#050314');
      skyGrad.addColorStop(0.5, '#120b2e');
      skyGrad.addColorStop(1, '#2c124d');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Stars
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 40; i++) {
        const sx = (i * 137.5) % width;
        const sy = (i * 91.3) % (height * 0.5);
        const alpha = 0.3 + 0.7 * Math.sin(tickRef.current + i);
        ctx.globalAlpha = alpha;
        ctx.fillRect(sx, sy, 2, 2);
      }
      ctx.globalAlpha = 1;

      // 2. Decorative Arch Gate ("SUBHA BIBAHA")
      ctx.save();
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(150, 180, 110, Math.PI, 0);
      ctx.stroke();

      // Hanging lights on arch
      const lightColors = ['#FF0055', '#00FFCC', '#FFE600', '#FF00FF'];
      for (let i = 0; i <= 10; i++) {
        const ang = Math.PI + (i / 10) * Math.PI;
        const lx = 150 + 110 * Math.cos(ang);
        const ly = 180 + 110 * Math.sin(ang);
        ctx.fillStyle = lightColors[(i + Math.floor(tickRef.current * 4)) % lightColors.length];
        ctx.beginPath();
        ctx.arc(lx, ly, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Arch banner text
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 13px "VT323", monospace, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✨ ଷୁଭ ବିବାହ WELCOME BARAJATRI ✨', 150, 65);
      ctx.restore();

      // 3. Road & Sidewalk
      const roadY = height * 0.65;
      const roadGrad = ctx.createLinearGradient(0, roadY, 0, height);
      roadGrad.addColorStop(0, '#1c1c28');
      roadGrad.addColorStop(1, '#0e0e14');
      ctx.fillStyle = roadGrad;
      ctx.fillRect(0, roadY, width, height - roadY);

      // Road dash markings (moving if truck is driving/playing)
      ctx.strokeStyle = '#FFEB3B';
      ctx.lineWidth = 3;
      ctx.setLineDash([20, 15]);
      ctx.lineDashOffset = -tickRef.current * 40;
      ctx.beginPath();
      ctx.moveTo(0, roadY + 45);
      ctx.lineTo(width, roadY + 45);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4. DJ TRUCK (The Star Attraction!)
      const truckX = width - 320;
      const truckY = roadY - 170;

      ctx.save();

      // Wheels
      const wheelY = roadY + 10;
      const wheelPos = [truckX + 50, truckX + 220, truckX + 270];
      wheelPos.forEach(wx => {
        ctx.fillStyle = '#111';
        ctx.beginPath();
        ctx.arc(wx, wheelY, 26, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(wx, wheelY, 14, 0, Math.PI * 2);
        ctx.stroke();

        // Spinning rim spokes
        ctx.save();
        ctx.translate(wx, wheelY);
        ctx.rotate(tickRef.current * 5);
        ctx.strokeStyle = '#888';
        ctx.lineWidth = 2;
        for (let a = 0; a < 4; a++) {
          ctx.beginPath();
          ctx.moveTo(-12, 0);
          ctx.lineTo(12, 0);
          ctx.stroke();
          ctx.rotate(Math.PI / 4);
        }
        ctx.restore();
      });

      // Truck Chassis & Cabin
      ctx.fillStyle = '#00BCD4'; // Neon cyan body
      ctx.fillRect(truckX + 20, truckY + 70, 260, 90);

      // Cabin Front
      ctx.fillStyle = '#FF4081';
      ctx.beginPath();
      ctx.moveTo(truckX + 210, truckY + 70);
      ctx.lineTo(truckX + 280, truckY + 95);
      ctx.lineTo(truckX + 280, truckY + 160);
      ctx.lineTo(truckX + 210, truckY + 160);
      ctx.closePath();
      ctx.fill();

      // Cabin Window
      ctx.fillStyle = '#E0F7FA';
      ctx.beginPath();
      ctx.moveTo(truckX + 220, truckY + 80);
      ctx.lineTo(truckX + 270, truckY + 98);
      ctx.lineTo(truckX + 270, truckY + 125);
      ctx.lineTo(truckX + 220, truckY + 125);
      ctx.closePath();
      ctx.fill();

      // Headlights glow
      const headGlow = ctx.createRadialGradient(truckX + 285, truckY + 140, 2, truckX + 330, truckY + 140, 50);
      headGlow.addColorStop(0, 'rgba(255,255,200,0.9)');
      headGlow.addColorStop(1, 'rgba(255,255,200,0)');
      ctx.fillStyle = headGlow;
      ctx.beginPath();
      ctx.arc(truckX + 285, truckY + 140, 50, 0, Math.PI * 2);
      ctx.fill();

      // Speaker Stack (Huge Sound Box on Back of Truck)
      const stackX = truckX + 20;
      const stackY = truckY - 20;
      ctx.fillStyle = '#212121';
      ctx.fillRect(stackX, stackY, 180, 110);
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 3;
      ctx.strokeRect(stackX, stackY, 180, 110);

      // Speaker Cones pulsing with beat
      const pulse = isPlaying ? Math.sin(tickRef.current * 10) * 4 : 0;
      const speakerGrid = [
        { x: stackX + 40, y: stackY + 30, r: 22 },
        { x: stackX + 90, y: stackY + 30, r: 22 },
        { x: stackX + 140, y: stackY + 30, r: 22 },
        { x: stackX + 40, y: stackY + 80, r: 25 },
        { x: stackX + 90, y: stackY + 80, r: 25 },
        { x: stackX + 140, y: stackY + 80, r: 25 },
      ];

      speakerGrid.forEach(spk => {
        // Speaker outer rim
        ctx.fillStyle = '#424242';
        ctx.beginPath();
        ctx.arc(spk.x, spk.y, spk.r, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing cone
        ctx.fillStyle = isPlaying ? '#FF1744' : '#616161';
        ctx.beginPath();
        ctx.arc(spk.x, spk.y, spk.r * 0.65 + pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(spk.x, spk.y, spk.r * 0.25, 0, Math.PI * 2);
        ctx.fill();
      });

      // DJ Truck Banner Text ("LITU DJ 10000 WATT")
      ctx.fillStyle = '#FFEA00';
      ctx.font = '900 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔥 LITU DJ CUTTACK 🔥', stackX + 90, stackY - 8);
      ctx.fillStyle = '#00E676';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('10000 WATT SAMBALPURI BASS', truckX + 120, truckY + 115);

      // 5. LASER BEAMS & STROBE LIGHTS
      const laserSourceX = stackX + 90;
      const laserSourceY = stackY - 15;

      const laserColors = laserMode === 'rainbow'
        ? ['#FF0000', '#00FF00', '#00FFFF', '#FF00FF', '#FFFF00']
        : ['#00E5FF', '#FF007F', '#76FF03', '#FFEA00'];

      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 5; i++) {
        const ang = laserAngleRef.current + (i * Math.PI) / 4;
        const targetX = laserSourceX + Math.cos(ang) * 400;
        const targetY = laserSourceY - Math.abs(Math.sin(ang)) * 300;

        ctx.strokeStyle = laserColors[i % laserColors.length];
        ctx.lineWidth = isPlaying ? 5 : 2;
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(tickRef.current * 8 + i);

        ctx.beginPath();
        ctx.moveTo(laserSourceX, laserSourceY);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();

        // Cone light sweep
        ctx.fillStyle = laserColors[i % laserColors.length];
        ctx.beginPath();
        ctx.moveTo(laserSourceX, laserSourceY);
        ctx.lineTo(targetX - 25, targetY);
        ctx.lineTo(targetX + 25, targetY);
        ctx.closePath();
        ctx.globalAlpha = 0.15;
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1.0;

      // 6. Fog / Smoke Puffs from Truck
      if (isPlaying) {
        ctx.fillStyle = 'rgba(240, 240, 255, 0.2)';
        for (let f = 0; f < 5; f++) {
          const fogX = (truckX - 40 - (tickRef.current * 30 + f * 40) % 180);
          const fogY = roadY - 10 + Math.sin(tickRef.current + f) * 15;
          ctx.beginPath();
          ctx.arc(fogX, fogY, 20 + f * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      // 7. BARAJATRI DANCERS IN FRONT OF TRUCK
      dancersRef.current.forEach((d, idx) => {
        ctx.save();
        ctx.translate(d.x, d.y);

        // Dance bounce / spin animation
        const danceYOffset = isPlaying ? Math.abs(Math.sin(tickRef.current * 6 + idx)) * 18 : 0;
        const danceAngle = isPlaying && d.type === 'kaka' ? Math.sin(tickRef.current * 8) * 0.3 : 0;

        ctx.translate(0, -danceYOffset);
        ctx.rotate(danceAngle);

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath();
        ctx.ellipse(0, 15 + danceYOffset, 16 * d.scale, 6 * d.scale, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw Dancer Characters according to type
        if (d.type === 'kaka') {
          // Drunk Uncle with Red Towel (Gamuchha)
          ctx.fillStyle = d.shirtColor; // Kurta
          ctx.fillRect(-12 * d.scale, -30 * d.scale, 24 * d.scale, 30 * d.scale);

          // Head
          ctx.fillStyle = '#FFCC80';
          ctx.beginPath();
          ctx.arc(0, -40 * d.scale, 11 * d.scale, 0, Math.PI * 2);
          ctx.fill();

          // Red Towel (Gamuchha) on head waving
          ctx.fillStyle = '#D50000';
          ctx.fillRect(-14 * d.scale, -50 * d.scale, 28 * d.scale, 8 * d.scale);
          ctx.beginPath();
          ctx.moveTo(10 * d.scale, -46 * d.scale);
          ctx.lineTo((20 + Math.sin(tickRef.current * 10) * 8) * d.scale, (-35 + Math.cos(tickRef.current * 10) * 5) * d.scale);
          ctx.lineWidth = 4 * d.scale;
          ctx.strokeStyle = '#D50000';
          ctx.stroke();

          // Nagin Dance Hands raised
          ctx.strokeStyle = '#FFCC80';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-10, -25);
          ctx.lineTo(-20, -45 + Math.sin(tickRef.current * 12) * 10);
          ctx.moveTo(10, -25);
          ctx.lineTo(20, -45 + Math.cos(tickRef.current * 12) * 10);
          ctx.stroke();

        } else if (d.type === 'groom') {
          // Groom riding Decorated White Horse
          // Horse Body
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(-25, -15, 50, 25);
          ctx.beginPath();
          ctx.arc(-25, -20, 12, 0, Math.PI * 2); // Horse head
          ctx.fill();

          // Horse Garlands
          ctx.strokeStyle = '#FF6D00';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, -5, 20, 0, Math.PI);
          ctx.stroke();

          // Dulha sitting on top
          ctx.fillStyle = '#FFD700'; // Sherwani
          ctx.fillRect(-8, -40, 16, 25);
          ctx.fillStyle = '#FFCC80';
          ctx.beginPath();
          ctx.arc(0, -48, 9, 0, Math.PI * 2);
          ctx.fill();

          // Sehra (Floral veil)
          ctx.fillStyle = '#FF0055';
          ctx.fillRect(-10, -55, 20, 6);
          ctx.fillStyle = '#FFF';
          for (let s = -8; s <= 8; s += 4) {
            ctx.fillRect(s, -49, 2, 8);
          }

        } else if (d.type === 'dj_master') {
          // DJ Sound Master on Top of Truck
          ctx.fillStyle = d.shirtColor;
          ctx.fillRect(-10, -28, 20, 28);
          ctx.fillStyle = '#FFCC80';
          ctx.beginPath();
          ctx.arc(0, -36, 10, 0, Math.PI * 2);
          ctx.fill();
          // Headphones
          ctx.strokeStyle = '#00E5FF';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, -36, 12, Math.PI, 0);
          ctx.stroke();

        } else {
          // General Barajatri Friends
          ctx.fillStyle = d.shirtColor;
          ctx.fillRect(-11 * d.scale, -28 * d.scale, 22 * d.scale, 28 * d.scale);
          ctx.fillStyle = '#FFCC80';
          ctx.beginPath();
          ctx.arc(0, -36 * d.scale, 10 * d.scale, 0, Math.PI * 2);
          ctx.fill();

          // Sunglasses
          ctx.fillStyle = '#000';
          ctx.fillRect(-6 * d.scale, -38 * d.scale, 12 * d.scale, 4 * d.scale);

          // Dancing hands waving
          ctx.strokeStyle = '#FFCC80';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-10 * d.scale, -20 * d.scale);
          ctx.lineTo(-18 * d.scale, (-35 + Math.sin(tickRef.current * 8 + idx) * 10) * d.scale);
          ctx.moveTo(10 * d.scale, -20 * d.scale);
          ctx.lineTo(18 * d.scale, (-35 + Math.cos(tickRef.current * 8 + idx) * 10) * d.scale);
          ctx.stroke();
        }

        // Label above dancer
        ctx.fillStyle = '#FFF';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(d.name, 0, -58 * d.scale);

        ctx.restore();
      });

      // 8. Render Floating Money / Flowers (Paisa & Phula Urani)
      floatingItemsRef.current.forEach((item, idx) => {
        item.y += item.vy;
        item.x += item.vx;
        item.vy += 0.15; // Gravity

        ctx.font = item.type === 'coin' ? '18px sans-serif' : '20px sans-serif';
        ctx.fillText(item.symbol, item.x, item.y);

        if (item.y > roadY + 30) {
          floatingItemsRef.current.splice(idx, 1);
        }
      });

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, bpm, laserMode]);

  // Handle Canvas Click Interactions
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Check if clicked on a dancer
    let clickedDancer: Dancer | null = null;
    dancersRef.current.forEach(d => {
      const dist = Math.hypot(clickX - d.x, clickY - d.y);
      if (dist < 40) {
        clickedDancer = d;
      }
    });

    if (clickedDancer) {
      if ((clickedDancer as Dancer).type === 'kaka') {
        playNaginDanceTune();
        const quote = "Aau Tike Bass Padha! Nagin Dance Full Speed!";
        setSpeechBubble({ x: (clickedDancer as Dancer).x, y: (clickedDancer as Dancer).y - 70, text: quote });
        if (onDancerClick) onDancerClick("Barajatri Kaka", quote);
      } else {
        playDholBass();
        const quotes = ["Sambalpuri Dhol Dhamaka!", "Chappal Sambhale!", "Barajatri Zindabad!"];
        const q = quotes[Math.floor(Math.random() * quotes.length)];
        setSpeechBubble({ x: (clickedDancer as Dancer).x, y: (clickedDancer as Dancer).y - 70, text: q });
        if (onDancerClick) onDancerClick((clickedDancer as Dancer).name, q);
      }

      setTimeout(() => setSpeechBubble(null), 3000);
      return;
    }

    // Spawn currency & flower shower on road click
    playCoinSound();
    for (let i = 0; i < 6; i++) {
      floatingItemsRef.current.push({
        x: clickX + (Math.random() * 40 - 20),
        y: clickY,
        vx: (Math.random() - 0.5) * 6,
        vy: -Math.random() * 8 - 4,
        type: Math.random() > 0.4 ? 'coin' : 'flower',
        symbol: Math.random() > 0.5 ? '💵' : '🌸'
      });
    }

    if (onCoinCollect) onCoinCollect();
  };

  return (
    <div className="relative w-full overflow-hidden rounded-xl border-4 border-yellow-400 bg-black shadow-2xl">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="block w-full cursor-pointer touch-none"
      />

      {/* Speech Bubble Overlay */}
      {speechBubble && (
        <div
          style={{ left: `${speechBubble.x - 60}px`, top: `${speechBubble.y}px` }}
          className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full rounded-lg bg-yellow-300 border-2 border-black p-2 text-xs font-bold text-black shadow-lg animate-bounce"
        >
          {speechBubble.text}
          <div className="absolute left-1/2 bottom-0 -mb-2 -ml-2 border-8 border-transparent border-t-yellow-300" />
        </div>
      )}

      {/* Overlay Banner Tip */}
      <div className="absolute top-2 left-2 z-10 rounded bg-black/70 px-3 py-1 text-[11px] font-mono text-yellow-300 backdrop-blur-md border border-yellow-500/40">
        👉 CLICK ANY DANCER OR ROAD FOR NAGIN DANCE & PAISA SHOWER!
      </div>
    </div>
  );
};
