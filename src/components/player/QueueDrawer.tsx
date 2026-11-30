import React from 'react';
import { X, Volume2 } from 'lucide-react';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MemeArtwork } from '../common/MemeArtwork';

export const QueueDrawer: React.FC = () => {
  const { isQueueOpen, setQueueOpen, queue, queueIndex, playTrack } = usePlayerStore();

  if (!isQueueOpen) return null;

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end justify-center animate-fadeIn"
      onClick={() => setQueueOpen(false)}
    >
      <div
        className="w-full max-w-md h-[72vh] bg-surface border-t border-border rounded-t-4xl flex flex-col p-5 shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div>
            <h3 className="text-base font-black text-white">Up Next</h3>
            <p className="text-xs text-slate-400 mt-0.5">{queue.length} sounds queued</p>
          </div>
          <button
            onClick={() => setQueueOpen(false)}
            className="p-1.5 rounded-full bg-card hover:bg-card-hover text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto mt-3 space-y-1.5 pr-1 no-scrollbar">
          {queue.map((track, idx) => {
            const isCurrent = idx === queueIndex;
            return (
              <div
                key={`${track.id}-${idx}`}
                onClick={() => {
                  playTrack(track, queue);
                  setQueueOpen(false);
                }}
                className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-colors ${
                  isCurrent
                    ? 'bg-neon-purple/20 border border-neon-purple/40 text-white'
                    : 'hover:bg-card text-slate-300'
                }`}
              >
                <span className="w-5 text-xs font-bold text-center text-slate-500">
                  {isCurrent ? (
                    <Volume2 className="w-3.5 h-3.5 mx-auto text-neon-purple animate-pulse" />
                  ) : (
                    idx + 1
                  )}
                </span>

                <MemeArtwork
                  emoji={track.emoji}
                  accentColor={track.accentColor}
                  imageUrl={track.imageUrl}
                  size="sm"
                />

                <div className="min-w-0 flex-1">
                  <h4 className={`text-xs font-bold truncate ${isCurrent ? 'text-neon-purple-glow' : 'text-slate-100'}`}>
                    {track.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate">{track.category}</p>
                </div>

                <span className="text-[11px] text-slate-500 font-medium">
                  {formatDuration(track.durationSeconds)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

