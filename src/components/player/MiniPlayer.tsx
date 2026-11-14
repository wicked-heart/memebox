import React from 'react';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MemeArtwork } from '../common/MemeArtwork';

export const MiniPlayer: React.FC = () => {
  const { currentTrack, isPlaying, togglePlay, nextTrack, openNowPlaying } =
    usePlayerStore();

  if (!currentTrack) return null;

  return (
    <div
      onClick={openNowPlaying}
      className="relative mx-4 mb-2.5 h-[66px] bg-[#1C1C1E]/60 backdrop-blur-2xl rounded-[26px] flex items-center px-2.5 gap-3.5 shadow-[0_12px_42px_rgba(0,0,0,0.65)] cursor-pointer select-none active:scale-[0.99] transition-all group overflow-hidden"
    >
      {/* 1. Album Artwork with Rounded Corners - Pure borderless image */}
      <div className="flex-shrink-0 w-[50px] h-[50px] rounded-[18px] overflow-hidden bg-[#141414] shadow-sm">
        {currentTrack.imageUrl ? (
          <img
            src={currentTrack.imageUrl}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <MemeArtwork
            emoji={currentTrack.emoji}
            accentColor={currentTrack.accentColor}
            size="md"
            className="!w-full !h-full !rounded-none"
          />
        )}
      </div>

      {/* 2. Track Title & Artist/Origin */}
      <div className="flex-1 min-w-0 pr-1">
        <h4 className="text-[13.5px] sm:text-[14px] font-bold text-white truncate leading-snug">
          {currentTrack.title}
        </h4>
        <p className="text-[11.5px] sm:text-[12px] text-neutral-300 truncate mt-0.5 font-medium leading-none">
          {currentTrack.origin || currentTrack.category}
        </p>
      </div>

      {/* 3. Mochy Playback Controls (Play + Fast-Forward Double Triangle) */}
      <div
        className="flex items-center gap-4 pr-3.5 flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Play / Pause Toggle Button */}
        <button
          onClick={togglePlay}
          className="p-1 flex items-center justify-center text-white active:scale-90 transition-transform"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            /* Mochy Solid Pause Bars */
            <svg
              className="w-[22px] h-[22px] fill-white"
              viewBox="0 0 24 24"
            >
              <rect x="5.5" y="4" width="4" height="16" rx="1.5" />
              <rect x="14.5" y="4" width="4" height="16" rx="1.5" />
            </svg>
          ) : (
            /* Mochy Solid Play Triangle */
            <svg
              className="w-[24px] h-[24px] fill-white ml-0.5"
              viewBox="0 0 24 24"
            >
              <path d="M6 4.6a1.4 1.4 0 0 1 2.2-1.2l12 7.4a1.4 1.4 0 0 1 0 2.4l-12 7.4A1.4 1.4 0 0 1 6 19.4V4.6z" />
            </svg>
          )}
        </button>

        {/* Mochy Double Triangle Next / Skip Button */}
        <button
          onClick={nextTrack}
          className="p-1 flex items-center justify-center text-white active:scale-90 transition-transform"
          title="Next Sound"
        >
          <svg
            className="w-[24px] h-[24px] fill-white"
            viewBox="0 0 24 24"
          >
            {/* Left triangle */}
            <path d="M4 5.3a1 1 0 0 1 1.6-.8l7.5 5.9a1 1 0 0 1 0 1.6L5.6 17.9A1 1 0 0 1 4 17.1V5.3z" />
            {/* Right triangle */}
            <path d="M12.5 5.3a1 1 0 0 1 1.6-.8l7.5 5.9a1 1 0 0 1 0 1.6l-7.5 5.9a1 1 0 0 1-1.6-.8V5.3z" />
          </svg>
        </button>
      </div>
    </div>
  );
};
