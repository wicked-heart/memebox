import React from 'react';
import { Play, Pause, SkipForward } from 'lucide-react';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MemeArtwork } from '../common/MemeArtwork';

export const MiniPlayer: React.FC = () => {
  const { currentTrack, isPlaying, position, duration, togglePlay, nextTrack, openNowPlaying } = usePlayerStore();

  if (!currentTrack) return null;

  const progressPercent = duration > 0 ? (position / duration) * 100 : 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      onClick={openNowPlaying}
      className="relative mx-3 mb-2 h-16 bg-[#141822]/85 backdrop-blur-2xl border border-white/15 hover:border-white/25 rounded-2xl flex items-center px-3.5 gap-3 shadow-[0_10px_35px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.15)] cursor-pointer transition-all duration-200 active:scale-99 select-none"
    >
      <MemeArtwork
        emoji={currentTrack.emoji}
        accentColor={currentTrack.accentColor}
        imageUrl={currentTrack.imageUrl}
        size="md"
        className="!w-12 !h-12 !rounded-xl"
        showGlow={isPlaying}
      />

      <div className="flex-1 min-w-0">
        <h4 className="text-xs sm:text-sm font-bold text-white truncate">
          {currentTrack.title}
        </h4>
        <p className="text-[11px] text-slate-400 truncate flex items-center gap-1.5 mt-0.5">
          <span>{currentTrack.origin || currentTrack.category}</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-300 font-medium">{formatTime(position)}</span>
        </p>
      </div>

      <div className="flex items-center gap-2.5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:text-slate-200 active:scale-90 transition-transform"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-white" />
          ) : (
            <Play className="w-5 h-5 fill-white ml-0.5" />
          )}
        </button>

        <button
          onClick={nextTrack}
          className="p-1.5 text-white/90 hover:text-white transition-colors"
          title="Next Sound"
        >
          <SkipForward className="w-5 h-5 fill-white text-white" />
        </button>
      </div>

      {/* Slim progress bar at bottom */}
      <div className="absolute bottom-0 left-3.5 right-3.5 h-[2.5px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-white/80 transition-all duration-150"
          style={{ width: `${Math.min(progressPercent, 100)}%` }}
        />
      </div>
    </div>
  );
};

