'use client';

import React, { useState, useEffect } from 'react';
import { MOCK_MEDIA } from '@/lib/mockData';
import { MediaItem } from '@/lib/types';
import { getAnime } from '@/lib/tmdb';
import MediaCard from '@/components/MediaCard';
import DetailModal from '@/components/DetailModal';
import StreamPlayerModal from '@/components/StreamPlayerModal';
import TrailerModal from '@/components/TrailerModal';
import { Sparkles, Flame, Loader2 } from 'lucide-react';

export default function AnimePage() {
  const [animeList, setAnimeList] = useState<MediaItem[]>(
    MOCK_MEDIA.filter((m) => m.type === 'anime')
  );
  const [loading, setLoading] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [playingMedia, setPlayingMedia] = useState<MediaItem | null>(null);
  const [trailerUrl, setTrailerUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getAnime()
      .then((res) => {
        if (isMounted && res && res.length > 0) {
          setAnimeList(res);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
            <Sparkles className="w-5 h-5" />
            <span>ANIME UNIVERSE (TMDB Live Animation & AniList Stream)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Top Anime & Animated Series
          </h1>
        </div>

        <div className="flex items-center space-x-2 bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs px-3 py-1.5 rounded-lg">
          <Flame className="w-4 h-4 text-indigo-400" />
          <span>Multi-Server Stream Enabled</span>
        </div>
      </div>

      {/* Anime Grid */}
      {loading ? (
        <div className="py-24 text-center text-gray-400 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
          <p className="text-sm font-semibold">Fetching anime catalog from TMDB...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {animeList.map((anime) => (
            <MediaCard
              key={anime.id}
              media={anime}
              onSelect={(m) => setSelectedMedia(m)}
              onPlay={(m) => setPlayingMedia(m)}
            />
          ))}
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
