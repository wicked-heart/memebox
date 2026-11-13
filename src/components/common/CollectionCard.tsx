import React from 'react';
import { Play, Heart } from 'lucide-react';
import { MemeCollection } from '../../types';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MOCK_TRACKS } from '../../data/mockMemes';

interface CollectionCardProps {
  collection: MemeCollection;
  onClick: () => void;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  onClick,
}) => {
  const { playTrack } = usePlayerStore();

  const handleQuickPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const tracks = collection.trackIds
      .map((id) => MOCK_TRACKS.find((t) => t.id === id))
      .filter((t): t is typeof MOCK_TRACKS[0] => t !== undefined);

    if (tracks.length > 0) {
      playTrack(tracks[0], tracks);
    }
  };

  const [imgErr, setImgErr] = React.useState(false);
  const hasImg = Boolean(collection.imageUrl && !imgErr);

  return (
    <div
      onClick={onClick}
      className="group flex-shrink-0 w-36 bg-card border border-border rounded-2xl p-2 cursor-pointer hover:border-[#FF2E63]/50 transition-all duration-200 active:scale-98 select-none"
    >
      <div
        className="relative w-full h-36 rounded-xl flex items-center justify-center text-4xl overflow-hidden shadow-inner border border-white/10"
        style={{
          background: `linear-gradient(135deg, ${collection.startColor}, ${collection.endColor})`,
        }}
      >
        {hasImg ? (
          <img
            src={collection.imageUrl}
            alt={collection.name}
            onError={() => setImgErr(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="transform group-hover:scale-110 transition-transform duration-200">
            {collection.emoji}
          </span>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

        <button
          onClick={handleQuickPlay}
          className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-black/70 hover:bg-[#FF2E63] text-white flex items-center justify-center shadow-lg transition-transform active:scale-90 z-10"
          title="Play Mix"
        >
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </button>
      </div>

      <div className="mt-2.5 px-0.5">
        <h4 className="text-xs font-black text-slate-100 truncate group-hover:text-[#FF2E63] transition-colors">
          {collection.name}
        </h4>
        <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
          <span className="truncate">{collection.curator}</span>
          <span className="flex items-center gap-0.5 text-neon-orange flex-shrink-0">
            <Heart className="w-2.5 h-2.5 fill-neon-orange" />
            {collection.likesCount}
          </span>
        </div>
      </div>
    </div>
  );
};

