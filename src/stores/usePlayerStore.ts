import { create } from 'zustand';
import { MOCK_TRACKS } from '../data/mockMemes';
import { audioService } from '../services/audioService';
import { fetchIndiaTrendingSounds } from '../services/myInstantsService';
import { MemeTrack, RepeatMode, UserPlaylist } from '../types';

const LIKED_STORAGE_KEY = 'memebox_liked_tracks';
const SAVED_STORAGE_KEY = 'memebox_saved_tracks';
const PLAYLISTS_STORAGE_KEY = 'memebox_user_playlists';
const RECENT_STORAGE_KEY = 'memebox_recent_tracks';

function getStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStoredJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota limits
  }
}

interface PlayerStore {
  currentTrack: MemeTrack | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  queue: MemeTrack[];
  queueIndex: number;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  isNowPlayingOpen: boolean;
  isQueueOpen: boolean;
  activePlaylistModalTrack: MemeTrack | null;

  likedTrackIds: string[];
  savedTrackIds: string[];
  recentlyPlayed: MemeTrack[];
  userPlaylists: UserPlaylist[];
  liveTracks: MemeTrack[];

  // Actions
  playTrack: (track: MemeTrack, contextQueue?: MemeTrack[]) => void;
  syncIndiaSounds: () => Promise<void>;
  setVolume: (volumeZeroToOne: number) => void;
  togglePlay: () => void;
  pause: () => void;
  resume: () => void;
  seek: (seconds: number) => void;
  nextTrack: () => void;
  previousTrack: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  toggleLike: (trackId: string) => void;
  toggleSave: (trackId: string) => void;
  createPlaylist: (name: string, emoji?: string) => void;
  addTrackToPlaylist: (playlistId: string, trackId: string) => void;
  openNowPlaying: () => void;
  closeNowPlaying: () => void;
  setQueueOpen: (isOpen: boolean) => void;
  openAddToPlaylist: (track: MemeTrack | null) => void;
}

function sanitizeTrack(track: MemeTrack): MemeTrack {
  const fresh = MOCK_TRACKS.find((t) => t.id === track.id);
  if (fresh) return fresh;
  if (track.origin && track.origin.includes('myinstants.com')) {
    return { ...track, origin: track.category || 'Meme Soundboard' };
  }
  return track;
}

const initialTrack = MOCK_TRACKS[0];

export const usePlayerStore = create<PlayerStore>((set, get) => {
  // Wire up audioService callbacks
  audioService.setListener({
    onTimeUpdate: (position) => {
      set({ position });
    },
    onDurationChange: (duration) => {
      set({ duration });
    },
    onEnded: () => {
      const { repeatMode, nextTrack, seek } = get();
      if (repeatMode === 'one') {
        seek(0);
        audioService.play();
      } else {
        nextTrack();
      }
    },
  });

  return {
    currentTrack: initialTrack,
    isPlaying: false,
    position: 0,
    duration: initialTrack.durationSeconds,
    queue: MOCK_TRACKS,
    queueIndex: 0,
    isShuffle: false,
    repeatMode: 'off',
    isNowPlayingOpen: false,
    isQueueOpen: false,
    activePlaylistModalTrack: null,

    likedTrackIds: getStoredJson<string[]>(LIKED_STORAGE_KEY, [
      'mi_vine-boom-sound-70972',
      'mi_fahhhhhhhhhhhhhh-3525',
      'mi_are-baap-re-yaad-aya-20126',
      'mi_aayein-meme-98363',
    ]),
    savedTrackIds: getStoredJson<string[]>(SAVED_STORAGE_KEY, [
      'mi_among-us-role-reveal-sound-34956',
      'mi_rizz-sound-effect-54189',
    ]),
    recentlyPlayed: getStoredJson<MemeTrack[]>(RECENT_STORAGE_KEY, MOCK_TRACKS.slice(0, 6)).map(sanitizeTrack),
    liveTracks: [],
    userPlaylists: getStoredJson<UserPlaylist[]>(PLAYLISTS_STORAGE_KEY, [
      {
        id: 'pl_1',
        name: 'My 3 AM Brainrot',
        description: 'Pure sonic anarchy from MyInstants India',
        emoji: '☣️',
        trackIds: [
          'mi_fahhhhhhhhhhhhhh-3525',
          'mi_chicken-tree-scream-26381',
          'mi_vine-boom-sound-70972',
        ],
        createdAt: Date.now() - 100000,
      },
      {
        id: 'pl_2',
        name: 'Discord Troll Arsenal',
        description: 'To play when someone unmutes in general',
        emoji: '🎧',
        trackIds: [
          'mi_are-baap-re-yaad-aya-20126',
          'mi_aayein-meme-98363',
          'mi_among-us-role-reveal-sound-34956',
        ],
        createdAt: Date.now() - 50000,
      },
    ]),

    playTrack: (track, contextQueue) => {
      const currentQueue = contextQueue && contextQueue.length > 0 ? contextQueue : get().queue;
      const index = currentQueue.findIndex((t) => t.id === track.id);
      const safeIndex = index >= 0 ? index : 0;

      // Update recently played
      const updatedRecents = [track, ...get().recentlyPlayed.filter((t) => t.id !== track.id)].slice(0, 15);
      setStoredJson(RECENT_STORAGE_KEY, updatedRecents);

      set({
        currentTrack: track,
        queue: currentQueue,
        queueIndex: safeIndex,
        position: 0,
        duration: track.durationSeconds,
        isPlaying: true,
        recentlyPlayed: updatedRecents,
      });

      audioService.loadTrack(track.durationSeconds, 0, track.audioUrl);
      audioService.play();
    },

    syncIndiaSounds: async () => {
      try {
        const [page1, page2] = await Promise.all([
          fetchIndiaTrendingSounds(1),
          fetchIndiaTrendingSounds(2).catch(() => []),
        ]);
        const merged = [...page1, ...page2];
        if (merged.length > 0) {
          set({ liveTracks: merged });
        }
      } catch {
        // Offline or CORS-restricted environment; bundled MyInstants tracks remain active
      }
    },

    setVolume: (volumeZeroToOne) => {
      audioService.setVolume(volumeZeroToOne);
    },

    togglePlay: () => {
      const { isPlaying, currentTrack, playTrack } = get();
      if (!currentTrack) {
        if (MOCK_TRACKS.length > 0) playTrack(MOCK_TRACKS[0]);
        return;
      }

      if (isPlaying) {
        audioService.pause();
        set({ isPlaying: false });
      } else {
        audioService.play();
        set({ isPlaying: true });
      }
    },

    pause: () => {
      audioService.pause();
      set({ isPlaying: false });
    },

    resume: () => {
      audioService.play();
      set({ isPlaying: true });
    },

    seek: (seconds) => {
      audioService.seek(seconds);
      set({ position: seconds });
    },

    nextTrack: () => {
      const { queue, queueIndex, isShuffle, playTrack } = get();
      if (queue.length === 0) return;

      let nextIndex: number;
      if (isShuffle) {
        nextIndex = Math.floor(Math.random() * queue.length);
      } else {
        nextIndex = (queueIndex + 1) % queue.length;
      }
      playTrack(queue[nextIndex], queue);
    },

    previousTrack: () => {
      const { queue, queueIndex, position, playTrack, seek } = get();
      if (queue.length === 0) return;

      // If more than 2 seconds into sound, restart track
      if (position > 2) {
        seek(0);
        return;
      }

      const prevIndex = queueIndex > 0 ? queueIndex - 1 : queue.length - 1;
      playTrack(queue[prevIndex], queue);
    },

    toggleShuffle: () => {
      set((state) => ({ isShuffle: !state.isShuffle }));
    },

    toggleRepeat: () => {
      set((state) => {
        const next: RepeatMode = state.repeatMode === 'off' ? 'all' : state.repeatMode === 'all' ? 'one' : 'off';
        return { repeatMode: next };
      });
    },

    toggleLike: (trackId) => {
      set((state) => {
        const isLiked = state.likedTrackIds.includes(trackId);
        const nextLikes = isLiked
          ? state.likedTrackIds.filter((id) => id !== trackId)
          : [...state.likedTrackIds, trackId];
        setStoredJson(LIKED_STORAGE_KEY, nextLikes);
        return { likedTrackIds: nextLikes };
      });
    },

    toggleSave: (trackId) => {
      set((state) => {
        const isSaved = state.savedTrackIds.includes(trackId);
        const nextSaved = isSaved
          ? state.savedTrackIds.filter((id) => id !== trackId)
          : [...state.savedTrackIds, trackId];
        setStoredJson(SAVED_STORAGE_KEY, nextSaved);
        return { savedTrackIds: nextSaved };
      });
    },

    createPlaylist: (name, emoji = '📁') => {
      if (!name.trim()) return;
      const newPlaylist: UserPlaylist = {
        id: `pl_${Date.now()}`,
        name: name.trim(),
        description: 'Custom MemeBox Mix',
        emoji,
        trackIds: [],
        createdAt: Date.now(),
      };
      set((state) => {
        const updated = [...state.userPlaylists, newPlaylist];
        setStoredJson(PLAYLISTS_STORAGE_KEY, updated);
        return { userPlaylists: updated };
      });
    },

    addTrackToPlaylist: (playlistId, trackId) => {
      set((state) => {
        const updated = state.userPlaylists.map((pl) => {
          if (pl.id === playlistId && !pl.trackIds.includes(trackId)) {
            return { ...pl, trackIds: [...pl.trackIds, trackId] };
          }
          return pl;
        });
        setStoredJson(PLAYLISTS_STORAGE_KEY, updated);
        return { userPlaylists: updated, activePlaylistModalTrack: null };
      });
    },

    openNowPlaying: () => set({ isNowPlayingOpen: true }),
    closeNowPlaying: () => set({ isNowPlayingOpen: false }),
    setQueueOpen: (isOpen) => set({ isQueueOpen: isOpen }),
    openAddToPlaylist: (track) => set({ activePlaylistModalTrack: track }),
  };
});

