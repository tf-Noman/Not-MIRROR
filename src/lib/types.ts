export type MediaType = 'movie' | 'tv' | 'anime';

export interface Episode {
  episodeNumber: number;
  seasonNumber?: number;
  title: string;
  overview?: string;
  duration?: string;
  thumbnail?: string;
}

export interface Season {
  seasonNumber: number;
  title: string;
  overview?: string;
  episodesCount: number;
  episodes: Episode[];
}

export interface CastMember {
  name: string;
  character: string;
  profilePath?: string;
}

export interface MediaItem {
  id: string;
  tmdbId?: number;
  anilistId?: number;
  title: string;
  overview: string;
  type: MediaType;
  posterPath: string;
  backdropPath: string;
  logoPath?: string;
  rating: number; // e.g., 8.9
  matchPercentage: number; // e.g., 97%
  ageRating: string; // e.g., "TV-MA", "PG-13"
  releaseYear: number;
  duration?: string; // for movies e.g. "2h 15m"
  seasonsCount?: number; // for TV/Anime e.g. 4
  genres: string[];
  trailerUrl?: string; // YouTube video ID or link
  featured?: boolean;
  trending?: boolean;
  top10Position?: number;
  seasons?: Season[];
  cast?: CastMember[];
  director?: string;
  language?: string;
  tagline?: string;
  voteCount?: number;
}

export interface WatchlistItem {
  id: string;
  mediaId: string;
  addedAt: string;
  media: MediaItem;
}

export interface WatchProgress {
  mediaId: string;
  type: MediaType;
  season: number;
  episode: number;
  progressPercent: number; // 0 to 100
  updatedAt: string;
}

export interface FilterOptions {
  type?: MediaType | 'all';
  genre?: string;
  year?: string;
  sortBy?: 'popular' | 'rating' | 'newest';
  query?: string;
}
