import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionText,
  onAction,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between px-5 pt-4 pb-2 ${className}`}>
      <div>
        <h2 className="text-base font-extrabold tracking-tight text-slate-100 flex items-center gap-1.5">
          {title}
        </h2>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="text-xs font-semibold text-neon-purple hover:text-neon-purple-glow transition-colors px-1 py-0.5"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

