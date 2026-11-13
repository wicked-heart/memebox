import React, { useState } from 'react';

interface MemeArtworkProps {
  emoji: string;
  accentColor: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showGlow?: boolean;
}

export const MemeArtwork: React.FC<MemeArtworkProps> = ({
  emoji,
  accentColor,
  imageUrl,
  size = 'md',
  className = '',
  showGlow = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-10 h-10 text-xl rounded-xl',
    md: 'w-12 h-12 text-2xl rounded-2xl',
    lg: 'w-20 h-20 text-4xl rounded-3xl',
    xl: 'w-64 h-64 text-7xl rounded-4xl',
  };

  const hasImage = Boolean(imageUrl && !imgError);

  return (
    <div
      className={`relative flex items-center justify-center flex-shrink-0 border border-white/10 select-none overflow-hidden ${sizeClasses[size]} ${className}`}
      style={{
        background: `linear-gradient(135deg, ${accentColor}, #1B2234)`,
        boxShadow: showGlow ? `0 12px 32px -8px ${accentColor}80` : undefined,
      }}
    >
      {hasImage ? (
        <img
          src={imageUrl}
          alt={emoji}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="transform transition-transform active:scale-95">{emoji}</span>
      )}
    </div>
  );
};

