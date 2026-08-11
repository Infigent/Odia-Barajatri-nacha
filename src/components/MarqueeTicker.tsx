import React from 'react';
import { NOSTALGIC_PHRASES } from '../data/barajatriData';

export const MarqueeTicker: React.FC = () => {
  const combinedPhrases = NOSTALGIC_PHRASES.join('   •   ');

  return (
    <div className="relative w-full overflow-hidden border-y-2 border-yellow-400 bg-black py-1.5 font-mono text-xs font-bold text-yellow-300 shadow-md">
      <div className="whitespace-nowrap animate-marquee inline-block">
        <span className="mx-4">{combinedPhrases}</span>
        <span className="mx-4">{combinedPhrases}</span>
      </div>
    </div>
  );
};
