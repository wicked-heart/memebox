import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Library, Search, Compass, Download } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/library', label: 'Library', icon: Library },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/explore', label: 'Explore', icon: Compass },
  ];

  return (
    <nav className="h-16 bg-background/95 backdrop-blur-xl border-t border-border/80 flex items-center justify-around px-4 pb-safe select-none z-40">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `transition-all duration-200 flex items-center justify-center ${
              isActive
                ? 'bg-[#38111E] text-[#FF2E63] font-bold px-4 py-1.5 rounded-full shadow-sm'
                : 'text-slate-400 hover:text-slate-200 p-2'
            }`
          }
        >
          {({ isActive }) => (
            <div className="flex items-center gap-1.5">
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              {isActive && (
                <span className="text-xs tracking-tight font-bold">{label}</span>
              )}
            </div>
          )}
        </NavLink>
      ))}
    </nav>
  );
};
