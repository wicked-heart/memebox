import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export const BottomNav: React.FC = () => {
  const location = useLocation();

  // Determine active tab based on route pathname
  const getActiveTab = () => {
    const p = location.pathname;
    if (p === '/') return '/';
    if (p.startsWith('/search')) return '/search';
    if (p.startsWith('/library') || p.startsWith('/playlist')) return '/library';
    if (p.startsWith('/explore')) return '/explore';
    return '/';
  };

  const activeTab = getActiveTab();

  const tabs = [
    {
      to: '/',
      label: 'Home',
      renderIcon: (isActive: boolean) =>
        isActive ? (
          <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
            <path d="M12 3L2 11h3v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9h3L12 3z" />
          </svg>
        ) : (
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        ),
    },
    {
      to: '/search',
      label: 'Search',
      renderIcon: (isActive: boolean) => (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.5' : '2'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      ),
    },
    {
      to: '/library',
      label: 'Library',
      renderIcon: (isActive: boolean) => (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.3' : '1.8'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <path d="M7 3v18" />
          <circle
            cx="13.5"
            cy="13.5"
            r="1.8"
            fill={isActive ? 'currentColor' : 'none'}
          />
          <path d="M15.3 13.5V8.5h2" />
        </svg>
      ),
    },
    {
      to: '/explore',
      label: 'Explore',
      renderIcon: (isActive: boolean) => (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.2' : '1.8'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 4a2 2 0 0 1 2.8-1.8l10 5.8a2 2 0 0 1 0 3.5l-10 5.8A2 2 0 0 1 6 15.5V4z" />
          <path d="m11 12 2-2m0 0-2-2m2 2H9" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full px-4 pb-3 pt-1 select-none pointer-events-auto">
      {/* Apple-Style Liquid Glass Floating Pill Dock */}
      <nav className="relative h-14 bg-[#141824]/40 backdrop-blur-3xl backdrop-saturate-[190%] border border-white/20 rounded-full flex items-center justify-between px-2 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.25)]">
        {tabs.map(({ to, label, renderIcon }) => {
          const isActive = activeTab === to;

          return (
            <NavLink
              key={to}
              to={to}
              className="relative flex-1 flex items-center justify-center h-full cursor-pointer select-none group"
              title={label}
            >
              <div className="relative w-14 h-9 flex items-center justify-center">
                {/* Apple-Style Sliding Glass Lens Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="bottomNavSliderPill"
                    className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-full border border-white/25 shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.45)]"
                    transition={{
                      type: 'spring',
                      stiffness: 450,
                      damping: 35,
                      mass: 0.8,
                    }}
                  />
                )}

                {/* Tab Icon */}
                <div
                  className={`relative z-10 flex items-center justify-center transition-all duration-200 ${
                    isActive
                      ? 'text-white scale-105 filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
                      : 'text-white/70 group-hover:text-white group-active:scale-95'
                  }`}
                >
                  {renderIcon(isActive)}
                </div>
              </div>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
