// Web Audio API Procedural Synthesizer for Odia Barajatri Rhythms & SFX

let audioCtx: AudioContext | null = null;
let analyserNode: AnalyserNode | null = null;
let masterGain: GainNode | null = null;

let isPlayingMusic = false;
let currentTrackIndex = 0;
let musicInterval: number | null = null;
let currentStep = 0;
let currentBpm = 135;
let bassBoostEnabled = true;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
    
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.8;

    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;

    masterGain.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  return audioCtx;
}

export function getAnalyserNode(): AnalyserNode | null {
  return analyserNode;
}

export function setMasterVolume(vol: number) {
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, vol)), audioCtx.currentTime);
  }
}

export function setBpm(bpm: number) {
  currentBpm = Math.max(90, Math.min(180, bpm));
}

export function toggleBassBoost(enabled: boolean) {
  bassBoostEnabled = enabled;
}

// ==========================================
// SOUND EFFECTS SYNTHESIZERS
// ==========================================

// 1. Truck Heavy Air Horn (Horn OK Please!)
export function playAirHorn() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const freqs = [311.13, 370.00, 466.16]; // Heavy triple tone
  freqs.forEach(freq => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * 0.98, now + 0.6);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

    osc.connect(gain);
    if (masterGain) gain.connect(masterGain);
    
    osc.start(now);
    osc.stop(now + 0.65);
  });
}

// 2. Sambalpuri Dhol Punch (Heavy Low & High Drum)
export function playDholBass() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Sub bass kick
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(bassBoostEnabled ? 160 : 130, now);
  osc.frequency.exponentialRampToValueAtTime(35, now + 0.25);

  gain.gain.setValueAtTime(bassBoostEnabled ? 1.0 : 0.7, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

  osc.connect(gain);
  if (masterGain) gain.connect(masterGain);

  osc.start(now);
  osc.stop(now + 0.3);

  // High drum slap
  const noise = ctx.createBufferSource();
  const bufferSize = ctx.sampleRate * 0.08;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1800, now);
  filter.Q.setValueAtTime(3.0, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.4, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  noise.connect(filter);
  filter.connect(noiseGain);
  if (masterGain) noiseGain.connect(masterGain);

  noise.start(now);
}

// 3. Mahuri / Wind Pipe Brass Note
export function playMahuriSound() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const notes = [440, 523.25, 659.25, 587.33, 659.25, 783.99]; // Folk pentatonic run
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    const noteTime = now + idx * 0.1;
    osc.frequency.setValueAtTime(freq, noteTime);

    gain.gain.setValueAtTime(0.18, noteTime);
    gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.18);

    osc.connect(gain);
    if (masterGain) gain.connect(masterGain);

    osc.start(noteTime);
    osc.stop(noteTime + 0.18);
  });
}

// 4. Whistle / Cetti Sound
export function playWhistle() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(2200, now);
  osc.frequency.linearRampToValueAtTime(2800, now + 0.12);
  osc.frequency.linearRampToValueAtTime(2400, now + 0.35);

  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(gain);
  if (masterGain) gain.connect(masterGain);

  osc.start(now);
  osc.stop(now + 0.38);
}

// 5. Firecracker / Sutli Bomb Explosion
export function playCrackerExplosion() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Boom
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(25, now + 0.4);

  oscGain.gain.setValueAtTime(0.8, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  osc.connect(oscGain);
  if (masterGain) oscGain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.45);

  // Crackle Noise
  const bufferSize = ctx.sampleRate * 0.5;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.1));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.6, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

  noise.connect(noiseGain);
  if (masterGain) noiseGain.connect(masterGain);
  noise.start(now);
}

// 6. Nagin Tune Synth (Iconic Snake Dance Melody)
export function playNaginDanceTune() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Classic Nagin melody notes (E minor folk scale)
  const melody = [
    { freq: 659.25, duration: 0.15 }, // E5
    { freq: 622.25, duration: 0.15 }, // D#5
    { freq: 659.25, duration: 0.15 }, // E5
    { freq: 783.99, duration: 0.25 }, // G5
    { freq: 659.25, duration: 0.15 }, // E5
    { freq: 622.25, duration: 0.15 }, // D#5
    { freq: 587.33, duration: 0.30 }, // D5
  ];

  let timeOffset = 0;
  melody.forEach(note => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(note.freq, now + timeOffset);

    // Add vibrato
    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(6, now + timeOffset);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(12, now + timeOffset);
    lfo.connect(osc.frequency);
    lfo.start(now + timeOffset);
    lfo.stop(now + timeOffset + note.duration);

    gain.gain.setValueAtTime(0.2, now + timeOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + timeOffset + note.duration);

    osc.connect(gain);
    if (masterGain) gain.connect(masterGain);

    osc.start(now + timeOffset);
    osc.stop(now + timeOffset + note.duration);

    timeOffset += note.duration;
  });
}

// 7. Coin Drop / Paisa Urani Sound
export function playCoinSound() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  [1800, 2400, 3200].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const noteTime = now + idx * 0.05;
    osc.frequency.setValueAtTime(freq, noteTime);

    gain.gain.setValueAtTime(0.25, noteTime);
    gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.12);

    osc.connect(gain);
    if (masterGain) gain.connect(masterGain);

    osc.start(noteTime);
    osc.stop(noteTime + 0.12);
  });
}

// 8. Voice Prompt Quote Synth (Retro DJ Vocal FX "DJ BABU SOUND TIKE PADHA!")
export function playVocalQuoteFX() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Robotic / Vintage Vocoder Synth sweep
  const freqs = [300, 450, 600, 800, 500, 350];
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    const t = now + i * 0.08;
    osc.frequency.setValueAtTime(f, t);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

    osc.connect(gain);
    if (masterGain) gain.connect(masterGain);

    osc.start(t);
    osc.stop(t + 0.1);
  });
}

// ==========================================
// BACKGROUND SEQUENCER (FOLK DJ BEAT LOOPER)
// ==========================================

const TRACK_PATTERNS = [
  {
    name: 'Sambalpuri Dhol & Mahuri Bass Dhamaka',
    kick:  [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1],
    hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    synthNotes: [440, 0, 523, 0, 659, 0, 587, 0, 440, 0, 659, 0, 783, 659, 523, 0]
  },
  {
    name: 'Rangabati Heavy DJ Remix',
    kick:  [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0],
    snare: [0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0],
    hihat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
    synthNotes: [523, 587, 659, 0, 783, 0, 659, 587, 523, 0, 659, 0, 523, 440, 523, 0]
  },
  {
    name: 'Rasarkeli Boilani DJ Punch',
    kick:  [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
    hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    synthNotes: [659, 0, 659, 783, 659, 0, 587, 0, 659, 0, 523, 0, 440, 523, 659, 0]
  },
  {
    name: 'Aasa Asiba Barajatri Anthem',
    kick:  [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1],
    snare: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0],
    hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    synthNotes: [440, 440, 523, 523, 659, 659, 783, 783, 659, 523, 440, 0, 659, 587, 523, 440]
  }
];

export function startMusicSequencer(trackIdx = 0, onStepCallback?: (step: number) => void) {
  currentTrackIndex = trackIdx % TRACK_PATTERNS.length;
  isPlayingMusic = true;

  if (musicInterval) {
    clearInterval(musicInterval);
  }

  const stepTimeMs = () => (60000 / currentBpm) / 4;

  const runStep = () => {
    if (!isPlayingMusic) return;

    const ctx = getAudioContext();
    const pattern = TRACK_PATTERNS[currentTrackIndex];

    if (pattern.kick[currentStep]) {
      playDholBass();
    }
    if (pattern.snare[currentStep]) {
      // Snare hit
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.1);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      if (masterGain) gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    }
    if (pattern.hihat[currentStep]) {
      // Hihat tick
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(8000, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      if (masterGain) gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.04);
    }

    const synthNote = pattern.synthNotes[currentStep];
    if (synthNote > 0) {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(synthNote, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain);
      if (masterGain) gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.15);
    }

    if (onStepCallback) {
      onStepCallback(currentStep);
    }

    currentStep = (currentStep + 1) % 16;
  };

  musicInterval = window.setInterval(runStep, stepTimeMs());
}

export function stopMusicSequencer() {
  isPlayingMusic = false;
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
}

export function isSequencerPlaying() {
  return isPlayingMusic;
}

export function getCurrentTrackInfo() {
  return TRACK_PATTERNS[currentTrackIndex];
}
