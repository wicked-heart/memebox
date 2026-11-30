import React, { useState } from 'react';
import { X, Plus, Check } from 'lucide-react';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MemeArtwork } from './MemeArtwork';

export const AddToPlaylistModal: React.FC = () => {
  const {
    activePlaylistModalTrack,
    openAddToPlaylist,
    userPlaylists,
    addTrackToPlaylist,
    createPlaylist,
  } = usePlayerStore();

  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showCreateInput, setShowCreateInput] = useState(false);

  if (!activePlaylistModalTrack) return null;

  const handleCreateNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    createPlaylist(newPlaylistName.trim(), '🔥');
    const updated = usePlayerStore.getState().userPlaylists;
    const created = updated[updated.length - 1];
    if (created) {
      addTrackToPlaylist(created.id, activePlaylistModalTrack.id);
    }
    setNewPlaylistName('');
    setShowCreateInput(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={() => openAddToPlaylist(null)}
    >
      <div
        className="w-full max-w-sm bg-surface border border-border rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <h3 className="text-base font-black text-white">Add to Playlist</h3>
          <button
            onClick={() => openAddToPlaylist(null)}
            className="p-1 rounded-full text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Track Preview */}
        <div className="flex items-center gap-3 bg-card p-3 rounded-2xl my-4 border border-border">
          <MemeArtwork
            emoji={activePlaylistModalTrack.emoji}
            accentColor={activePlaylistModalTrack.accentColor}
            imageUrl={activePlaylistModalTrack.imageUrl}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-bold text-white truncate">
              {activePlaylistModalTrack.title}
            </h4>
            <p className="text-xs text-slate-400 truncate">
              {activePlaylistModalTrack.category}
            </p>
          </div>
        </div>

        {/* User Playlists List */}
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1 no-scrollbar">
          {userPlaylists.map((playlist) => {
            const hasTrack = playlist.trackIds.includes(activePlaylistModalTrack.id);
            return (
              <button
                key={playlist.id}
                onClick={() => addTrackToPlaylist(playlist.id, activePlaylistModalTrack.id)}
                disabled={hasTrack}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-colors ${
                  hasTrack
                    ? 'bg-card/40 border-border opacity-60'
                    : 'bg-card border-border hover:border-neon-purple text-white active:scale-98'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{playlist.emoji}</span>
                  <div>
                    <div className="text-xs font-bold text-white">{playlist.name}</div>
                    <div className="text-[10px] text-slate-400">
                      {playlist.trackIds.length} sounds
                    </div>
                  </div>
                </div>
                {hasTrack ? (
                  <Check className="w-4 h-4 text-neon-green" />
                ) : (
                  <Plus className="w-4 h-4 text-neon-purple" />
                )}
              </button>
            );
          })}
        </div>

        {/* Create New Playlist option */}
        <div className="mt-4 pt-3 border-t border-border">
          {!showCreateInput ? (
            <button
              onClick={() => setShowCreateInput(true)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-card border border-border hover:border-neon-purple text-xs font-bold text-slate-200 transition-colors"
            >
              <Plus className="w-4 h-4 text-neon-purple" />
              <span>Create New Playlist</span>
            </button>
          ) : (
            <form onSubmit={handleCreateNew} className="flex gap-2">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Playlist name..."
                autoFocus
                className="flex-1 bg-card border border-border focus:border-neon-purple rounded-xl px-3 py-2 text-xs text-white outline-none"
              />
              <button
                type="submit"
                className="bg-neon-purple text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-neon-purple/90 transition-colors"
              >
                Create
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

