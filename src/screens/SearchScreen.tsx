import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, History } from 'lucide-react';
import { MOCK_COLLECTIONS, MOCK_TRACKS } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { searchMyInstantsSounds } from '../services/myInstantsService';
import { MemeTrack } from '../types';
import { TrackRow } from '../components/common/TrackRow';

interface SearchCategoryCard {
  id: string;
  name: string;
  bgColor: string;
  covers: [string, string];
}

const FOR_YOU_CATEGORIES: SearchCategoryCard[] = [
  {
    id: 'cat_monsoon',
    name: 'Monsoon',
    bgColor: '#453D2A',
    covers: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'cat_haryanvi',
    name: 'Haryanvi',
    bgColor: '#1D4155',
    covers: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'cat_gaming',
    name: 'Gaming',
    bgColor: '#31343B',
    covers: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'cat_desi_hiphop',
    name: 'Desi hip-hop',
    bgColor: '#312534',
    covers: [
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'cat_1980s',
    name: '1980s',
    bgColor: '#334A3C',
    covers: [
      'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'cat_sleep',
    name: 'Sleep',
    bgColor: '#372E4C',
    covers: [
      'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&auto=format&fit=crop&q=80',
    ],
  },
];

const MOODS_MOMENTS: SearchCategoryCard[] = [
  {
    id: 'mood_chill',
    name: 'Chill',
    bgColor: '#343A47',
    covers: [
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_commute',
    name: 'Commute',
    bgColor: '#4D4323',
    covers: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_diwali',
    name: 'Diwali',
    bgColor: '#292728',
    covers: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_energize',
    name: 'Energize',
    bgColor: '#453A25',
    covers: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_feel_good',
    name: 'Feel good',
    bgColor: '#324031',
    covers: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_focus',
    name: 'Focus',
    bgColor: '#2D3037',
    covers: [
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_party',
    name: 'Party',
    bgColor: '#442637',
    covers: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'mood_romance',
    name: 'Romance',
    bgColor: '#48272C',
    covers: [
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=200&auto=format&fit=crop&q=80',
    ],
  },
];

const RECENT_SEARCHES_KEY = 'memebox_recent_searches';

export const SearchScreen: React.FC = () => {
  const navigate = useNavigate();
  const { playTrack, liveTracks } = usePlayerStore();
  const [query, setQuery] = useState('');
  const [remoteTracks, setRemoteTracks] = useState<MemeTrack[]>([]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setRemoteTracks([]);
      return;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(async () => {
      try {
        const results = await searchMyInstantsSounds(trimmed);
        if (!cancelled) {
          setRemoteTracks(results);
        }
      } catch {
        if (!cancelled) setRemoteTracks([]);
      }
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      return stored ? JSON.parse(stored) : ['FAHHHHHHHHHHHHHH', 'Vine Boom', 'Aayein'];
    } catch {
      return ['FAHHHHHHHHHHHHHH', 'Vine Boom'];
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
    const localPool = [...MOCK_TRACKS, ...liveTracks];
    const localMatches = localPool.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.origin.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q)
    );
    const seenAudio = new Set(localMatches.map((t) => t.audioUrl || t.id));
    const merged = [...localMatches];
    for (const r of remoteTracks) {
      const key = r.audioUrl || r.id;
      if (!seenAudio.has(key)) {
        seenAudio.add(key);
        merged.push(r);
      }
    }
    return merged;
  }, [query, liveTracks, remoteTracks]);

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

  const handleCategoryClick = (categoryName: string) => {
    setQuery(categoryName);
    saveRecentSearch(categoryName);
  };

  return (
    <div className="min-h-full pb-36 select-none bg-black">
      {/* ─────────────────────────────────────────────────────────────
          1. TOP APP BAR (Title + Profile Picture)
          - Balanced spacing (px-7 sm:px-8) matching 28px reference inset
         ───────────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-7 sm:px-8 pt-11 sm:pt-12 pb-3">
        <h1 className="text-[34px] sm:text-[38px] font-extrabold text-white tracking-tight leading-none">Search</h1>
        <div
          onClick={() => navigate('/library')}
          className="w-8 h-8 rounded-full overflow-hidden border border-white/30 shadow-md cursor-pointer active:scale-95 transition-transform"
          title="Profile"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. SEARCH INPUT BAR (Full-width Dark Capsule)
         ───────────────────────────────────────────────────────────── */}
      <div className="px-5 mt-3">
        <div className="relative flex items-center h-12 bg-[#212121] rounded-full px-4 border border-transparent focus-within:border-white/20 transition-all shadow-inner">
          <Search className="w-5 h-5 text-neutral-400 mr-3 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveRecentSearch(query);
            }}
            placeholder="Search for tracks, albums, lyrics..."
            className="w-full bg-transparent text-white placeholder-neutral-400 text-sm font-normal outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. MAIN CONTENT: EXPLORE CATEGORIES (Default) OR SEARCH RESULTS
         ───────────────────────────────────────────────────────────── */}
      {!query.trim() ? (
        <div className="mt-6 space-y-7">
          {/* Recent Searches (if available) */}
          {recentSearches.length > 0 && (
            <div className="px-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-neutral-400 tracking-wide uppercase">
                  Recent
                </span>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      saveRecentSearch(term);
                    }}
                    className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#262626] border border-white/5 rounded-full px-3.5 py-1.5 text-xs text-neutral-300 transition-colors active:scale-95"
                  >
                    <History className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{term}</span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        removeRecentSearch(term);
                      }}
                      className="ml-0.5 text-neutral-500 hover:text-white"
                    >
                      ×
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: FOR YOU */}
          <div>
            <div className="px-5 mb-3.5">
              <h2 className="text-xl font-bold text-white tracking-tight">
                For you
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 px-5">
              {FOR_YOU_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.name)}
                  style={{ backgroundColor: cat.bgColor }}
                  className="h-[70px] sm:h-[76px] rounded-2xl relative overflow-hidden flex items-center justify-between p-3.5 cursor-pointer select-none active:scale-[0.98] transition-transform duration-150 group shadow-sm"
                >
                  <span className="text-white font-bold text-[14.5px] sm:text-[15.5px] leading-snug z-10 pr-2 max-w-[62%] line-clamp-2">
                    {cat.name}
                  </span>

                  {/* Overlapping Dual Angled Album Covers */}
                  <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-20 h-16 pointer-events-none flex items-center justify-end select-none">
                    <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-lg overflow-hidden shadow-md transform -rotate-12 translate-x-2 -translate-y-0.5 border border-black/20 opacity-90 flex-shrink-0 group-hover:-rotate-6 transition-transform duration-200">
                      <img
                        src={cat.covers[0]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-lg overflow-hidden shadow-xl transform rotate-6 translate-x-1 translate-y-1 border border-black/30 flex-shrink-0 z-10 group-hover:rotate-3 transition-transform duration-200">
                      <img
                        src={cat.covers[1]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION: MOODS & MOMENTS */}
          <div>
            <div className="px-5 mb-3.5">
              <h2 className="text-xl font-bold text-white tracking-tight">
                Moods & moments
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 px-5">
              {MOODS_MOMENTS.map((mood) => (
                <div
                  key={mood.id}
                  onClick={() => handleCategoryClick(mood.name)}
                  style={{ backgroundColor: mood.bgColor }}
                  className="h-[70px] sm:h-[76px] rounded-2xl relative overflow-hidden flex items-center justify-between p-3.5 cursor-pointer select-none active:scale-[0.98] transition-transform duration-150 group shadow-sm"
                >
                  <span className="text-white font-bold text-[14.5px] sm:text-[15.5px] leading-snug z-10 pr-2 max-w-[62%] line-clamp-2">
                    {mood.name}
                  </span>

                  {/* Overlapping Dual Angled Album Covers */}
                  <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-20 h-16 pointer-events-none flex items-center justify-end select-none">
                    <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-lg overflow-hidden shadow-md transform -rotate-12 translate-x-2 -translate-y-0.5 border border-black/20 opacity-90 flex-shrink-0 group-hover:-rotate-6 transition-transform duration-200">
                      <img
                        src={mood.covers[0]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-lg overflow-hidden shadow-xl transform rotate-6 translate-x-1 translate-y-1 border border-black/30 flex-shrink-0 z-10 group-hover:rotate-3 transition-transform duration-200">
                      <img
                        src={mood.covers[1]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Query has value: Clean, organized search results */
        <div className="mt-5 space-y-6">
          {filteredTracks.length === 0 && filteredCollections.length === 0 ? (
            <div className="py-20 px-6 text-center space-y-3">
              <span className="text-5xl block">🔍</span>
              <h3 className="text-base font-bold text-white">
                No results found for "{query}"
              </h3>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                Check the spelling or try searching for another track, artist, or meme.
              </p>
            </div>
          ) : (
            <>
              {/* Matching Playlists */}
              {filteredCollections.length > 0 && (
                <div className="px-5">
                  <h3 className="text-sm font-bold text-neutral-300 mb-3 tracking-wide">
                    Playlists & Boxes
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredCollections.map((col) => (
                      <div
                        key={col.id}
                        onClick={() => {
                          saveRecentSearch(query);
                          navigate(`/playlist/${col.id}`);
                        }}
                        className="cursor-pointer group select-none"
                      >
                        <div className="w-full aspect-square rounded-2xl overflow-hidden bg-neutral-900 shadow-md">
                          {col.imageUrl ? (
                            <img
                              src={col.imageUrl}
                              alt={col.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                            />
                          ) : (
                            <div
                              className="w-full h-full flex items-center justify-center text-4xl"
                              style={{
                                background: `linear-gradient(135deg, ${col.startColor}, ${col.endColor})`,
                              }}
                            >
                              {col.emoji}
                            </div>
                          )}
                        </div>
                        <div className="mt-2">
                          <h4 className="text-xs font-bold text-white truncate leading-tight group-hover:text-slate-200">
                            {col.name}
                          </h4>
                          <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                            {col.curator || `${col.trackIds?.length || 0} sounds`}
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
                  <div className="px-5 mb-2">
                    <h3 className="text-sm font-bold text-neutral-300 tracking-wide">
                      Songs & Sounds
                    </h3>
                  </div>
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
