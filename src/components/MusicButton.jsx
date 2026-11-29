import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicButton({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      className="fixed top-3 left-3 z-50 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/75 backdrop-blur-sm border border-pink-200/70 text-[#2b2224] text-xs font-mono shadow-sm hover:bg-white hover:border-pink-300 transition-all cursor-pointer select-none"
    >
      {isPlaying ? (
        <Volume2 className="w-3.5 h-3.5 text-pink-500" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-[#332a2c]" />
      )}
      <span>Music</span>
    </button>
  );
}
