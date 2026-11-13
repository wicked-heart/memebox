import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dices, Search, Flame } from 'lucide-react';
import { MOCK_COLLECTIONS, MOCK_TRACKS, MOCK_CATEGORIES } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { SectionHeader } from '../components/common/SectionHeader';
import { CollectionCard } from '../components/common/CollectionCard';
import { TrackRow } from '../components/common/TrackRow';
import { MemeArtwork } from '../components/common/MemeArtwork';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { playTrack, recentlyPlayed } = usePlayerStore();

  const greetings = useMemo(
    () => [
      'Ready for some brainrot? 🧠',
      "What's cooking in Ohio? 🍳",
      'Your daily dose of chaos ⚡',
      'Dopamine levels critically low 📉',
      'Sounds that live rent free 🏠',
    ],
    []
  );

  const currentGreeting = useMemo(
    () => greetings[Math.floor(Math.random() * greetings.length)],
    [greetings]
  );

  const trendingTracks = useMemo(
    () => MOCK_TRACKS.filter((t) => t.isTrending).slice(0, 6),
    []
  );

  const handleChaosShuffle = () => {
    const randomTrack = MOCK_TRACKS[Math.floor(Math.random() * MOCK_TRACKS.length)];
    playTrack(randomTrack, MOCK_TRACKS);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* App Bar & Branding */}
      <header className="flex items-center justify-between px-5 pt-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-neon-purple to-neon-orange flex items-center justify-center text-lg shadow-lg shadow-neon-purple/20">
            📦
          </div>
          <h1 className="text-lg font-black tracking-tight text-white flex items-center">
            MEME<span className="text-neon-purple">BOX</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleChaosShuffle}
            className="w-9 h-9 rounded-full bg-card hover:bg-card-hover border border-border flex items-center justify-center text-neon-orange hover:text-white transition-colors"
            title="Instant Chaos Shuffle"
          >
            <Dices className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/search')}
            className="w-9 h-9 rounded-full bg-card hover:bg-card-hover border border-border flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Greeting Banner */}
      <div className="px-5">
        <h2 className="text-xl font-extrabold text-white tracking-tight leading-tight">
          {currentGreeting}
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Stream the loudest corners of internet culture
        </p>
      </div>

      {/* Featured Collections Carousel */}
      <div className="flex gap-3.5 overflow-x-auto px-5 no-scrollbar py-1">
        {MOCK_COLLECTIONS.slice(0, 4).map((col) => {
          const colTracks = col.trackIds
            .map((id) => MOCK_TRACKS.find((t) => t.id === id))
            .filter((t): t is typeof MOCK_TRACKS[0] => t !== undefined);

          return (
            <div
              key={col.id}
              onClick={() => navigate(`/playlist/${col.id}`)}
              className="relative flex-shrink-0 w-64 h-36 rounded-3xl p-4 flex flex-col justify-between overflow-hidden cursor-pointer shadow-xl border border-white/10 select-none group"
              style={{
                background: `linear-gradient(135deg, ${col.startColor}, ${col.endColor})`,
              }}
            >
              <span className="absolute -right-2 -bottom-2 text-7xl opacity-80 pointer-events-none group-hover:scale-105 transition-transform duration-300">
                {col.emoji}
              </span>

              <div className="z-10">
                <span className="bg-black/35 text-[9px] font-black text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Featured Mix
                </span>
                <h3 className="text-base font-black text-white mt-1 leading-tight drop-shadow-sm">
                  {col.name}
                </h3>
              </div>

              <div className="z-10">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (colTracks.length > 0) playTrack(colTracks[0], colTracks);
                  }}
                  className="bg-white hover:bg-slate-100 text-black text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 transition-transform active:scale-95"
                >
                  <span>▶</span>
                  <span>Play Mix</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Vibe Check Quick Chips */}
      <div>
        <SectionHeader
          title="Vibe Check"
          subtitle="Browse by audio mood"
          actionText="See All"
          onAction={() => navigate('/explore')}
        />
        <div className="flex gap-2 overflow-x-auto px-5 no-scrollbar py-0.5">
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/explore?cat=${encodeURIComponent(cat.name)}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-card hover:bg-card-hover border border-border rounded-full text-xs font-semibold text-slate-200 flex-shrink-0 transition-colors"
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Sounds List */}
      <div>
        <SectionHeader
          title="Trending Sounds 🔥"
          subtitle="Top played memes this week"
          actionText="More"
          onAction={() => navigate('/explore')}
        />
        <div className="space-y-0.5">
          {trendingTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              rank={idx + 1}
              showRank
              onSelect={() => playTrack(track, trendingTracks)}
            />
          ))}
        </div>
      </div>

      {/* Recently Played */}
      {recentlyPlayed.length > 0 && (
        <div>
          <SectionHeader
            title="Recently Played 🕒"
            subtitle="Jump back into recent sounds"
          />
          <div className="flex gap-3 overflow-x-auto px-5 no-scrollbar py-1">
            {recentlyPlayed.map((track) => (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className="flex-shrink-0 w-24 bg-card border border-border rounded-2xl p-2.5 text-center cursor-pointer hover:border-neon-purple/40 transition-colors select-none"
              >
                <MemeArtwork
                  emoji={track.emoji}
                  accentColor={track.accentColor}
                  size="md"
                  className="mx-auto"
                />
                <h5 className="text-[11px] font-bold text-white truncate mt-2">
                  {track.title}
                </h5>
                <p className="text-[9px] text-slate-400 truncate">{track.category}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Curated Collections */}
      <div>
        <SectionHeader
          title="Curated Collections 📦"
          subtitle="Handcrafted by the Meme Council"
        />
        <div className="flex gap-3 overflow-x-auto px-5 no-scrollbar py-1">
          {MOCK_COLLECTIONS.slice(2).map((col) => (
            <CollectionCard
              key={col.id}
              collection={col}
              onClick={() => navigate(`/playlist/${col.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
