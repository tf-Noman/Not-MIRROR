'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { GENRES } from '@/lib/mockData';
import { MediaItem, MediaType } from '@/lib/types';
import { searchTMDB } from '@/lib/tmdb';
import MediaCard from '@/components/MediaCard';
import DetailModal from '@/components/DetailModal';
import StreamPlayerModal from '@/components/StreamPlayerModal';
import TrailerModal from '@/components/TrailerModal';
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<MediaType | 'all'>('all');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchResults, setSearchResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [playingMedia, setPlayingMedia] = useState<MediaItem | null>(null);
  const [trailerUrl, setTrailerUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const timer = setTimeout(() => {
      searchTMDB(query, selectedType, selectedGenre)
        .then((res) => {
          if (isMounted) {
            setSearchResults(res);
          }
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    }, 300);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [query, selectedType, selectedGenre]);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Search Bar Header Input */}
      <div className="space-y-4">
        <div className="relative max-w-3xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TMDB movies, web series, anime, directors..."
            className="w-full bg-zinc-900 border border-white/20 rounded-2xl pl-13 pr-4 py-4 text-white placeholder-gray-400 text-base sm:text-lg focus:outline-none focus:border-[#E50914] shadow-2xl transition-all"
            autoFocus
          />
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-400 flex items-center mr-2">
              <SlidersHorizontal className="w-4 h-4 mr-1 text-[#E50914]" /> Type:
            </span>
            {(['all', 'movie', 'tv', 'anime'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                  selectedType === t
                    ? 'bg-[#E50914] text-white'
                    : 'bg-zinc-900 text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {t === 'all' ? 'All Types' : t === 'tv' ? 'Web Series' : t}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-gray-400">Genre:</span>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-zinc-900 text-white text-xs font-semibold border border-white/10 rounded-lg px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              {GENRES.map((g) => (
                <option key={g} value={g} className="bg-zinc-900">
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">
          {query ? `TMDB Live Search for "${query}"` : 'Explore Catalog'}
        </h2>
        <span className="text-xs font-bold text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
          {searchResults.length} Matches Found
        </span>
      </div>

      {/* Results Grid */}
      {loading ? (
        <div className="py-24 text-center text-gray-400 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 text-[#E50914] animate-spin" />
          <p className="text-sm font-semibold">Searching TMDB Database...</p>
        </div>
      ) : searchResults.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {searchResults.map((item) => (
            <MediaCard
              key={item.id}
              media={item}
              onSelect={(m) => setSelectedMedia(m)}
              onPlay={(m) => setPlayingMedia(m)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 space-y-4">
          <Search className="w-12 h-12 text-gray-600 mx-auto animate-bounce" />
          <p className="text-lg font-bold text-gray-300">No results found for your search criteria</p>
          <p className="text-sm text-gray-500">
            Try searching for &quot;Inception&quot;, &quot;Avatar&quot;, &quot;Naruto&quot; or &quot;Marvel&quot;
          </p>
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

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#141414] pt-32 text-center text-white font-bold">
          Loading NOTmirrorrs Search...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
