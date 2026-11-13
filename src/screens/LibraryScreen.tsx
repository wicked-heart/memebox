import React, { useState, useMemo } from 'react';
import { Plus, Play, DownloadCloud, Heart } from 'lucide-react';
import { MOCK_TRACKS } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { SectionHeader } from '../components/common/SectionHeader';
import { TrackRow } from '../components/common/TrackRow';

export const LibraryScreen: React.FC = () => {
  const { likedTrackIds, savedTrackIds, userPlaylists, createPlaylist, playTrack } = usePlayerStore();
  const [activeFilter, setActiveFilter] = useState<'all' | 'playlists' | 'liked' | 'saved'>('all');
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const likedTracks = useMemo(
    () => MOCK_TRACKS.filter((t) => likedTrackIds.includes(t.id)),
    [likedTrackIds]
  );

  const savedTracks = useMemo(
    () => MOCK_TRACKS.filter((t) => savedTrackIds.includes(t.id)),
    [savedTrackIds]
  );

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createPlaylist(newTitle.trim(), '🎧');
    setNewTitle('');
    setIsCreating(false);
  };

  const handlePlayLiked = () => {
    if (likedTracks.length > 0) {
      playTrack(likedTracks[0], likedTracks);
    }
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-center justify-between px-5 pt-3">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Your Library</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Saved memes, custom playlists & liked clips
          </p>
        </div>

        <button
          onClick={() => setIsCreating(true)}
          className="w-9 h-9 rounded-full bg-neon-purple hover:bg-neon-purple/90 text-white flex items-center justify-center shadow-lg shadow-neon-purple/30 active:scale-95 transition-transform"
          title="New Playlist"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 px-5 overflow-x-auto no-scrollbar py-1">
        {[
          { id: 'all', label: 'All' },
          { id: 'playlists', label: 'Playlists' },
          { id: 'liked', label: 'Liked Sounds' },
          { id: 'saved', label: 'Saved' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              activeFilter === tab.id
                ? 'bg-neon-purple text-white'
                : 'bg-card hover:bg-card-hover border border-border text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Liked Sounds Hero Banner */}
      {(activeFilter === 'all' || activeFilter === 'liked') && (
        <div className="px-5">
          <div
            className="relative h-32 rounded-3xl p-4 flex flex-col justify-between overflow-hidden shadow-xl border border-white/10"
            style={{
              background: 'linear-gradient(135deg, #FF5E3A, #8B5CF6)',
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-1.5 drop-shadow-sm">
                  <Heart className="w-5 h-5 fill-white" />
                  <span>Liked Sounds</span>
                </h3>
                <p className="text-xs text-white/80 font-medium mt-0.5">
                  {likedTracks.length} favorite clips saved
                </p>
              </div>

              <button
                onClick={handlePlayLiked}
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 text-black flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                title="Play All Liked"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </button>
            </div>

            <span className="text-[10px] font-bold text-white/70">
              Auto-synced with heart taps
            </span>
          </div>
        </div>
      )}

      {/* Offline Cache Indicator */}
      {activeFilter === 'all' && (
        <div className="px-5">
          <div className="flex items-center justify-between p-3.5 bg-card border border-border rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-neon-green/15 text-neon-green flex items-center justify-center">
                <DownloadCloud className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Downloaded Sounds</h4>
                <p className="text-[10px] text-slate-400">
                  Pre-cached for offline troll operations
                </p>
              </div>
            </div>
            <span className="bg-border text-[9px] font-bold text-neon-green px-2 py-0.5 rounded-full">
              Offline Ready
            </span>
          </div>
        </div>
      )}

      {/* Inline Create Playlist Form */}
      {isCreating && (
        <form onSubmit={handleCreatePlaylist} className="mx-5 p-3.5 bg-card border border-neon-purple rounded-2xl space-y-2.5">
          <h4 className="text-xs font-bold text-white">Create New Playlist</h4>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. 2 AM Troll Arsenal"
              autoFocus
              className="flex-1 bg-surface border border-border rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-neon-purple"
            />
            <button
              type="submit"
              className="bg-neon-purple text-white px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-neon-purple/90"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-2 text-slate-400 hover:text-white text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* User Playlists */}
      {(activeFilter === 'all' || activeFilter === 'playlists') && (
        <div>
          <SectionHeader
            title={`Your Playlists (${userPlaylists.length})`}
            subtitle="Custom meme configurations"
          />
          <div className="px-5 lg:px-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {userPlaylists.map((pl) => {
              const plTracks = pl.trackIds
                .map((id) => MOCK_TRACKS.find((t) => t.id === id))
                .filter((t): t is typeof MOCK_TRACKS[0] => t !== undefined);

              return (
                <div
                  key={pl.id}
                  onClick={() => {
                    if (plTracks.length > 0) playTrack(plTracks[0], plTracks);
                  }}
                  className="flex items-center justify-between p-3 bg-card border border-border rounded-2xl cursor-pointer hover:border-neon-purple/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl w-10 h-10 rounded-xl bg-surface flex items-center justify-center">
                      {pl.emoji}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-white">{pl.name}</h4>
                      <p className="text-[10px] text-slate-400">
                        {pl.trackIds.length} sounds
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (plTracks.length > 0) playTrack(plTracks[0], plTracks);
                    }}
                    className="p-2 rounded-full text-neon-purple hover:bg-surface"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Liked Tracks List */}
      {(activeFilter === 'liked' || (activeFilter === 'all' && likedTracks.length > 0)) && (
        <div>
          <SectionHeader
            title={`Liked Clips (${likedTracks.length})`}
            subtitle="Your hall of fame"
          />
          <div className="space-y-0.5">
            {likedTracks.map((track) => (
              <TrackRow
                key={track.id}
                track={track}
                onSelect={() => playTrack(track, likedTracks)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Saved Tracks List */}
      {(activeFilter === 'saved' || (activeFilter === 'all' && savedTracks.length > 0)) && (
        <div>
          <SectionHeader
            title={`Saved for Later (${savedTracks.length})`}
            subtitle="Audio bookmarks"
          />
          <div className="space-y-0.5">
            {savedTracks.map((track) => (
              <TrackRow
                key={track.id}
                track={track}
                onSelect={() => playTrack(track, savedTracks)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

