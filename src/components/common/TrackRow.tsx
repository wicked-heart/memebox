import React from 'react';
import { Heart, MoreVertical, Play, Volume2 } from 'lucide-react';
import { MemeTrack } from '../../types';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MemeArtwork } from './MemeArtwork';

interface TrackRowProps {
  track: MemeTrack;
  rank?: number;
  showRank?: boolean;
  onSelect?: () => void;
}

export const TrackRow: React.FC<TrackRowProps> = ({
  track,
  rank,
  showRank = false,
  onSelect,
}) => {
  const { currentTrack, isPlaying, playTrack, toggleLike, likedTrackIds, openAddToPlaylist } = usePlayerStore();
  const isCurrent = currentTrack?.id === track.id;
  const isLiked = likedTrackIds.includes(track.id);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleClick = () => {
    if (onSelect) {
      onSelect();
    } else {
      playTrack(track);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`group flex items-center justify-between px-4 py-2.5 mx-2 rounded-2xl cursor-pointer transition-all duration-150 select-none ${
        isCurrent
          ? 'bg-neon-purple/15 border border-neon-purple/30 text-white'
          : 'hover:bg-card-hover text-slate-200'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {showRank && (
          <span
            className={`w-6 text-xs font-black text-center flex-shrink-0 ${
              rank && rank <= 3 ? 'text-neon-orange' : 'text-slate-500'
            }`}
          >
            {isCurrent && isPlaying ? (
              <Volume2 className="w-4 h-4 mx-auto text-neon-purple animate-pulse" />
            ) : (
              `#${rank}`
            )}
          </span>
        )}

        <MemeArtwork
          emoji={track.emoji}
          accentColor={track.accentColor}
          imageUrl={track.imageUrl}
          size="sm"
          showGlow={isCurrent && isPlaying}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h4
              className={`text-sm font-bold truncate leading-snug ${
                isCurrent ? 'text-neon-purple-glow font-black' : 'text-slate-100'
              }`}
            >
              {track.title}
            </h4>
            {track.isTrending && (
              <span className="bg-neon-orange/20 text-neon-orange text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-wider flex-shrink-0">
                VIRAL
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 truncate mt-0.5 flex items-center gap-1.5">
            <span>{track.category}</span>
            <span className="text-slate-600">•</span>
            <span>{track.playCount}</span>
            <span className="text-slate-600">•</span>
            <span>{formatDuration(track.durationSeconds)}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 ml-2 flex-shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(track.id);
          }}
          className={`p-2 rounded-full transition-transform active:scale-80 ${
            isLiked ? 'text-neon-orange' : 'text-slate-500 hover:text-slate-300'
          }`}
          title={isLiked ? 'Unlike' : 'Like'}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-neon-orange' : ''}`} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            openAddToPlaylist(track);
          }}
          className="p-2 rounded-full text-slate-500 hover:text-slate-300 transition-colors"
          title="Add to Playlist"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

