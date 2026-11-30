export type RepeatMode = 'off' | 'all' | 'one';

export interface MemeTrack {
  id: string;
  title: string;
  category: string;
  origin: string;
  description: string;
  durationSeconds: number;
  playCount: string;
  tagline: string;
  accentColor: string;
  emoji: string;
  imageUrl?: string;
  audioUrl?: string;
  slug?: string;
  isTrending?: boolean;
  isBrainrot?: boolean;
}

export interface MemeCategory {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  startColor: string;
  endColor: string;
  soundCount: number;
}

export interface MemeCollection {
  id: string;
  name: string;
  description: string;
  curator: string;
  emoji: string;
  startColor: string;
  endColor: string;
  likesCount: string;
  trackIds: string[];
  imageUrl?: string;
}

export interface UserPlaylist {
  id: string;
  name: string;
  description: string;
  emoji: string;
  trackIds: string[];
  createdAt: number;
}

