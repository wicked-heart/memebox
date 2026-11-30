import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Shuffle, Heart } from 'lucide-react';
import { MOCK_COLLECTIONS, MOCK_TRACKS } from '../data/mockMemes';
import { usePlayerStore } from '../stores/usePlayerStore';
import { TrackRow } from '../components/common/TrackRow';

export const PlaylistScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { playTrack, toggleShuffle, likedTrackIds, userPlaylists, liveTracks } = usePlayerStore();

  const allTracks = useMemo(() => {
    const seen = new Set(MOCK_TRACKS.map((t) => t.audioUrl || t.id));
    const extras = liveTracks.filter((t) => !seen.has(t.audioUrl || t.id));
    return [...MOCK_TRACKS, ...extras];
  }, [liveTracks]);

  const collection = useMemo(() => {
    if (id === 'liked') {
      return {
        id: 'liked',
        name: 'Liked',
        description: 'All your favorite saved meme sounds from MyInstants.',
        curator: 'You',
        emoji: '🌸',
        startColor: '#F8A896',
        endColor: '#D83A52',
        likesCount: `${likedTrackIds.length}`,
        imageUrl: '',
        trackIds: likedTrackIds,
      };
    }

    const userPl = userPlaylists.find((p) => p.id === id);
    if (userPl) {
      return {
        id: userPl.id,
        name: userPl.name,
        description: userPl.description,
        curator: 'You',
        emoji: userPl.emoji || '🎵',
        startColor: '#FF2E63',
        endColor: '#7C3AED',
        likesCount: `${userPl.trackIds.length}`,
        imageUrl: '',
        trackIds: userPl.trackIds,
      };
    }

    if (id === 'col_india_trending' && liveTracks.length > 0) {
      const base = MOCK_COLLECTIONS.find((c) => c.id === 'col_india_trending') || MOCK_COLLECTIONS[0];
      return {
        ...base,
        trackIds: allTracks.map((t) => t.id),
      };
    }

    return MOCK_COLLECTIONS.find((c) => c.id === id) || MOCK_COLLECTIONS[0];
  }, [id, likedTrackIds, userPlaylists, liveTracks, allTracks]);

  const tracks = useMemo(
    () =>
      collection.trackIds
        .map((tId) => allTracks.find((t) => t.id === tId))
        .filter((t): t is typeof MOCK_TRACKS[0] => t !== undefined),
    [collection, allTracks]
  );

  const handlePlayAll = () => {
    if (tracks.length > 0) {
      playTrack(tracks[0], tracks);
    }
  };

  const handleShufflePlay = () => {
    if (tracks.length > 0) {
      const randomIndex = Math.floor(Math.random() * tracks.length);
      playTrack(tracks[randomIndex], tracks);
      toggleShuffle();
    }
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Top Bar */}
      <div className="flex items-center px-5 pt-11 sm:pt-12">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-card hover:bg-card-hover border border-border flex items-center justify-center text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold text-slate-300 ml-3">Playlist</span>
      </div>

      {/* Playlist Hero */}
      <div className="px-5 text-center flex flex-col items-center">
        <div
          className="w-44 h-44 rounded-3xl flex items-center justify-center text-6xl shadow-2xl border border-white/20 select-none"
          style={{
            background: `linear-gradient(135deg, ${collection.startColor}, ${collection.endColor})`,
          }}
        >
          {collection.emoji}
        </div>

        <h1 className="text-xl font-black text-white mt-4">{collection.name}</h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">{collection.description}</p>

        <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-2 font-medium">
          <span className="text-neon-purple font-semibold">By {collection.curator}</span>
          <span>•</span>
          <span>{tracks.length} sounds</span>
          <span>•</span>
          <span className="flex items-center gap-1 text-neon-orange font-bold">
            <Heart className="w-3 h-3 fill-neon-orange" />
            {collection.likesCount}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full mt-4 max-w-xs">
          <button
            onClick={handlePlayAll}
            className="flex-1 bg-neon-purple hover:bg-neon-purple/90 text-white py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-neon-purple/30 active:scale-95 transition-transform"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Play All</span>
          </button>

          <button
            onClick={handleShufflePlay}
            className="flex-1 bg-card hover:bg-card-hover border border-border text-slate-200 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Shuffle className="w-4 h-4 text-neon-orange" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Track List */}
      <div className="pt-2">
        <div className="space-y-0.5">
          {tracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              rank={idx + 1}
              showRank
              onSelect={() => playTrack(track, tracks)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

