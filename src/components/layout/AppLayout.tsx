import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { MiniPlayer } from '../player/MiniPlayer';
import { NowPlayingModal } from '../player/NowPlayingModal';
import { QueueDrawer } from '../player/QueueDrawer';
import { AddToPlaylistModal } from '../common/AddToPlaylistModal';

export const AppLayout: React.FC = () => {
  return (
    <div className="flex justify-center bg-[#06080d] min-h-screen text-slate-100 antialiased">
      {/* Mobile container - strictly responsive for mobile while looking great centered on desktop */}
      <div className="relative w-full max-w-md min-h-screen bg-background flex flex-col justify-between shadow-2xl border-x border-border/40 overflow-hidden">
        {/* Main scrollable screen container */}
        <main className="flex-1 overflow-y-auto no-scrollbar pb-2 pt-safe">
          <Outlet />
        </main>

        {/* Bottom floating docking area */}
        <div className="flex-shrink-0 z-30 flex flex-col bg-gradient-to-t from-background via-background/85 to-transparent pt-1">
          <MiniPlayer />
          <BottomNav />
        </div>

        {/* Global Modals & Overlays */}
        <NowPlayingModal />
        <QueueDrawer />
        <AddToPlaylistModal />
      </div>
    </div>
  );
};

