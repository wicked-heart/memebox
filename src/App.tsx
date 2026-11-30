import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { StatusBar, Style } from '@capacitor/status-bar';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { AppLayout } from './components/layout/AppLayout';
import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { SearchScreen } from './screens/SearchScreen';
import { LibraryScreen } from './screens/LibraryScreen';
import { PlaylistScreen } from './screens/PlaylistScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { usePlayerStore } from './stores/usePlayerStore';

const AndroidBackHandler: React.FC = () => {
  const navigate = useNavigate();
  const {
    isNowPlayingOpen,
    closeNowPlaying,
    isQueueOpen,
    setQueueOpen,
    activePlaylistModalTrack,
    openAddToPlaylist,
  } = usePlayerStore();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    // Configure status bar for Android
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#000000' }).catch(() => {});

    // Hardware back button handler
    const backListener = CapApp.addListener('backButton', () => {
      if (isQueueOpen) {
        setQueueOpen(false);
      } else if (isNowPlayingOpen) {
        closeNowPlaying();
      } else if (activePlaylistModalTrack) {
        openAddToPlaylist(null);
      } else if (window.location.hash !== '#/' && window.location.hash !== '') {
        navigate(-1);
      } else {
        CapApp.exitApp();
      }
    });

    return () => {
      backListener.then((sub) => sub.remove());
    };
  }, [
    isNowPlayingOpen,
    closeNowPlaying,
    isQueueOpen,
    setQueueOpen,
    activePlaylistModalTrack,
    openAddToPlaylist,
    navigate,
  ]);

  return null;
};

export const App: React.FC = () => {
  const syncIndiaSounds = usePlayerStore((s) => s.syncIndiaSounds);

  useEffect(() => {
    syncIndiaSounds();
  }, [syncIndiaSounds]);

  return (
    <Router>
      <AndroidBackHandler />
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<HomeScreen />} />
          <Route path="explore" element={<ExploreScreen />} />
          <Route path="search" element={<SearchScreen />} />
          <Route path="library" element={<LibraryScreen />} />
          <Route path="settings" element={<SettingsScreen />} />
          <Route path="playlist/:id" element={<PlaylistScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;

