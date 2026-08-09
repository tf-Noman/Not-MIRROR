'use client';

import React, { useState, useEffect } from 'react';
import HeroBanner from '@/components/HeroBanner';
import ContentRow from '@/components/ContentRow';
import DetailModal from '@/components/DetailModal';
import StreamPlayerModal from '@/components/StreamPlayerModal';
import TrailerModal from '@/components/TrailerModal';
import { MOCK_MEDIA } from '@/lib/mockData';
import { MediaItem } from '@/lib/types';
import {
  getTrendingMedia,
  getFeaturedSpotlight,
  getTop10Media,
  getMovies,
  getTvSeries,
  getAnime
} from '@/lib/tmdb';
import { useWatchlist } from '@/context/WatchlistContext';

export default function HomePage() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [playingMedia, setPlayingMedia] = useState<MediaItem | null>(null);
  const [playSeason, setPlaySeason] = useState<number>(1);
  const [playEpisode, setPlayEpisode] = useState<number>(1);
  const [trailerUrl, setTrailerUrl] = useState<string | undefined>(undefined);

  const [featuredItems, setFeaturedItems] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.featured || m.top10Position! <= 3)
  );
  const [trendingNow, setTrendingNow] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.trending)
  );
  const [top10, setTop10] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.top10Position).sort(
      (a, b) => (a.top10Position || 0) - (b.top10Position || 0)
    )
  );
  const [webSeries, setWebSeries] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.type === 'tv')
  );
  const [movies, setMovies] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.type === 'movie')
  );
  const [anime, setAnime] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.type === 'anime')
  );

  const { watchlist } = useWatchlist();

  useEffect(() => {
    let isMounted = true;

    async function loadLiveData() {
      try {
        const [spotlightRes, trendingRes, top10Res, tvRes, moviesRes, animeRes] =
          await Promise.all([
            getFeaturedSpotlight(),
            getTrendingMedia(),
            getTop10Media(),
            getTvSeries(),
            getMovies(),
            getAnime()
          ]);

        if (isMounted) {
          if (spotlightRes.length > 0) setFeaturedItems(spotlightRes);
          if (trendingRes.length > 0) setTrendingNow(trendingRes);
          if (top10Res.length > 0) setTop10(top10Res);
          if (tvRes.length > 0) setWebSeries(tvRes);
          if (moviesRes.length > 0) setMovies(moviesRes);
          if (animeRes.length > 0) setAnime(animeRes);
        }
      } catch (err) {
        console.warn('Failed to load TMDB live data:', err);
      }
    }

    loadLiveData();

    return () => {
      isMounted = false;
    };
  }, []);

  const actionSciFi = movies
    .concat(webSeries)
    .filter((m) =>
      m.genres.some((g) => ['Action', 'Sci-Fi', 'Cyberpunk', 'Adventure', 'Thriller'].includes(g))
    )
    .slice(0, 15);

  const handlePlayMedia = (media: MediaItem, season = 1, episode = 1) => {
    setPlayingMedia(media);
    setPlaySeason(season);
    setPlayEpisode(episode);
    setSelectedMedia(null);
  };

  return (
    <div className="min-h-screen bg-[#141414] pb-16 space-y-6 sm:space-y-10">
      {/* Featured Hero Banner */}
      <HeroBanner
        featuredItems={featuredItems}
        onSelectMedia={(media) => setSelectedMedia(media)}
        onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
        onOpenTrailer={(url) => setTrailerUrl(url)}
      />

      {/* Content Rows */}
      <div className="relative z-30 -mt-16 sm:-mt-24 space-y-6">
        {/* Watchlist / Continue Watching Row */}
        {watchlist.length > 0 && (
          <ContentRow
            title="My List & Continue Watching"
            items={watchlist}
            onSelectMedia={(media) => setSelectedMedia(media)}
            onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
          />
        )}

        {/* Trending Now Row */}
        <ContentRow
          title="Trending Now (Live TMDB)"
          items={trendingNow}
          onSelectMedia={(media) => setSelectedMedia(media)}
          onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
        />

        {/* Top 10 Row */}
        <ContentRow
          title="Top 10 Shows & Movies Today"
          items={top10}
          isTop10
          onSelectMedia={(media) => setSelectedMedia(media)}
          onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
        />

        {/* Web Series Row */}
        <ContentRow
          title="Popular Web Series"
          items={webSeries}
          onSelectMedia={(media) => setSelectedMedia(media)}
          onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
        />

        {/* Anime Hub Row */}
        <ContentRow
          title="Anime Universe"
          items={anime}
          onSelectMedia={(media) => setSelectedMedia(media)}
          onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
        />

        {/* Blockbuster Movies Row */}
        <ContentRow
          title="Blockbuster Movies"
          items={movies}
          onSelectMedia={(media) => setSelectedMedia(media)}
          onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
        />

        {/* Action & Sci-Fi Row */}
        {actionSciFi.length > 0 && (
          <ContentRow
            title="Action & Sci-Fi Thrillers"
            items={actionSciFi}
            onSelectMedia={(media) => setSelectedMedia(media)}
            onPlayMedia={(media) => handlePlayMedia(media, 1, 1)}
          />
        )}
      </div>

      {/* Media Detail Modal */}
      {selectedMedia && (
        <DetailModal
          media={selectedMedia}
          onClose={() => setSelectedMedia(null)}
          onPlay={(media, s, e) => handlePlayMedia(media, s, e)}
          onOpenTrailer={(url) => setTrailerUrl(url)}
        />
      )}

      {/* Stream Video Player Modal */}
      {playingMedia && (
        <StreamPlayerModal
          media={playingMedia}
          initialSeason={playSeason}
          initialEpisode={playEpisode}
          onClose={() => setPlayingMedia(null)}
        />
      )}

      {/* YouTube Trailer Modal */}
      {trailerUrl && (
        <TrailerModal
          trailerUrl={trailerUrl}
          onClose={() => setTrailerUrl(undefined)}
        />
      )}
    </div>
  );
}
