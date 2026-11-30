import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { MemeTrack } from '../types';

export const MYINSTANTS_BASE_URL = 'https://www.myinstants.com';
export const MYINSTANTS_INDIA_URL = 'https://www.myinstants.com/en/index/in/';

const ACCENT_COLORS = [
  '#FF2E63',
  '#FF5E3A',
  '#8B5CF6',
  '#F59E0B',
  '#10B981',
  '#EC4899',
  '#06B6D4',
  '#E11D48',
];

const MEME_EMOJIS = ['🔊', '💥', '😂', '🗿', '🔥', '🎭', '⚡', '🎵', '💀', '🤯'];

function resolveCustomMemeImage(title: string, slug: string): string | undefined {
  if (/fa+h+/i.test(title) || /fa+h+/i.test(slug)) {
    return '/images/fahh.jpg';
  }
  if (/subway[- ]?surfers/i.test(title) || /subway[- ]?surfers/i.test(slug)) {
    return '/images/subway-surfers.jpg';
  }
  if (/fart/i.test(title) || /fart/i.test(slug)) {
    return '/images/fart.png';
  }
  if (/chicken.*(tree|scream)/i.test(title) || /chicken.*(tree|scream)/i.test(slug)) {
    return '/images/chicken-tree-scream.jpg';
  }
  if (/\bwow+\b/i.test(title) || /\bwow+\b/i.test(slug)) {
    return '/images/wow.png';
  }
  if (slug === 'haha-funny-laugh-93061' || title.toLowerCase() === 'haha funny laugh') {
    return '/images/haha-funny-laugh.png';
  }
  if (/\bchalo+\b/i.test(title) || /\bchalo+/i.test(slug)) {
    return '/images/chalo.png';
  }
  if (/shocked/i.test(title) || /shocked/i.test(slug)) {
    return '/images/shocked.png';
  }
  if (/among us role reveal/i.test(title) || /among-us-role-reveal/i.test(slug)) {
    return '/images/among-us-role-reveal.png';
  }
  if (/raja[- ]?gujjar/i.test(title) || /raja[- ]?gujjar/i.test(slug)) {
    return '/images/raja-gujjar.jpg';
  }
  if (/matlab.*alag.*level/i.test(title) || /matlab-wo-alag-hi-level/i.test(slug)) {
    return '/images/matlab-alag-level.png';
  }
  if (/dexter/i.test(title) || /dexter/i.test(slug)) {
    return '/images/dexter-meme.png';
  }
  if (/sheru/i.test(title) || /sheru/i.test(slug)) {
    return '/images/sheru-bhai.jpg';
  }
  if (/anime[- ]?ah+/i.test(title) || /anime[- ]?ah+/i.test(slug)) {
    return '/images/anime-ahh.png';
  }
  if (/\bpunch\b/i.test(title) || /\bpunch\b/i.test(slug)) {
    return '/images/punch-sound.png';
  }
  if (/saluke|gadbad/i.test(title) || /saluke|gadbad/i.test(slug)) {
    return '/images/cid-gadbad.jpg';
  }
  if (/aayein/i.test(title) || /aayein/i.test(slug)) {
    return '/images/aayein.jpg';
  }
  if (/spider[- ]?man/i.test(title) || /spider[- ]?man/i.test(slug)) {
    return '/images/spiderman-meme.png';
  }
  if (/slap[- ]?hard/i.test(title) || /slap[- ]?hard/i.test(slug)) {
    return '/images/slap-hard.png';
  }
  if (/romance+/i.test(title) || /romance+/i.test(slug)) {
    return '/images/romance.png';
  }
  if (/few[- ]?moments[- ]?later/i.test(title) || /few-moments-later/i.test(slug)) {
    return '/images/a-few-moments-later.jpg';
  }
  if (/dun[- ]?dun/i.test(title) || /dun-dun/i.test(slug)) {
    return '/images/dun-dun-dun.png';
  }
  if (/baby[- ]?laugh/i.test(title) || /baby-laugh/i.test(slug)) {
    return '/images/baby-laughing.jpg';
  }
  if (/dun[- ]?dun/i.test(title) || /dun-dun/i.test(slug)) {
    return '/images/dun-dun-dun.png';
  }
  if (/baby[- ]?laugh/i.test(title) || /baby-laugh/i.test(slug)) {
    return '/images/baby-laughing.jpg';
  }
  if (/asian[- ]?meme[- ]?huh/i.test(title) || /asian-meme-huh/i.test(slug)) {
    return '/images/asian-meme-huh.png';
  }
  if (/\brizz\b/i.test(title) || /\brizz\b/i.test(slug)) {
    return '/images/rizz.png';
  }
  if (/depression[- ]?indian/i.test(title) || /depression[- ]?indian/i.test(slug)) {
    return '/images/depression-indian.png';
  }
  if (/bone[- ]?crack/i.test(title) || /bone[- ]?crack/i.test(slug)) {
    return '/images/bone-crack.png';
  }
  if (/capcut[- ]?explosion/i.test(title) || /capcut[- ]?explosion/i.test(slug)) {
    return '/images/capcut-explosion.jpg';
  }
  return undefined;
}

export function resolveMyInstantsAudioUrl(audioPath: string): string {
  if (!audioPath) return '';
  if (audioPath.startsWith('http://') || audioPath.startsWith('https://')) {
    return audioPath;
  }
  const normalized = audioPath.startsWith('/') ? audioPath : `/${audioPath}`;
  return `${MYINSTANTS_BASE_URL}${normalized}`;
}

export function parseMyInstantsHtml(html: string): MemeTrack[] {
  const regex =
    /onclick="play\('([^']+)',\s*'[^']*',\s*'([^']+)'\)"\s+title="Play ([^"]+) sound"/g;
  const tracks: MemeTrack[] = [];
  const seenSlugs = new Set<string>();
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = regex.exec(html)) !== null) {
    const [, audioPath, slug, rawTitle] = match;
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const title = rawTitle
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .trim();

    tracks.push({
      id: `mi_${slug}`,
      slug,
      title,
      category: 'Trending Memes',
      origin: 'Meme Soundboard',
      description: `Trending meme sound (${title}).`,
      durationSeconds: 4,
      playCount: 'Trending',
      tagline: 'Viral Meme Sound',
      accentColor: ACCENT_COLORS[index % ACCENT_COLORS.length],
      emoji: MEME_EMOJIS[index % MEME_EMOJIS.length],
      imageUrl: resolveCustomMemeImage(title, slug),
      audioUrl: resolveMyInstantsAudioUrl(audioPath),
      isTrending: index < 12,
      isBrainrot: index >= 12 && index < 24,
    });
    index += 1;
  }

  return tracks;
}

async function fetchMyInstantsHtml(path: string): Promise<string> {
  if (Capacitor.isNativePlatform()) {
    const response = await CapacitorHttp.get({
      url: `${MYINSTANTS_BASE_URL}${path}`,
      headers: {
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    return typeof response.data === 'string' ? response.data : '';
  }

  // In Vite dev server, use /api/myinstants proxy to bypass browser CORS
  if (import.meta.env.DEV) {
    const res = await fetch(`/api/myinstants${path}`);
    if (!res.ok) throw new Error(`MyInstants HTTP ${res.status}`);
    return await res.text();
  }

  throw new Error('Live HTML scraping requires native platform or dev proxy');
}

export async function fetchIndiaTrendingSounds(page: number = 1): Promise<MemeTrack[]> {
  const path = page > 1 ? `/en/trending/in/?page=${page}` : '/en/index/in/';
  const html = await fetchMyInstantsHtml(path);
  return parseMyInstantsHtml(html);
}

export async function searchMyInstantsSounds(query: string): Promise<MemeTrack[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const path = `/en/search/?name=${encodeURIComponent(trimmed)}`;
  const html = await fetchMyInstantsHtml(path);
  return parseMyInstantsHtml(html);
}
