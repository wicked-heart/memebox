import React from 'react';
import { NavLink } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  return (
    <div className="w-full px-4 pb-3 pt-1 select-none pointer-events-auto">
      {/* Floating Translucent Pill Dock */}
      <nav className="relative h-14 bg-[#12151D]/75 backdrop-blur-2xl border border-white/10 rounded-full flex items-center justify-between px-2 shadow-[0_12px_36px_rgba(0,0,0,0.6)]">
        {/* Tab 1: Home */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex-1 flex items-center justify-center h-full transition-all duration-200 ${
              isActive ? 'text-white' : 'text-white/60 hover:text-white/90'
            }`
          }
        >
          {({ isActive }) => (
            <div
              className={`w-14 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? 'bg-white/15 text-white shadow-inner scale-100'
                  : 'hover:bg-white/5 active:scale-95'
              }`}
            >
              {isActive ? (
                <svg
                  className="w-5 h-5 fill-white"
                  viewBox="0 0 24 24"
                >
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
              )}
            </div>
          )}
        </NavLink>

        {/* Tab 2: Search */}
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `flex-1 flex items-center justify-center h-full transition-all duration-200 ${
              isActive ? 'text-white' : 'text-white/60 hover:text-white/90'
            }`
          }
        >
          {({ isActive }) => (
            <div
              className={`w-14 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? 'bg-white/15 text-white shadow-inner scale-100'
                  : 'hover:bg-white/5 active:scale-95'
              }`}
            >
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
            </div>
          )}
        </NavLink>

        {/* Tab 3: Library / Songs */}
        <NavLink
          to="/library"
          className={({ isActive }) =>
            `flex-1 flex items-center justify-center h-full transition-all duration-200 ${
              isActive ? 'text-white' : 'text-white/60 hover:text-white/90'
            }`
          }
        >
          {({ isActive }) => (
            <div
              className={`w-14 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? 'bg-white/15 text-white shadow-inner scale-100'
                  : 'hover:bg-white/5 active:scale-95'
              }`}
            >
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
            </div>
          )}
        </NavLink>

        {/* Tab 4: Explore / Discover Badge */}
        <NavLink
          to="/explore"
          className={({ isActive }) =>
            `flex-1 flex items-center justify-center h-full transition-all duration-200 ${
              isActive ? 'text-white' : 'text-white/60 hover:text-white/90'
            }`
          }
        >
          {({ isActive }) => (
            <div
              className={`w-14 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? 'bg-white/15 text-white shadow-inner scale-100'
                  : 'hover:bg-white/5 active:scale-95'
              }`}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={isActive ? '2.2' : '1.8'}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Rounded triangular play badge with curved replay/arrow */}
                <path d="M6 4a2 2 0 0 1 2.8-1.8l10 5.8a2 2 0 0 1 0 3.5l-10 5.8A2 2 0 0 1 6 15.5V4z" />
                <path d="m11 12 2-2m0 0-2-2m2 2H9" />
              </svg>
            </div>
          )}
        </NavLink>
      </nav>
    </div>
  );
};
