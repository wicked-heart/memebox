import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Heart,
  ListMusic,
  Maximize2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MemeArtwork } from '../common/MemeArtwork';

export const DesktopPlayerBar: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    togglePlay,
    previousTrack,
    nextTrack,
    seek,
    setVolume: setAudioVolume,
    isShuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
    likedTrackIds,
    toggleLike,
    openNowPlaying,
    setQueueOpen,
  } = usePlayerStore();

  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [draggingPos, setDraggingPos] = useState<number | null>(null);

  if (!currentTrack) return null;

  const isLiked = likedTrackIds.includes(currentTrack.id);
  const currentVal = draggingPos !== null ? draggingPos : position;
  const progressPercent = duration > 0 ? (currentVal / duration) * 100 : 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPos = parseFloat(e.target.value);
    setDraggingPos(newPos);
  };

  const handleSeekCommit = () => {
    if (draggingPos !== null) {
      seek(draggingPos);
      setDraggingPos(null);
    }
  };

  return (
    <footer className="hidden lg:flex fixed bottom-0 left-0 right-0 h-22 bg-black/95 backdrop-blur-2xl border-t border-[#1C1C1C] px-6 items-center justify-between z-40 select-none">
      {/* 1. Track Info (Left) */}
      <div className="flex items-center gap-3.5 w-[30%] min-w-0">
        <div
          onClick={openNowPlaying}
          className="cursor-pointer flex-shrink-0 group relative overflow-hidden rounded-xl"
        >
          <MemeArtwork
            emoji={currentTrack.emoji}
            accentColor={currentTrack.accentColor}
            imageUrl={currentTrack.imageUrl}
            size="md"
            className="w-13 h-13 group-hover:scale-105 transition-transform"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h4
            onClick={openNowPlaying}
            className="text-sm font-bold text-white truncate cursor-pointer hover:underline"
          >
            {currentTrack.title}
          </h4>
          <p className="text-xs text-slate-400 truncate mt-0.5">
            {currentTrack.origin || currentTrack.category}
          </p>
        </div>

        <button
          onClick={() => toggleLike(currentTrack.id)}
          className={`p-2 rounded-full transition-colors flex-shrink-0 ${
            isLiked ? 'text-[#FF2E63]' : 'text-slate-400 hover:text-white'
          }`}
          title={isLiked ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* 2. Playback Controls & Scrubber (Center) */}
      <div className="flex flex-col items-center w-[40%] max-w-xl">
        <div className="flex items-center gap-4 mb-1">
          <button
            onClick={toggleShuffle}
            className={`p-1.5 transition-colors ${
              isShuffle ? 'text-[#FF2E63]' : 'text-slate-400 hover:text-white'
            }`}
            title="Shuffle"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <button
            onClick={previousTrack}
            className="p-1.5 text-slate-300 hover:text-white transition-colors"
            title="Previous"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white hover:bg-slate-200 text-black flex items-center justify-center shadow-lg transition-transform active:scale-95"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-black" />
            ) : (
              <Play className="w-5 h-5 fill-black ml-0.5" />
            )}
          </button>

          <button
            onClick={nextTrack}
            className="p-1.5 text-slate-300 hover:text-white transition-colors"
            title="Next"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={toggleRepeat}
            className={`p-1.5 transition-colors ${
              repeatMode !== 'off'
                ? 'text-[#FF2E63]'
                : 'text-slate-400 hover:text-white'
            }`}
            title={`Repeat: ${repeatMode}`}
          >
            {repeatMode === 'one' ? (
              <Repeat1 className="w-4 h-4" />
            ) : (
              <Repeat className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Timeline Scrubber */}
        <div className="w-full flex items-center gap-2.5">
          <span className="text-[11px] text-slate-400 font-mono w-9 text-right">
            {formatTime(currentVal)}
          </span>

          <div className="relative flex-1 flex items-center h-4 group">
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={currentVal}
              onChange={handleSeekChange}
              onMouseUp={handleSeekCommit}
              onTouchEnd={handleSeekCommit}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            {/* Background track */}
            <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden group-hover:h-1.5 transition-all">
              <div
                className="h-full bg-white group-hover:bg-[#FF2E63] transition-colors"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <span className="text-[11px] text-slate-400 font-mono w-9">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* 3. Volume & Screen Utilities (Right) */}
      <div className="flex items-center justify-end gap-3 w-[30%]">
        <button
          onClick={() => setQueueOpen(true)}
          className="p-2 text-slate-400 hover:text-white transition-colors"
          title="Queue"
        >
          <ListMusic className="w-5 h-5" />
        </button>

        {/* Volume Controls */}
        <div className="flex items-center gap-2 group">
          <button
            onClick={() => {
              const nextMuted = !isMuted;
              setIsMuted(nextMuted);
              setAudioVolume(nextMuted ? 0 : volume / 100);
            }}
            className="p-1.5 text-slate-400 hover:text-white transition-colors"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const nextVol = parseInt(e.target.value, 10);
              setVolume(nextVol);
              setAudioVolume(nextVol / 100);
              if (isMuted) setIsMuted(false);
            }}
            className="w-20 h-1 bg-white/20 accent-[#FF2E63] rounded-full cursor-pointer"
          />
        </div>

        <button
          onClick={openNowPlaying}
          className="p-2 text-slate-400 hover:text-white transition-colors"
          title="Full Player"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};

