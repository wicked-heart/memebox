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
      className="relative mx-3 mb-2 h-14 bg-card/95 backdrop-blur-xl border border-border/80 hover:border-neon-purple/40 rounded-2xl flex items-center px-3 gap-3 shadow-2xl cursor-pointer transition-all duration-200 active:scale-99 select-none"
    >
      <MemeArtwork
        emoji={currentTrack.emoji}
        accentColor={currentTrack.accentColor}
        size="sm"
        showGlow={isPlaying}
      />

      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-slate-100 truncate">
          {currentTrack.title}
        </h4>
        <p className="text-[11px] text-slate-400 truncate flex items-center gap-1.5">
          <span>{currentTrack.category}</span>
          <span className="text-slate-600">•</span>
          <span className="text-neon-purple font-medium">{formatTime(position)}</span>
        </p>
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-neon-purple hover:bg-neon-purple/90 text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        <button
          onClick={nextTrack}
          className="p-2 text-slate-400 hover:text-white transition-colors"
          title="Next Sound"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Slim progress bar at bottom */}
      <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-neon-purple transition-all duration-150"
          style={{ width: `${Math.min(progressPercent, 100)}%` }}
        />
      </div>
    </div>
  );
};
