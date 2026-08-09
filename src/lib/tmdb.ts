import { MOCK_MEDIA } from './mockData';
import { MediaItem, MediaType, Season, Episode, CastMember } from './types';

const READ_TOKEN =
  process.env.NEXT_PUBLIC_TMDB_READ_TOKEN ||
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNWFhYmRhNDVlOGNkZDI2ODI3OTlmNDk1ZDA0MjkxMCIsIm5iZiI6MTc4NjIyMjM0NC45NTM5OTk4LCJzdWIiOiI2YTc3OTcwODI4NDMwZmViNTg2OGQxMmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.-226TSDNPUhQK7XdEB7YQI8PZrllks7cMGuMcJwCJB0';
const BASE_URL = 'https://api.themoviedb.org/3';

// Map TMDB genre IDs to human-readable strings
const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Anime',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
  10759: 'Action & Adventure',
  10762: 'Kids',
  10765: 'Sci-Fi & Fantasy',
  10768: 'War & Politics'
};

const GENRE_NAME_TO_ID: Record<string, number> = {
  Action: 28,
  Adventure: 12,
  Anime: 16,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Drama: 18,
  Fantasy: 14,
  Horror: 27,
  Mystery: 9648,
  Romance: 10749,
  'Sci-Fi': 878,
  Thriller: 53
};

function getHeaders(): HeadersInit {
  return {
    Authorization: `Bearer ${READ_TOKEN}`,
    'Content-Type': 'application/json;charset=utf-8'
  };
}

/**
 * Transform raw TMDB movie/tv/anime item to uniform MediaItem
 */
export function transformTmdbItem(item: any, forceType?: MediaType): MediaItem {
  const mediaType: MediaType =
    forceType ||
    (item.media_type === 'tv'
      ? item.genre_ids?.includes(16) || item.genres?.some((g: any) => g.id === 16)
        ? 'anime'
        : 'tv'
      : item.media_type === 'movie'
      ? item.genre_ids?.includes(16) || item.genres?.some((g: any) => g.id === 16)
        ? 'anime'
        : 'movie'
      : 'movie');

  const title = item.title || item.name || item.original_title || item.original_name || 'Untitled';
  const overview =
    item.overview && item.overview.trim().length > 0
      ? item.overview
      : 'No detailed overview available for this title.';

  const posterPath = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800';

  const backdropPath = item.backdrop_path
    ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
    : item.poster_path
    ? `https://image.tmdb.org/t/p/original${item.poster_path}`
    : 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600';

  const rawRating = item.vote_average || 8.0;
  const rating = Number(rawRating.toFixed(1));
  const matchPercentage = Math.min(99, Math.max(65, Math.floor(rating * 10 + 12)));

  const releaseDateStr = item.release_date || item.first_air_date || '2024-01-01';
  const releaseYear = new Date(releaseDateStr).getFullYear() || 2024;

  const genres: string[] = [];
  if (item.genres && Array.isArray(item.genres)) {
    genres.push(...item.genres.map((g: any) => g.name));
  } else if (item.genre_ids && Array.isArray(item.genre_ids)) {
    genres.push(...item.genre_ids.map((id: number) => GENRE_MAP[id] || 'Popular').filter(Boolean));
  }

  if (mediaType === 'anime' && !genres.includes('Anime')) {
    genres.unshift('Anime');
  }

  if (genres.length === 0) {
    genres.push(mediaType === 'tv' ? 'Web Series' : mediaType === 'anime' ? 'Anime' : 'Movie');
  }

  // Cast members
  const cast: CastMember[] | undefined = item.credits?.cast
    ? item.credits.cast.slice(0, 6).map((c: any) => ({
        name: c.name,
        character: c.character || 'Supporting Cast',
        profilePath: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : undefined
      }))
    : undefined;

  // Trailer URL from YouTube video keys
  let trailerUrl: string | undefined = undefined;
  if (item.videos?.results && Array.isArray(item.videos.results)) {
    const trailerObj =
      item.videos.results.find(
        (v: any) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
      ) || item.videos.results[0];
    if (trailerObj?.key) {
      trailerUrl = trailerObj.key;
    }
  }

  // Duration / Seasons
  const duration = item.runtime ? `${Math.floor(item.runtime / 60)}h ${item.runtime % 60}m` : undefined;
  const seasonsCount = item.number_of_seasons || (mediaType === 'tv' || mediaType === 'anime' ? 1 : undefined);

  return {
    id: `tmdb-${mediaType}-${item.id}`,
    tmdbId: item.id,
    title,
    overview,
    type: mediaType,
    posterPath,
    backdropPath,
    rating,
    matchPercentage,
    ageRating: item.adult ? '18+' : 'TV-14',
    releaseYear,
    duration,
    seasonsCount,
    genres,
    trailerUrl,
    trending: item.popularity > 50,
    cast,
    tagline: item.tagline || undefined,
    voteCount: item.vote_count,
    language: item.original_language ? item.original_language.toUpperCase() : 'EN'
  };
}

/**
 * Fetch Live Trending Media (Movies & TV Shows) using Bearer Read Access Token
 */
export async function getTrendingMedia(timeWindow: 'day' | 'week' = 'day'): Promise<MediaItem[]> {
  try {
    const res = await fetch(`${BASE_URL}/trending/all/${timeWindow}`, {
      headers: getHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      const liveItems: MediaItem[] = data.results.slice(0, 18).map((item: any) => transformTmdbItem(item));
      return liveItems;
    }
  } catch (e) {
    console.warn('TMDB Trending API fetch failed, using fallback database:', e);
  }
  return MOCK_MEDIA;
}

/**
 * Fetch Featured Items for Hero Spotlight Banner
 */
export async function getFeaturedSpotlight(): Promise<MediaItem[]> {
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/week`, {
      headers: getHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      const topFiveRaw = data.results.slice(0, 5);

      const detailedItems = await Promise.all(
        topFiveRaw.map(async (item: any) => {
          try {
            const detailRes = await fetch(
              `${BASE_URL}/movie/${item.id}?append_to_response=videos,credits`,
              { headers: getHeaders() }
            );
            if (detailRes.ok) {
              const detailData = await detailRes.json();
              return transformTmdbItem(detailData, 'movie');
            }
          } catch {
            // fallback
          }
          return transformTmdbItem(item, 'movie');
        })
      );
      return detailedItems;
    }
  } catch (e) {
    console.warn('TMDB Spotlight fetch failed:', e);
  }
  return MOCK_MEDIA.filter((m) => m.featured || (m.top10Position && m.top10Position <= 3));
}

/**
 * Fetch Top 10 Trending Media Today / This Week
 */
export async function getTop10Media(timeWindow: 'day' | 'week' = 'day'): Promise<MediaItem[]> {
  try {
    const res = await fetch(`${BASE_URL}/trending/all/${timeWindow}`, {
      headers: getHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      return data.results.slice(0, 10).map((item: any, index: number) => ({
        ...transformTmdbItem(item),
        top10Position: index + 1
      }));
    }
  } catch (e) {
    console.warn('TMDB Top 10 fetch failed:', e);
  }
  return MOCK_MEDIA.filter((m) => m.top10Position).sort((a, b) => (a.top10Position || 0) - (b.top10Position || 0));
}

/**
 * Fetch Movies by Category / Genre
 */
export async function getMovies(genre = 'All', sortBy = 'popular'): Promise<MediaItem[]> {
  try {
    let endpoint = `${BASE_URL}/movie/popular`;
    if (sortBy === 'rating') {
      endpoint = `${BASE_URL}/movie/top_rated`;
    } else if (sortBy === 'newest') {
      endpoint = `${BASE_URL}/movie/now_playing`;
    }

    const genreId = GENRE_NAME_TO_ID[genre];
    if (genreId && genre !== 'All') {
      endpoint = `${BASE_URL}/discover/movie?with_genres=${genreId}&sort_by=popularity.desc`;
    }

    const res = await fetch(endpoint, { headers: getHeaders() });
    if (res.ok) {
      const data = await res.json();
      const tmdbMovies = data.results.map((item: any) => transformTmdbItem(item, 'movie'));
      return tmdbMovies;
    }
  } catch (e) {
    console.warn('TMDB Movies fetch failed:', e);
  }
  return MOCK_MEDIA.filter((m) => m.type === 'movie');
}

/**
 * Fetch TV Series by Category / Genre
 */
export async function getTvSeries(genre = 'All', sortBy = 'popular'): Promise<MediaItem[]> {
  try {
    let endpoint = `${BASE_URL}/tv/popular`;
    if (sortBy === 'rating') {
      endpoint = `${BASE_URL}/tv/top_rated`;
    } else if (sortBy === 'newest') {
      endpoint = `${BASE_URL}/tv/on_the_air`;
    }

    const genreId = GENRE_NAME_TO_ID[genre];
    if (genreId && genre !== 'All') {
      endpoint = `${BASE_URL}/discover/tv?with_genres=${genreId}&sort_by=popularity.desc`;
    }

    const res = await fetch(endpoint, { headers: getHeaders() });
    if (res.ok) {
      const data = await res.json();
      const tmdbTv = data.results.map((item: any) => transformTmdbItem(item, 'tv'));
      return tmdbTv;
    }
  } catch (e) {
    console.warn('TMDB TV fetch failed:', e);
  }
  return MOCK_MEDIA.filter((m) => m.type === 'tv');
}

/**
 * Fetch Live Anime / Animation Titles
 */
export async function getAnime(): Promise<MediaItem[]> {
  try {
    // TMDB Animation Genre ID is 16
    const res = await fetch(
      `${BASE_URL}/discover/tv?with_genres=16&sort_by=popularity.desc`,
      { headers: getHeaders() }
    );
    if (res.ok) {
      const data = await res.json();
      const animeTv = data.results.map((item: any) => transformTmdbItem(item, 'anime'));
      return animeTv;
    }
  } catch (e) {
    console.warn('TMDB Anime fetch failed:', e);
  }
  return MOCK_MEDIA.filter((m) => m.type === 'anime');
}

/**
 * Search TMDB in Real-Time
 */
export async function searchTMDB(
  query: string,
  type: MediaType | 'all' = 'all',
  genre = 'All'
): Promise<MediaItem[]> {
  if (!query || query.trim().length === 0) {
    return getTrendingMedia();
  }

  try {
    let endpoint = `${BASE_URL}/search/multi?query=${encodeURIComponent(query)}`;
    if (type === 'movie') {
      endpoint = `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`;
    } else if (type === 'tv') {
      endpoint = `${BASE_URL}/search/tv?query=${encodeURIComponent(query)}`;
    }

    const res = await fetch(endpoint, { headers: getHeaders() });
    if (res.ok) {
      const data = await res.json();
      let results: MediaItem[] = data.results
        .filter((item: any) => item.poster_path || item.backdrop_path)
        .map((item: any) => transformTmdbItem(item, type === 'anime' ? 'anime' : undefined));

      if (type !== 'all') {
        results = results.filter((r) => r.type === type);
      }

      if (genre !== 'All') {
        results = results.filter((r) =>
          r.genres.some((g) => g.toLowerCase().includes(genre.toLowerCase()))
        );
      }

      return results;
    }
  } catch (e) {
    console.warn('TMDB search API failed:', e);
  }

  return MOCK_MEDIA.filter((item) => {
    const matchesQuery =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.overview.toLowerCase().includes(query.toLowerCase());
    const matchesType = type === 'all' || item.type === type;
    const matchesGenre = genre === 'All' || item.genres.includes(genre);
    return matchesQuery && matchesType && matchesGenre;
  });
}

/**
 * Fetch Deep Media Details (Cast, Videos, Seasons, Runtime) for Modals
 */
export async function getMediaDetails(media: MediaItem): Promise<MediaItem> {
  const tmdbId = media.tmdbId;
  if (!tmdbId) return media;

  const endpointType = media.type === 'tv' || media.type === 'anime' ? 'tv' : 'movie';
  try {
    const res = await fetch(
      `${BASE_URL}/${endpointType}/${tmdbId}?append_to_response=videos,credits,recommendations`,
      { headers: getHeaders() }
    );
    if (res.ok) {
      const data = await res.json();
      const detailed = transformTmdbItem(data, media.type);

      // Build Seasons if available
      let seasons: Season[] | undefined = undefined;
      if (data.seasons && Array.isArray(data.seasons)) {
        seasons = data.seasons
          .filter((s: any) => s.season_number > 0)
          .map((s: any) => ({
            seasonNumber: s.season_number,
            title: s.name || `Season ${s.season_number}`,
            overview: s.overview,
            episodesCount: s.episode_count || 10,
            episodes: Array.from({ length: Math.min(s.episode_count || 10, 24) }).map((_, i) => ({
              episodeNumber: i + 1,
              seasonNumber: s.season_number,
              title: `Episode ${i + 1}`,
              overview: `Season ${s.season_number} Episode ${i + 1} of ${media.title}`,
              duration: '45m',
              thumbnail: s.poster_path ? `https://image.tmdb.org/t/p/w500${s.poster_path}` : media.backdropPath
            }))
          }));
      }

      return {
        ...media,
        ...detailed,
        seasons: seasons || media.seasons,
        cast: detailed.cast || media.cast
      };
    }
  } catch (e) {
    console.warn('Failed to fetch media details from TMDB:', e);
  }
  return media;
}

/**
 * Fetch Real Episode List for a TV/Anime Season
 */
export async function getSeasonEpisodes(tmdbId: number, seasonNumber: number): Promise<Episode[]> {
  try {
    const res = await fetch(`${BASE_URL}/tv/${tmdbId}/season/${seasonNumber}`, {
      headers: getHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      if (data.episodes && Array.isArray(data.episodes)) {
        return data.episodes.map((ep: any) => ({
          episodeNumber: ep.episode_number,
          seasonNumber: ep.season_number,
          title: ep.name || `Episode ${ep.episode_number}`,
          overview: ep.overview || 'No description available for this episode.',
          duration: ep.runtime ? `${ep.runtime}m` : '45m',
          thumbnail: ep.still_path ? `https://image.tmdb.org/t/p/w500${ep.still_path}` : undefined
        }));
      }
    }
  } catch (e) {
    console.warn(`Failed to fetch season ${seasonNumber} episodes for tmdbId ${tmdbId}:`, e);
  }

  // Fallback default episodes generator
  return Array.from({ length: 10 }).map((_, i) => ({
    episodeNumber: i + 1,
    seasonNumber,
    title: `Episode ${i + 1}`,
    overview: `Season ${seasonNumber} Episode ${i + 1}`,
    duration: '45m'
  }));
}
