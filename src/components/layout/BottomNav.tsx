import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Search, Bookmark } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/explore', label: 'Explore', icon: Compass },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/library', label: 'Library', icon: Bookmark },
  ];

  return (
    <nav className="h-16 bg-background border-t border-border/80 flex items-center justify-around px-2 pb-safe select-none z-40">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-16 py-1 transition-all duration-200 ${
              isActive
                ? 'text-neon-purple font-bold'
                : 'text-slate-500 hover:text-slate-300 font-medium'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div
                className={`relative p-1 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-neon-purple/15 text-neon-purple scale-105' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};
