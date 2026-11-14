import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Compass, Search, Library, Settings, Dices, Plus, Heart, Sparkles } from 'lucide-react';
import { usePlayerStore } from '../../stores/usePlayerStore';
import { MOCK_TRACKS } from '../../data/mockMemes';

export const DesktopSidebar: React.FC = () => {
  const navigate = useNavigate();
  const { playTrack, userPlaylists } = usePlayerStore();

  const handleChaosShuffle = () => {
    const random = MOCK_TRACKS[Math.floor(Math.random() * MOCK_TRACKS.length)];
    playTrack(random, MOCK_TRACKS);
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/library', label: 'Your Library', icon: Library },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex w-64 flex-col bg-black border-r border-[#1C1C1C] h-screen sticky top-0 p-5 flex-shrink-0 select-none z-30 justify-between">
      <div className="space-y-6">
        {/* App Logo */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FF2E63] to-purple-600 flex items-center justify-center text-white text-lg font-black shadow-lg shadow-[#FF2E63]/25 group-hover:scale-105 transition-transform">
            ▶
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-1">
              MEME<span className="text-[#FF2E63]">BOX</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">Internet Soundboard</p>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-150 ${
                  isActive
                    ? 'bg-white/10 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 ${
                      isActive ? 'text-[#FF2E63]' : 'text-slate-400'
                    }`}
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Chaos Shuffle Action */}
        <div className="pt-2">
          <button
            onClick={handleChaosShuffle}
            className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#FF2E63]/20 to-purple-500/20 hover:from-[#FF2E63]/30 hover:to-purple-500/30 border border-[#FF2E63]/30 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md transition-all active:scale-98"
          >
            <Dices className="w-4 h-4 text-[#FF2E63]" />
            <span>Chaos Shuffle 🎲</span>
          </button>
        </div>

        {/* Playlists Quick List */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1 mb-2">
            <span className="uppercase tracking-wider text-[10px]">Playlists</span>
            <button
              onClick={() => navigate('/library')}
              className="hover:text-white transition-colors"
              title="Add Playlist"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1 overflow-y-auto max-h-48 no-scrollbar pr-1">
            <div
              onClick={() => navigate('/library')}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
            >
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white">
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="truncate font-medium">Favorite Memes</span>
            </div>

            {userPlaylists.map((pl) => (
              <div
                key={pl.id}
                onClick={() => navigate(`/playlist/${pl.id}`)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
              >
                <span className="text-base">{pl.emoji}</span>
                <span className="truncate font-medium">{pl.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Profile Card */}
      <div
        onClick={() => navigate('/library')}
        className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-colors"
      >
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
          alt="Avatar"
          className="w-9 h-9 rounded-full object-cover border border-white/20"
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-white truncate">Meme Lord</p>
          <p className="text-[10px] text-slate-400 truncate">Premium Audio</p>
        </div>
      </div>
    </aside>
  );
};

