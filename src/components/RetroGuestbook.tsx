import React, { useState } from 'react';
import { GuestbookEntry } from '../types';
import { INITIAL_GUESTBOOK } from '../data/barajatriData';
import { playCoinSound } from '../utils/webAudioSynth';

export const RetroGuestbook: React.FC = () => {
  const [entries, setEntries] = useState<GuestbookEntry[]>(INITIAL_GUESTBOOK);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [selectedSticker, setSelectedSticker] = useState('🥁');

  const stickers = ['🥁', '🐍', '🍲', '💸', '💐', '🎺', '🚚', '✨'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    playCoinSound();

    const newEntry: GuestbookEntry = {
      id: Date.now().toString(),
      name: name.trim(),
      city: city.trim() || 'Odia Sahi',
      message: message.trim(),
      sticker: selectedSticker,
      timestamp: 'Just now',
      likes: 1,
    };

    setEntries([newEntry, ...entries]);
    setName('');
    setCity('');
    setMessage('');
  };

  const handleLike = (id: string) => {
    playCoinSound();
    setEntries(
      entries.map((e) => (e.id === id ? { ...e, likes: e.likes + 1 } : e))
    );
  };

  return (
    <div className="flex flex-col gap-4 max-h-[420px] overflow-y-auto pr-1">
      {/* Submit Form */}
      <form onSubmit={handleSubmit} className="rounded border-2 border-gray-400 bg-gray-200 p-3 shadow-inner">
        <h4 className="font-mono text-xs font-bold text-blue-900 mb-2 uppercase">
          ✍️ Sign the Barajatri Retro Guestbook
        </h4>

        <div className="grid grid-cols-2 gap-2 mb-2">
          <input
            type="text"
            placeholder="Your Name (e.g. Babuna)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-500 bg-white px-2 py-1 text-xs font-mono focus:outline-none focus:border-blue-700"
            required
          />
          <input
            type="text"
            placeholder="City/Sahi (e.g. Cuttack)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border border-gray-500 bg-white px-2 py-1 text-xs font-mono focus:outline-none focus:border-blue-700"
          />
        </div>

        <textarea
          placeholder="Write your wishes, DJ song requests, or Nagin Dance jokes!"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-gray-500 bg-white px-2 py-1 text-xs font-mono focus:outline-none focus:border-blue-700 mb-2 h-16"
          required
        />

        {/* Sticker picker */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-mono font-bold text-gray-700">Sticker:</span>
            {stickers.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedSticker(st)}
                className={`text-base p-1 rounded ${
                  selectedSticker === st ? 'bg-yellow-300 ring-1 ring-black' : 'hover:bg-gray-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="border-2 border-t-white border-l-white border-r-gray-800 border-b-gray-800 bg-yellow-400 px-3 py-1 font-mono text-xs font-bold text-black hover:bg-yellow-300 active:border-b-white active:border-r-white"
          >
            SEND BLESSING 💌
          </button>
        </div>
      </form>

      {/* Guestbook List */}
      <div className="flex flex-col gap-2">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="rounded border border-gray-300 bg-white p-2.5 shadow-sm"
          >
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-blue-900">
                {entry.sticker} {entry.name} <span className="text-gray-500 text-[10px]">({entry.city})</span>
              </span>
              <span className="text-[10px] text-gray-400">{entry.timestamp}</span>
            </div>
            <p className="mt-1 font-sans text-xs text-gray-800">{entry.message}</p>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleLike(entry.id)}
                className="flex items-center gap-1 rounded bg-pink-100 px-2 py-0.5 text-[10px] font-mono font-bold text-pink-700 hover:bg-pink-200"
              >
                ❤️ {entry.likes} Likes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
