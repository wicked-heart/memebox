import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, MoreVertical, Compass, Sparkles, Dices, ChevronRight } from 'lucide-react';
import { MOCK_COLLECTIONS, MOCK_TRACKS, MOCK_CATEGORIES } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { SectionHeader } from '../components/common/SectionHeader';
import { CollectionCard } from '../components/common/CollectionCard';
import { MemeArtwork } from '../components/common/MemeArtwork';
import { MemeTrack } from '../types';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { playTrack, recentlyPlayed, openAddToPlaylist, currentTrack } = usePlayerStore();

  // Featured Hero Track (Image 1 style hero continue banner)
  const heroTrack = useMemo(() => {
    return (
      MOCK_TRACKS.find((t) => t.id === 'track_hero_hungama') ||
      currentTrack ||
      MOCK_TRACKS[0]
    );
  }, [currentTrack]);

  // Image 2 style "Recently" tracks (columns of 3 tracks each)
  const recentColumns = useMemo(() => {
    // Combine real recently played with curated iconic mock tracks so it's always rich
    const combinedTracks: MemeTrack[] = [...recentlyPlayed];
    const fallbackIds = [
      'track_bum_baa',
      'track_burn_world',
      'track_boshret_kheir',
      'track_r_rajkumar',
      'track_24k_magic',
      'track_1',
      'track_2',
      'track_3',
      'track_8',
    ];

    fallbackIds.forEach((id) => {
      if (!combinedTracks.some((t) => t.id === id)) {
        const found = MOCK_TRACKS.find((t) => t.id === id);
        if (found) combinedTracks.push(found);
      }
    });

    const items = combinedTracks.slice(0, 9);
    // Split into chunks of 3 for the 3-row vertical layout in each horizontal column
    const chunks: MemeTrack[][] = [];
    for (let i = 0; i < items.length; i += 3) {
      chunks.push(items.slice(i, i + 3));
    }
    return chunks;
  }, [recentlyPlayed]);

  // Trending Collections for the "Trending Now" section (Image 2 style)
  const trendingCollections = useMemo(() => {
    return MOCK_COLLECTIONS.slice(0, 6);
  }, []);

  const handleHeroPlay = () => {
    playTrack(heroTrack, MOCK_TRACKS);
  };

  const handleChaosShuffle = () => {
    const randomTrack = MOCK_TRACKS[Math.floor(Math.random() * MOCK_TRACKS.length)];
    playTrack(randomTrack, MOCK_TRACKS);
  };

  return (
    <div className="min-h-full pb-8">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO CINEMATIC BANNER (Image 1 Structure)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full h-[44vh] min-h-[340px] max-h-[420px] md:h-[48vh] md:max-h-[460px] lg:h-[50vh] lg:max-h-[480px] lg:rounded-3xl lg:mt-3 overflow-hidden select-none bg-surface shadow-2xl">
        {/* Hero Background Image */}
        <div className="absolute inset-0">
          <img
            src={
              heroTrack.imageUrl ||
              'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&auto=format&fit=crop&q=80'
            }
            alt={heroTrack.title}
            className="w-full h-full object-cover object-center filter brightness-[0.82] contrast-[1.08] scale-105"
          />
          {/* Top subtle vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-transparent h-28 pointer-events-none" />
          {/* Bottom gradient fade seamlessly melting into page background (#0B0E14) */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
        </div>

        {/* Top Floating App Bar (Visible on mobile/tablet; on desktop sidebar handles nav) */}
        <header className="relative z-20 flex items-center justify-between px-5 pt-3">
          {/* Left: MemeBox Logo badge */}
          <div className="flex items-center gap-2 lg:invisible">
            <div className="w-9 h-9 rounded-2xl bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg active:scale-95 transition-transform">
              <span className="text-white text-base font-black tracking-tighter">
                ▶
              </span>
            </div>
          </div>

          {/* Right: User Avatar / Action Shortcuts */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleChaosShuffle}
              className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              title="Instant Chaos Shuffle"
            >
              <Dices className="w-4 h-4" />
            </button>
            <div
              onClick={() => navigate('/library')}
              className="w-8 h-8 rounded-full overflow-hidden border border-white/30 shadow-md cursor-pointer active:scale-95 transition-transform"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Hero Bottom Overlay: "Continue" + Title + Play Pill */}
        <div className="absolute bottom-4 lg:bottom-7 left-0 right-0 px-5 lg:px-8 z-20">
          <p className="text-xs font-semibold text-slate-300 drop-shadow-sm tracking-wide">
            Continue
          </p>

          <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white mt-0.5 leading-snug drop-shadow-md line-clamp-2">
            {heroTrack.title}{' '}
            <span className="text-slate-300 font-medium text-xs sm:text-base">
              - {heroTrack.origin}
            </span>
          </h2>

          <div className="mt-3 lg:mt-4">
            <button
              onClick={handleHeroPlay}
              className="inline-flex items-center gap-2 bg-[#E2E8F0] hover:bg-white text-black font-extrabold text-xs lg:text-sm px-5 py-2 lg:px-7 lg:py-2.5 rounded-full shadow-2xl transition-all duration-150 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 lg:w-4 lg:h-4 fill-black" />
              <span>Play</span>
            </button>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. RECENTLY SECTION (Image 2 Structure)
             - Neon pink vertical label aligned at the top-left
             - Multi-column horizontal carousel (3 stacked tracks per column)
         ───────────────────────────────────────────────────────────── */}
      <section className="mt-3 select-none">
        <div className="flex items-start">
          {/* Vertical Neon Coral/Pink Sideways Label aligned with top of first track */}
          <div className="flex-shrink-0 pl-3.5 pr-1 pt-2.5 select-none">
            <span className="text-[#FF2E63] font-semibold text-[14px] sm:text-[15px] tracking-normal [writing-mode:vertical-rl] rotate-180 inline-block leading-none drop-shadow-[0_0_10px_rgba(255,46,99,0.35)]">
              Recently
            </span>
          </div>

          {/* Horizontally scrolling carousel of 3-track columns */}
          <div className="flex-1 overflow-x-auto no-scrollbar flex gap-4 px-2 py-1">
            {recentColumns.map((colGroup, colIdx) => (
              <div
                key={`recent-col-${colIdx}`}
                className="w-[260px] flex-shrink-0 flex flex-col gap-2"
              >
                {colGroup.map((track) => (
                  <div
                    key={track.id}
                    onClick={() => playTrack(track, MOCK_TRACKS)}
                    className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/5 active:bg-white/10 transition-colors cursor-pointer group"
                  >
                    {/* Thumbnail */}
                    <div className="w-12 h-12 rounded-xl flex-shrink-0 overflow-hidden bg-surface border border-white/10 relative shadow-sm">
                      {track.imageUrl ? (
                        <img
                          src={track.imageUrl}
                          alt={track.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      ) : (
                        <MemeArtwork
                          emoji={track.emoji}
                          accentColor={track.accentColor}
                          size="md"
                          className="w-full h-full !rounded-none"
                        />
                      )}
                    </div>

                    {/* Track info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-white truncate group-hover:text-slate-100">
                        {track.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">
                        {track.origin || track.category}
                      </p>
                    </div>

                    {/* 3-dots action menu */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openAddToPlaylist(track);
                      }}
                      className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors flex-shrink-0"
                      title="More Options"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. TRENDING NOW SECTION (Image 2 Structure)
             - Neon pink/coral heading
             - Horizontal poster cards
         ───────────────────────────────────────────────────────────── */}
      <section className="mt-6 select-none">
        <div className="px-5 mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#FF2E63] tracking-wide flex items-center gap-1.5">
            <span>Trending Now</span>
          </h3>
          <button
            onClick={() => navigate('/explore')}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-0.5"
          >
            <span>See all</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto px-5 no-scrollbar py-1">
          {trendingCollections.map((col) => (
            <CollectionCard
              key={col.id}
              collection={col}
              onClick={() => navigate(`/playlist/${col.id}`)}
            />
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. VIBE CHECK CATEGORIES (Quick Chips)
         ───────────────────────────────────────────────────────────── */}
      <section className="mt-6 select-none">
        <div className="px-5 mb-2.5">
          <h3 className="text-sm font-bold text-white tracking-wide">
            Vibe Check
          </h3>
          <p className="text-[11px] text-slate-400">Browse by internet genre</p>
        </div>

        <div className="flex gap-2 overflow-x-auto px-5 no-scrollbar py-0.5">
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/explore?cat=${encodeURIComponent(cat.name)}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-card hover:bg-card-hover border border-border rounded-full text-xs font-semibold text-slate-200 flex-shrink-0 transition-colors active:scale-95"
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. MORE CURATED MIXES
         ───────────────────────────────────────────────────────────── */}
      <section className="mt-6 select-none">
        <div className="px-5 mb-2.5 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">
              Curated Meme Boxes 📦
            </h3>
            <p className="text-[11px] text-slate-400">
              Handcrafted for maximum dopamine
            </p>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto px-5 no-scrollbar py-1">
          {MOCK_COLLECTIONS.slice(3).map((col) => (
            <CollectionCard
              key={col.id}
              collection={col}
              onClick={() => navigate(`/playlist/${col.id}`)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
