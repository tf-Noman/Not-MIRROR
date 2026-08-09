'use client';

import React, { useState, useEffect } from 'react';
import { MOCK_MEDIA, GENRES } from '@/lib/mockData';
import { MediaItem } from '@/lib/types';
import { getTvSeries } from '@/lib/tmdb';
import MediaCard from '@/components/MediaCard';
import DetailModal from '@/components/DetailModal';
import StreamPlayerModal from '@/components/StreamPlayerModal';
import TrailerModal from '@/components/TrailerModal';
import { Tv, Filter, Loader2 } from 'lucide-react';

export default function TvSeriesPage() {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'popular' | 'newest'>('popular');
  const [series, setSeries] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.type === 'tv')
  );
  const [loading, setLoading] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [playingMedia, setPlayingMedia] = useState<MediaItem | null>(null);
  const [trailerUrl, setTrailerUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getTvSeries(selectedGenre, sortBy)
      .then((res) => {
        if (isMounted && res && res.length > 0) {
          setSeries(res);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedGenre, sortBy]);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-[#E50914] font-bold text-sm">
            <Tv className="w-5 h-5" />
            <span>WEB SERIES & TV SHOWS (Live TMDB API)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Binge-Worthy Series & Originals
          </h1>
        </div>

        {/* Filters & Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-xs font-semibold text-gray-300">
            <Filter className="w-4 h-4 text-[#E50914]" />
            <span>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer"
            >
              <option value="popular" className="bg-zinc-900">Popularity</option>
              <option value="rating" className="bg-zinc-900">Highest Rating</option>
              <option value="newest" className="bg-zinc-900">On The Air</option>
            </select>
          </div>
        </div>
      </div>

      {/* Genre Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
        {GENRES.map((g) => (
          <button
            key={g}
            onClick={() => setSelectedGenre(g)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedGenre === g
                ? 'bg-[#E50914] text-white shadow-lg glow-red'
                : 'bg-zinc-900 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* TV Grid */}
      {loading ? (
        <div className="py-24 text-center text-gray-400 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 text-[#E50914] animate-spin" />
          <p className="text-sm font-semibold">Fetching web series from TMDB...</p>
        </div>
      ) : series.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {series.map((show) => (
            <MediaCard
              key={show.id}
              media={show}
              onSelect={(m) => setSelectedMedia(m)}
              onPlay={(m) => setPlayingMedia(m)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400 space-y-2">
          <p className="text-lg font-semibold">No series found for genre &quot;{selectedGenre}&quot;</p>
          <button
            onClick={() => setSelectedGenre('All')}
            className="text-[#E50914] underline font-bold cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Modals */}
      {selectedMedia && (
        <DetailModal
          media={selectedMedia}
          onClose={() => setSelectedMedia(null)}
          onPlay={(m) => {
            setPlayingMedia(m);
            setSelectedMedia(null);
          }}
          onOpenTrailer={(url) => setTrailerUrl(url)}
        />
      )}

      {playingMedia && (
        <StreamPlayerModal
          media={playingMedia}
          onClose={() => setPlayingMedia(null)}
        />
      )}

      {trailerUrl && (
        <TrailerModal
          trailerUrl={trailerUrl}
          onClose={() => setTrailerUrl(undefined)}
        />
      )}
    </div>
  );
}
