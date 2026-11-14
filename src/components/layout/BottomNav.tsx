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
          /* Mochy Chunky Solid Home Icon */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12.65 2.4a1 1 0 0 0-1.3 0L3.15 9.85A1.8 1.8 0 0 0 2.5 11.25v8.25A2.5 2.5 0 0 0 5 22h3.25a1.25 1.25 0 0 0 1.25-1.25v-4.5a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v4.5A1.25 1.25 0 0 0 15.75 22H19a2.5 2.5 0 0 0 2.5-2.5v-8.25a1.8 1.8 0 0 0-.65-1.4L12.65 2.4z" />
          </svg>
        ) : (
          /* Mochy Chunky Outline Home Icon */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 10 9-7 9 7v9.5a2.5 2.5 0 0 1-2.5 2.5h-3.5a1 1 0 0 1-1-1v-4.5a1.5 1.5 0 0 0-1.5-1.5h-1a1.5 1.5 0 0 0-1.5 1.5v4.5a1 1 0 0 1-1 1H5.5A2.5 2.5 0 0 1 3 19.5V10z" />
          </svg>
        ),
    },
    {
      to: '/search',
      label: 'Search',
      renderIcon: (isActive: boolean) => (
        /* Mochy Bold Circular Lens Search Icon */
        <svg
          className="w-[26px] h-[26px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.7' : '2.3'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" strokeWidth={isActive ? '3' : '2.6'} />
        </svg>
      ),
    },
    {
      to: '/library',
      label: 'Library',
      renderIcon: (isActive: boolean) => (
        /* Mochy Album Booklet with Spine & Music Note */
        <svg
          className="w-[26px] h-[26px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.4' : '2.1'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.5" y="3" width="17" height="18" rx="4.5" />
          <path d="M7.5 3v18" strokeWidth={isActive ? '2.4' : '2.1'} />
          <circle
            cx="13.2"
            cy="14.2"
            r="2"
            fill={isActive ? 'currentColor' : 'none'}
          />
          <path d="M15.2 14.2V8.5a.5.5 0 0 1 .5-.5h2" />
        </svg>
      ),
    },
    {
      to: '/explore',
      label: 'Explore',
      renderIcon: (isActive: boolean) => (
        /* Mochy Play Badge with Curved Arrow Loop */
        <svg
          className="w-[26px] h-[26px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.4' : '2.1'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 3.8a2.2 2.2 0 0 0-3.3 1.9v12.6a2.2 2.2 0 0 0 3.3 1.9l11-6.3a2.2 2.2 0 0 0 0-3.8L7 3.8z" />
          <path
            d="m10.8 13.5 2-2.3m0 0-2-2.3m2 2.3h-4a1.8 1.8 0 0 0-1.8 1.8v.7"
            strokeWidth={isActive ? '2.4' : '2'}
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full px-4 pb-3 pt-1 select-none pointer-events-auto">
      {/* Floating Translucent Pill Dock matching Mochy Image 1 */}
      <nav className="relative h-[62px] bg-[#131620]/85 backdrop-blur-2xl border border-white/10 rounded-full flex items-center justify-between px-2.5 shadow-[0_12px_42px_rgba(0,0,0,0.65)]">
        {tabs.map(({ to, label, renderIcon }) => {
          const isActive = activeTab === to;

          return (
            <NavLink
              key={to}
              to={to}
              className="relative flex-1 flex items-center justify-center h-full cursor-pointer select-none group"
              title={label}
            >
              {/* Active Capsule Container - Large & Generous to fill empty space */}
              <div className="relative w-[72px] h-[46px] flex items-center justify-center">
                {/* Mochy-Style Animated Sliding Pill Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="bottomNavSliderPill"
                    className="absolute inset-0 bg-[#292D38]/90 border border-white/15 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                    transition={{
                      type: 'spring',
                      stiffness: 450,
                      damping: 35,
                      mass: 0.8,
                    }}
                  />
                )}

                {/* Tab Icon with High Contrast & Sharp Definition */}
                <div
                  className={`relative z-10 flex items-center justify-center transition-all duration-200 ${
                    isActive
                      ? 'text-white scale-100 filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]'
                      : 'text-white/60 group-hover:text-white/90 group-active:scale-95'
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
