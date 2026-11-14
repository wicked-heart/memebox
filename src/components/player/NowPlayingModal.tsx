import React, { useState } from 'react';
import {
  ChevronDown,
  ListMusic,
  Heart,
  Shuffle,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Repeat,
  Repeat1,
  PlusCircle,
} from 'lucide-react';
import { usePlayerStore } from '../../stores/usePlayerStore';

export const NowPlayingModal: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    togglePlay,
    previousTrack,
    nextTrack,
    seek,
    isShuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
    likedTrackIds,
    toggleLike,
    isNowPlayingOpen,
    closeNowPlaying,
    setQueueOpen,
    openAddToPlaylist,
    queue,
  } = usePlayerStore();

  const [draggingPos, setDraggingPos] = useState<number | null>(null);

  if (!isNowPlayingOpen || !currentTrack) return null;

  const isLiked = likedTrackIds.includes(currentTrack.id);
  const currentVal = draggingPos !== null ? draggingPos : position;
  const progressPercent = duration > 0 ? (currentVal / duration) * 100 : 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-6 pt-safe pb-8 overflow-hidden select-none animate-slideUp"
      style={{
        background: `radial-gradient(circle at 50% 15%, ${currentTrack.accentColor}33 0%, #111422 60%, #0B0E14 100%)`,
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={closeNowPlaying}
          className="w-10 h-10 rounded-full bg-card/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors active:scale-90"
        >
          <ChevronDown className="w-6 h-6" />
        </button>

        <div className="text-center">
          <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">
            Playing From MemeBox
          </span>
          <h4 className="text-xs font-bold text-slate-100 mt-0.5">
            {currentTrack.category}
          </h4>
        </div>

        <button
          onClick={() => setQueueOpen(true)}
          className="w-10 h-10 rounded-full bg-card/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors active:scale-90"
          title="Queue"
        >
          <ListMusic className="w-5 h-5" />
        </button>
      </div>

      {/* Hero Artwork - Clean borderless picture */}
      <div className="my-auto flex flex-col items-center">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl sm:rounded-4xl shadow-2xl flex items-center justify-center overflow-hidden transition-all duration-300 bg-surface">
          {currentTrack.imageUrl ? (
            <img
              src={currentTrack.imageUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${currentTrack.accentColor}, #1B2234)`,
              }}
            >
              <span className="text-8xl filter drop-shadow-lg transform transition-transform hover:scale-105 duration-200">
                {currentTrack.emoji}
              </span>
            </div>
          )}

          {/* Bottom Tagline Ribbon */}
          <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-sm px-4 py-2 text-center">
            <p className="text-xs font-semibold text-white/90 truncate">
              {currentTrack.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Control Deck */}
      <div className="space-y-4">
        {/* Title, Origin & Favorite */}
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1 pr-3">
            <h2 className="text-xl sm:text-2xl font-black text-white truncate leading-tight">
              {currentTrack.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 truncate">
              {currentTrack.origin} • {currentTrack.playCount} plays
            </p>
          </div>

          <button
            onClick={() => toggleLike(currentTrack.id)}
            className={`p-3 rounded-full bg-card/80 border border-white/10 transition-transform active:scale-80 ${
              isLiked ? 'text-neon-orange' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Heart className={`w-6 h-6 ${isLiked ? 'fill-neon-orange' : ''}`} />
          </button>
        </div>

        {/* Progress Scrubber */}
        <div className="space-y-1">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={currentVal}
              onChange={(e) => setDraggingPos(parseFloat(e.target.value))}
              onMouseUp={() => {
                if (draggingPos !== null) {
                  seek(draggingPos);
                  setDraggingPos(null);
                }
              }}
              onTouchEnd={() => {
                if (draggingPos !== null) {
                  seek(draggingPos);
                  setDraggingPos(null);
                }
              }}
              className="player-slider w-full"
            />
          </div>
          <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-0.5">
            <span>{formatTime(currentVal)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Playback Controls Row */}
        <div className="flex items-center justify-between px-2 pt-1">
          <button
            onClick={toggleShuffle}
            className={`p-2 transition-colors ${
              isShuffle ? 'text-neon-purple' : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Shuffle"
          >
            <Shuffle className="w-5 h-5" />
          </button>

          <button
            onClick={previousTrack}
            className="w-12 h-12 rounded-full bg-card hover:bg-card-hover border border-white/5 flex items-center justify-center text-white active:scale-90 transition-transform"
            title="Previous"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          <button
            onClick={togglePlay}
            className="w-18 h-18 p-4.5 rounded-full bg-neon-purple hover:bg-neon-purple/90 text-white flex items-center justify-center shadow-2xl active:scale-95 transition-transform"
            style={{
              boxShadow: '0 8px 30px rgba(139, 92, 246, 0.6)',
            }}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </button>

          <button
            onClick={nextTrack}
            className="w-12 h-12 rounded-full bg-card hover:bg-card-hover border border-white/5 flex items-center justify-center text-white active:scale-90 transition-transform"
            title="Next"
          >
            <SkipForward className="w-5 h-5" />
          </button>

          <button
            onClick={toggleRepeat}
            className={`p-2 transition-colors ${
              repeatMode !== 'off' ? 'text-neon-purple' : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Repeat"
          >
            {repeatMode === 'one' ? (
              <Repeat1 className="w-5 h-5" />
            ) : (
              <Repeat className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between pt-2 px-1 text-xs">
          <button
            onClick={() => openAddToPlaylist(currentTrack)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-card/80 border border-white/10 text-slate-200 hover:text-white transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-neon-purple" />
            <span className="font-bold">Add to Mix</span>
          </button>

          <button
            onClick={() => setQueueOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-card/80 border border-white/10 text-slate-200 hover:text-white transition-colors"
          >
            <ListMusic className="w-4 h-4 text-neon-orange" />
            <span className="font-bold">Up Next ({queue.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
};

