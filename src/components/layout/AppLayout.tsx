import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { DesktopSidebar } from './DesktopSidebar';
import { DesktopPlayerBar } from './DesktopPlayerBar';
import { MiniPlayer } from '../player/MiniPlayer';
import { NowPlayingModal } from '../player/NowPlayingModal';
import { QueueDrawer } from '../player/QueueDrawer';
import { AddToPlaylistModal } from '../common/AddToPlaylistModal';

export const AppLayout: React.FC = () => {
  return (
    <div className="flex bg-[#06080D] min-h-screen text-slate-100 antialiased overflow-x-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. DESKTOP SIDEBAR (Visible on laptops & desktops >= 1024px)
         ───────────────────────────────────────────────────────────── */}
      <DesktopSidebar />

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN CONTENT AREA (Responsive across mobile, tablet, desktop)
         ───────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
        {/* Main scrollable view */}
        <main className="flex-1 overflow-y-auto no-scrollbar pb-24 lg:pb-28 pt-safe">
          <div className="w-full max-w-md md:max-w-2xl lg:max-w-6xl mx-auto transition-all duration-300">
            <Outlet />
          </div>
        </main>

        {/* Mobile & Tablet Bottom Player & Floating Translucent Nav (< 1024px) */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
          <div className="w-full max-w-md md:max-w-xl mx-auto pointer-events-auto flex flex-col bg-gradient-to-t from-background via-background/85 to-transparent pt-1">
            <MiniPlayer />
            <BottomNav />
          </div>
        </div>

        {/* Desktop Fixed Player Bar (>= 1024px) */}
        <DesktopPlayerBar />

        {/* Global Modals & Overlays */}
        <NowPlayingModal />
        <QueueDrawer />
        <AddToPlaylistModal />
      </div>
    </div>
  );
};
