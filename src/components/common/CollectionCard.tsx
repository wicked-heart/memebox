import React, { useState } from 'react';
import { MemeCollection } from '../../types';

interface CollectionCardProps {
  collection: MemeCollection;
  onClick: () => void;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  onClick,
}) => {
  const [imgErr, setImgErr] = useState(false);
  const hasImg = Boolean(collection.imageUrl && !imgErr);

  return (
    <div
      onClick={onClick}
      className="group flex-shrink-0 w-[136px] sm:w-[142px] cursor-pointer select-none"
    >
      {/* 1. Clean borderless rounded-square picture (NO border, NO container box) */}
      <div className="relative w-[136px] h-[136px] sm:w-[142px] sm:h-[142px] rounded-2xl sm:rounded-[22px] overflow-hidden shadow-md bg-surface">
        {hasImg ? (
          <img
            src={collection.imageUrl}
            alt={collection.name}
            onError={() => setImgErr(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-5xl"
            style={{
              background: `linear-gradient(135deg, ${collection.startColor}, ${collection.endColor})`,
            }}
          >
            {collection.emoji}
          </div>
        )}
      </div>

      {/* 2. Text strictly below the picture */}
      <div className="mt-2 px-0.5">
        <h4 className="text-[13px] sm:text-[13.5px] font-bold text-white truncate leading-tight group-hover:text-slate-200">
          {collection.name}
        </h4>
        <p className="text-[11px] text-neutral-400 truncate mt-0.5 font-medium leading-none">
          {collection.curator || `${collection.trackIds?.length || 0} sounds`}
        </p>
      </div>
    </div>
  );
};
