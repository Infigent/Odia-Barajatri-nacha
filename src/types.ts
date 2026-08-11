export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  genre: string;
  bpm: number;
  durationSec: number;
  pattern: string; // Synth pattern key
  description: string;
}

export interface SoundFX {
  id: string;
  name: string;
  labelOdia: string;
  icon: string;
  category: 'horn' | 'percussion' | 'synth' | 'vocal' | 'fun';
}

export interface GuestbookEntry {
  id: string;
  name: string;
  city: string;
  message: string;
  sticker: string;
  timestamp: string;
  likes: number;
}

export interface MemeQuote {
  id: string;
  quote: string;
  odiaQuote: string;
  author: string;
  tag: string;
}

export interface Dancer {
  id: string;
  name: string;
  type: 'kaka' | 'groom' | 'friend1' | 'friend2' | 'kid' | 'dj_master';
  x: number;
  y: number;
  danceState: number;
  shirtColor: string;
  accessory: string;
  scale: number;
}

export interface PopupState {
  id: string;
  title: string;
  icon: string;
  isOpen: boolean;
  x: number;
  y: number;
  zIndex: number;
}
