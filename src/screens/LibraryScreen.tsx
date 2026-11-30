import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, MoreVertical, X, Play, Shuffle, Trash2 } from 'lucide-react';
import { MOCK_TRACKS, MOCK_COLLECTIONS } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';

interface LibraryRowItem {
  id: string;
  title: string;
  subtitle: string;
  isCustom?: boolean;
  thumbnail: React.ReactNode;
  trackIds: string[];
}

export const LibraryScreen: React.FC = () => {
  const navigate = useNavigate();
  const { likedTrackIds, userPlaylists, createPlaylist, playTrack, toggleShuffle, liveTracks } = usePlayerStore();

  const allTracks = useMemo(() => {
    const seen = new Set(MOCK_TRACKS.map((t) => t.audioUrl || t.id));
    const extras = liveTracks.filter((t) => !seen.has(t.audioUrl || t.id));
    return [...MOCK_TRACKS, ...extras];
  }, [liveTracks]);

  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [sortAlpha, setSortAlpha] = useState(false);

  // User liked tracks
  const likedTracks = useMemo(
    () => MOCK_TRACKS.filter((t) => likedTrackIds.includes(t.id)),
    [likedTrackIds]
  );

  // Collections imported from MyInstants India
  const indiaTrendingCollection = useMemo(
    () => MOCK_COLLECTIONS.find((c) => c.id === 'col_india_trending') || MOCK_COLLECTIONS[0],
    []
  );

  const hindiCollection = useMemo(
    () => MOCK_COLLECTIONS.find((c) => c.id === 'col_hindi') || MOCK_COLLECTIONS[1],
    []
  );

  const othersCollection = useMemo(
    () => MOCK_COLLECTIONS.find((c) => c.id === 'col_others') || MOCK_COLLECTIONS[2],
    []
  );

  // Built-in and user playlists mapped to clean rows
  const allLibraryItems = useMemo<LibraryRowItem[]>(() => {
    const items: LibraryRowItem[] = [
      {
        id: 'liked',
        title: 'Liked',
        subtitle: `${likedTrackIds.length} tracks`,
        trackIds: likedTrackIds,
        thumbnail: (
          <div className="w-full h-full bg-[#FBB5A5] flex items-center justify-center relative overflow-hidden">
            {/* Stylized Japanese Sakura / Music Note Emblem */}
            <svg
              className="w-8 h-8"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Petals */}
              <path
                d="M18 4C14.5 4 13.5 9.5 18 14.5C22.5 9.5 21.5 4 18 4Z"
                fill="#D83A52"
              />
              <path
                d="M28.5 11.5C26 8.5 21 11 19 16C25 15.5 29 13.5 28.5 11.5Z"
                fill="#D83A52"
              />
              <path
                d="M25.5 25.5C28 22 25 17.5 19 17C21.5 23 24 26 25.5 25.5Z"
                fill="#D83A52"
              />
              <path
                d="M10.5 25.5C12 26 14.5 23 17 17C11 17.5 8 22 10.5 25.5Z"
                fill="#D83A52"
              />
              <path
                d="M7.5 11.5C7 13.5 11 15.5 17 16C15 11 10 8.5 7.5 11.5Z"
                fill="#D83A52"
              />
              {/* Musical note cutout in center */}
              <circle cx="16" cy="19.5" r="2" fill="#FBB5A5" />
              <path
                d="M18 19.5V12.5C18 12.5 19.5 11.5 21 11.5"
                stroke="#FBB5A5"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ),
      },
      {
        id: indiaTrendingCollection.id,
        title: indiaTrendingCollection.name,
        subtitle: `${allTracks.length} tracks`,
        trackIds: allTracks.map((t) => t.id),
        thumbnail: (
          <img
            src={indiaTrendingCollection.imageUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80'}
            alt={indiaTrendingCollection.name}
            className="w-full h-full object-cover"
          />
        ),
      },
      {
        id: hindiCollection.id,
        title: 'Hindi',
        subtitle: `${hindiCollection.trackIds.length} tracks`,
        trackIds: hindiCollection.trackIds,
        thumbnail: (
          <img
            src={hindiCollection.imageUrl || 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=300&auto=format&fit=crop&q=80'}
            alt="Hindi"
            className="w-full h-full object-cover"
          />
        ),
      },
      {
        id: othersCollection.id,
        title: 'Others',
        subtitle: `${othersCollection.trackIds.length} tracks`,
        trackIds: othersCollection.trackIds,
        thumbnail: (
          <img
            src={othersCollection.imageUrl || 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=300&auto=format&fit=crop&q=80'}
            alt="Others"
            className="w-full h-full object-cover"
          />
        ),
      },
    ];

    // User created custom playlists
    userPlaylists.forEach((pl) => {
      items.push({
        id: pl.id,
        title: pl.name,
        subtitle: `${pl.trackIds.length} tracks`,
        trackIds: pl.trackIds,
        isCustom: true,
        thumbnail: (
          <div className="w-full h-full bg-[#18181A] border border-white/10 flex items-center justify-center text-2xl">
            {pl.emoji || '🎵'}
          </div>
        ),
      });
    });

    // Optional alphabetical sorting
    if (sortAlpha) {
      return [...items].sort((a, b) => a.title.localeCompare(b.title));
    }

    return items;
  }, [likedTrackIds, indiaTrendingCollection, hindiCollection, othersCollection, userPlaylists, sortAlpha, allTracks]);

  // Filtered by search query if search is open
  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return allLibraryItems;
    const q = searchQuery.toLowerCase().trim();
    return allLibraryItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [allLibraryItems, searchQuery]);

  const handleOpenItem = (item: LibraryRowItem) => {
    navigate(`/playlist/${item.id}`);
  };

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createPlaylist(newTitle.trim(), '🎧');
    setNewTitle('');
    setIsCreating(false);
  };

  const handlePlayItem = (item: LibraryRowItem, shuffle = false) => {
    const tracksToPlay = item.id === 'liked'
      ? likedTracks
      : item.trackIds
          .map((id) => allTracks.find((t) => t.id === id))
          .filter((t): t is typeof MOCK_TRACKS[0] => t !== undefined);

    if (tracksToPlay.length > 0) {
      if (shuffle) {
        const randomIndex = Math.floor(Math.random() * tracksToPlay.length);
        playTrack(tracksToPlay[randomIndex], tracksToPlay);
        toggleShuffle();
      } else {
        playTrack(tracksToPlay[0], tracksToPlay);
      }
    }
    setActiveMenuId(null);
  };

  return (
    <div
      onClick={() => setActiveMenuId(null)}
      className="min-h-full pb-36 select-none bg-black"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. TOP APP BAR (Library Title + 3 Action Icons)
          - Matching Search Screen scale and balanced inset (px-7 sm:px-8)
         ───────────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-7 sm:px-8 pt-11 sm:pt-12 pb-3">
        <h1 className="text-[34px] sm:text-[38px] font-extrabold text-white tracking-tight leading-none">Library</h1>

        {/* Top 3 Action Icons from Reference: Search, Plus, Document-Arrow */}
        <div className="flex items-center gap-4 text-white">
          {/* 1. Search in Library */}
          <button
            onClick={() => setIsSearching(!isSearching)}
            className="p-1 text-white hover:text-neutral-300 transition-colors active:scale-95"
            title="Search Playlists"
          >
            <Search className="w-5 h-5 stroke-[2.3]" />
          </button>

          {/* 2. Create Playlist (+) */}
          <button
            onClick={() => setIsCreating(true)}
            className="p-1 text-white hover:text-neutral-300 transition-colors active:scale-95"
            title="New Playlist"
          >
            <Plus className="w-6 h-6 stroke-[2.3]" />
          </button>

          {/* 3. Document / Import / Sort */}
          <button
            onClick={() => setSortAlpha(!sortAlpha)}
            className={`p-1 transition-colors active:scale-95 ${
              sortAlpha ? 'text-[#FF2E63]' : 'text-white hover:text-neutral-300'
            }`}
            title={sortAlpha ? 'Sorted Alphabetically' : 'Sort Items'}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="m11 13 3 3-3 3" />
              <path d="M7 16h7" />
            </svg>
          </button>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. INLINE SEARCH (When toggled)
         ───────────────────────────────────────────────────────────── */}
      {isSearching && (
        <div className="px-5 mb-3">
          <div className="relative flex items-center h-11 bg-[#212121] rounded-full px-4 border border-transparent focus-within:border-white/20 transition-all shadow-inner">
            <Search className="w-4 h-4 text-neutral-400 mr-2.5 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search playlists in your library..."
              autoFocus
              className="w-full bg-transparent text-white placeholder-neutral-400 text-xs font-normal outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-0.5 text-neutral-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. CLEAN & SIMPLE PLAYLIST LIST
         ───────────────────────────────────────────────────────────── */}
      <div className="mt-1 space-y-1">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => handleOpenItem(item)}
            className="relative flex items-center justify-between py-2 px-5 hover:bg-white/[0.04] active:bg-white/[0.08] transition-colors cursor-pointer group"
          >
            {/* Left: Thumbnail + Title + Subtitle */}
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              {/* 54px x 54px Rounded-Square Thumbnail */}
              <div className="w-[54px] h-[54px] rounded-2xl flex-shrink-0 overflow-hidden shadow-sm flex items-center justify-center relative bg-neutral-900">
                {item.thumbnail}
              </div>

              {/* Title & Track Count */}
              <div className="min-w-0 flex-1">
                <h3 className="text-[15.5px] font-bold text-white truncate leading-tight group-hover:text-slate-100">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 font-medium truncate mt-1">
                  {item.subtitle}
                </p>
              </div>
            </div>

            {/* Right: 3-dots Menu Button */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuId(activeMenuId === item.id ? null : item.id);
                }}
                className="p-2 text-neutral-400 hover:text-white rounded-full transition-colors flex-shrink-0"
                title="Options"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {/* 3-dots Dropdown Menu */}
              {activeMenuId === item.id && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 top-10 w-44 bg-[#1E1E20] border border-white/10 rounded-2xl shadow-2xl py-1.5 z-40 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-100"
                >
                  <button
                    onClick={() => handlePlayItem(item, false)}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Play</span>
                  </button>
                  <button
                    onClick={() => handlePlayItem(item, true)}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Shuffle</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. CREATE NEW PLAYLIST MODAL
         ───────────────────────────────────────────────────────────── */}
      {isCreating && (
        <div
          onClick={() => setIsCreating(false)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5 z-50 animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-[#1A1A1E] border border-white/15 rounded-3xl p-5 shadow-2xl space-y-4"
          >
            <h3 className="text-lg font-bold text-white">New Playlist</h3>
            <form onSubmit={handleCreatePlaylist} className="space-y-4">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Playlist name"
                autoFocus
                className="w-full bg-[#26262B] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-white/30"
              />
              <div className="flex justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newTitle.trim()}
                  className="px-5 py-2 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-colors disabled:opacity-40"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
