import { MediaItem } from './types';

export type StreamServer = 'streamrip' | 'vidsrc' | 'embedsu' | 'superembed';

export interface ServerOption {
  id: StreamServer;
  name: string;
  badge: string;
}

export const STREAM_SERVERS: ServerOption[] = [
  { id: 'streamrip', name: 'Server 1 (StreamRip)', badge: 'Ultra HD' },
  { id: 'vidsrc', name: 'Server 2 (VidSrc Pro)', badge: 'Multi-Sub' },
  { id: 'embedsu', name: 'Server 3 (Embed.su)', badge: '1080p' },
  { id: 'superembed', name: 'Server 4 (SuperEmbed)', badge: 'Backup' }
];

export function getStreamUrl(
  media: MediaItem,
  season = 1,
  episode = 1,
  server: StreamServer = 'streamrip'
): string {
  const tmdbId = media.tmdbId || (media.type === 'tv' ? 1399 : 550);
  const s = season > 0 ? season : 1;
  const e = episode > 0 ? episode : 1;

  if (server === 'vidsrc') {
    if (media.type === 'movie') {
      return `https://vidsrc.me/embed/movie?tmdb=${tmdbId}`;
    }
    return `https://vidsrc.me/embed/tv?tmdb=${tmdbId}&season=${s}&episode=${e}`;
  }

  if (server === 'embedsu') {
    if (media.type === 'movie') {
      return `https://embed.su/embed/movie/${tmdbId}`;
    }
    return `https://embed.su/embed/tv/${tmdbId}/${s}/${e}`;
  }

  if (server === 'superembed') {
    if (media.type === 'movie') {
      return `https://www.2embed.cc/embed/${tmdbId}`;
    }
    return `https://www.2embed.cc/embedtv/${tmdbId}&s=${s}&e=${e}`;
  }

  // Default StreamRip
  if (media.type === 'movie') {
    return `https://streamrip.fun/movie/${tmdbId}`;
  }
  if (media.type === 'tv') {
    return `https://streamrip.fun/tv/${tmdbId}/${s}/${e}`;
  }
  if (media.type === 'anime') {
    const anilistId = media.anilistId || tmdbId || 21459;
    return `https://streamrip.fun/anime/${anilistId}/${e}`;
  }

  return `https://streamrip.fun/movie/${tmdbId}`;
}

export function getTrailerEmbedUrl(trailerUrlOrId?: string): string {
  if (!trailerUrlOrId) return 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

  if (trailerUrlOrId.includes('youtube.com') || trailerUrlOrId.includes('youtu.be')) {
    const videoId = trailerUrlOrId.split('v=')[1]?.split('&')[0] || trailerUrlOrId.split('/').pop();
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  }

  return `https://www.youtube.com/embed/${trailerUrlOrId}?autoplay=1&rel=0&modestbranding=1`;
}
