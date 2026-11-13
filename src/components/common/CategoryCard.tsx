import React from 'react';
import { MemeCategory } from '../../types';

interface CategoryCardProps {
  category: MemeCategory;
  onClick: () => void;
  isActive?: boolean;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onClick,
  isActive = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative h-24 rounded-2xl p-3.5 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-200 border select-none ${
        isActive
          ? 'border-white scale-[1.02] shadow-lg'
          : 'border-white/10 hover:border-white/20 active:scale-98'
      }`}
      style={{
        background: `linear-gradient(135deg, ${category.startColor}DD, ${category.endColor}88)`,
      }}
    >
      <span className="absolute -right-1 -top-1 text-3xl opacity-80 pointer-events-none transform rotate-6">
        {category.emoji}
      </span>

      <div className="z-10">
        <h3 className="text-sm font-black text-white leading-tight drop-shadow-sm">
          {category.name}
        </h3>
        <p className="text-[11px] text-white/80 font-medium mt-0.5 line-clamp-1">
          {category.subtitle}
        </p>
      </div>

      <span className="text-[10px] font-bold text-white/90 bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full w-fit">
        {category.soundCount} clips
      </span>
    </div>
  );
};

