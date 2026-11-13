import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { MOCK_CATEGORIES, MOCK_TRACKS } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { SectionHeader } from '../components/common/SectionHeader';
import { CategoryCard } from '../components/common/CategoryCard';
import { TrackRow } from '../components/common/TrackRow';

export const ExploreScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { playTrack } = usePlayerStore();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const filteredTracks = useMemo(() => {
    if (!selectedCategory) return MOCK_TRACKS;
    return MOCK_TRACKS.filter((t) =>
      t.category.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  }, [selectedCategory]);

  return (
    <div className="space-y-4 pb-6">
      <div className="px-5 pt-3">
        <h1 className="text-2xl font-black text-white tracking-tight">Explore</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Discover memes, soundboards & viral frequencies
        </p>

        {/* Search Bar Prompt */}
        <div
          onClick={() => navigate('/search')}
          className="mt-3.5 flex items-center gap-2.5 bg-card hover:bg-card-hover border border-border rounded-2xl px-4 py-3 cursor-pointer text-slate-400 transition-colors"
        >
          <Search className="w-4 h-4 text-neon-purple" />
          <span className="text-xs">Search memes, dialogues, vine booms...</span>
        </div>
      </div>

      {/* Category Grid */}
      <div>
        <SectionHeader
          title="Categories"
          subtitle="Browse the internet audio spectrum"
          actionText={selectedCategory ? 'Show All' : undefined}
          onAction={() => setSelectedCategory(null)}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-5 lg:px-2">
          {MOCK_CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isActive={selectedCategory === cat.name}
              onClick={() =>
                setSelectedCategory((prev) => (prev === cat.name ? null : cat.name))
              }
            />
          ))}
        </div>
      </div>

      {/* Audio Clips */}
      <div>
        <SectionHeader
          title={
            selectedCategory
              ? `Sounds in ${selectedCategory} (${filteredTracks.length})`
              : `Popular Audio Clips (${filteredTracks.length})`
          }
          subtitle="Tap to stream instant brain dopamine"
        />
        <div className="space-y-0.5">
          {filteredTracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              onSelect={() => playTrack(track, filteredTracks)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

