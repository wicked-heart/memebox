import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, History, TrendingUp } from 'lucide-react';
import { MOCK_COLLECTIONS, MOCK_TRACKS, TRENDING_SEARCHES } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { SectionHeader } from '../components/common/SectionHeader';
import { TrackRow } from '../components/common/TrackRow';

const RECENT_SEARCHES_KEY = 'memebox_recent_searches';

export const SearchScreen: React.FC = () => {
  const navigate = useNavigate();
  const { playTrack } = usePlayerStore();
  const [query, setQuery] = useState('');

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      return stored ? JSON.parse(stored) : ['Vine Boom', 'Emotional Damage', 'Kasautii Zoom'];
    } catch {
      return ['Vine Boom', 'Emotional Damage'];
    }
  });

  const saveRecentSearch = (term: string) => {
    if (!term.trim()) return;
    const clean = term.trim();
    const updated = [clean, ...recentSearches.filter((s) => s.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
    setRecentSearches(updated);
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const removeRecentSearch = (term: string) => {
    const updated = recentSearches.filter((s) => s !== term);
    setRecentSearches(updated);
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  };

  const filteredTracks = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return MOCK_TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.origin.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredCollections = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return MOCK_COLLECTIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.curator.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4 pb-6">
      <div className="px-5 pt-3">
        <h1 className="text-2xl font-black text-white tracking-tight">Search</h1>

        {/* Search Field */}
        <div className="relative mt-3.5 flex items-center">
          <Search className="absolute left-4 w-4 h-4 text-neon-purple pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search memes, sounds, dialogues..."
            autoFocus
            className="w-full bg-card border border-border focus:border-neon-purple rounded-2xl pl-11 pr-10 py-3 text-xs text-white placeholder-slate-500 outline-none transition-colors"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 p-1 rounded-full text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Query is Empty: Recent + Trending */}
      {!query.trim() ? (
        <div className="space-y-5">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div>
              <SectionHeader
                title="Recent Searches"
                actionText="Clear all"
                onAction={clearRecentSearches}
              />
              <div className="px-5 space-y-1">
                {recentSearches.map((term) => (
                  <div
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      saveRecentSearch(term);
                    }}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-card cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-3 text-slate-300 group-hover:text-white">
                      <History className="w-4 h-4 text-slate-500" />
                      <span className="text-xs font-medium">{term}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeRecentSearch(term);
                      }}
                      className="p-1 text-slate-500 hover:text-slate-300"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches Tags */}
          <div>
            <SectionHeader
              title="Trending Searches 🚀"
              subtitle="What the internet is listening to"
            />
            <div className="flex flex-wrap gap-2 px-5 pt-1">
              {TRENDING_SEARCHES.map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setQuery(tag);
                    saveRecentSearch(tag);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-card hover:bg-card-hover border border-border rounded-full text-xs font-semibold text-slate-200 transition-colors"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-neon-orange" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Query has value: Results */
        <div className="space-y-4">
          {filteredTracks.length === 0 && filteredCollections.length === 0 ? (
            /* Humorous Empty State */
            <div className="py-16 px-6 text-center space-y-3">
              <span className="text-6xl block">🗿</span>
              <h3 className="text-base font-extrabold text-white">
                No memes found in this timeline
              </h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Try searching for 'Vine Boom', 'Bruh', 'Emotional Damage' or 'Kasautii Zoom'.
              </p>
            </div>
          ) : (
            <>
              {/* Matching Playlists */}
              {filteredCollections.length > 0 && (
                <div>
                  <SectionHeader
                    title={`Playlists (${filteredCollections.length})`}
                    subtitle={`Curated collections matching "${query}"`}
                  />
                  <div className="px-5 lg:px-2 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {filteredCollections.map((col) => (
                      <div
                        key={col.id}
                        onClick={() => {
                          saveRecentSearch(query);
                          navigate(`/playlist/${col.id}`);
                        }}
                        className="flex items-center gap-3 p-3 bg-card border border-border rounded-2xl cursor-pointer hover:border-neon-purple/50 transition-colors"
                      >
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${col.startColor}, ${col.endColor})`,
                          }}
                        >
                          {col.emoji}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-bold text-white truncate">
                            {col.name}
                          </h4>
                          <p className="text-[10px] text-slate-400 truncate">
                            {col.trackIds.length} sounds • By {col.curator}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Tracks */}
              {filteredTracks.length > 0 && (
                <div>
                  <SectionHeader
                    title={`Sounds (${filteredTracks.length})`}
                    subtitle={`Audio clips matching "${query}"`}
                  />
                  <div className="space-y-0.5">
                    {filteredTracks.map((track) => (
                      <TrackRow
                        key={track.id}
                        track={track}
                        onSelect={() => {
                          saveRecentSearch(query);
                          playTrack(track, filteredTracks);
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

