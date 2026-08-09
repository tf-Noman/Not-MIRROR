'use client';

import React, { useState, useEffect } from 'react';
import { X, Play, Plus, Check, Star, Film, Clock, Calendar, Users, Tv } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { useWatchlist } from '@/context/WatchlistContext';
import { getMediaDetails } from '@/lib/tmdb';
import { motion } from 'framer-motion';

interface DetailModalProps {
  media: MediaItem | null;
  onClose: () => void;
  onPlay: (media: MediaItem, season?: number, episode?: number) => void;
  onOpenTrailer: (trailerUrl?: string) => void;
}

export default function DetailModal({
  media: initialMedia,
  onClose,
  onPlay,
  onOpenTrailer
}: DetailModalProps) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const [media, setMedia] = useState<MediaItem | null>(initialMedia);
  const [selectedSeasonNum, setSelectedSeasonNum] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialMedia) {
      setMedia(initialMedia);
      if (initialMedia.tmdbId && (!initialMedia.cast || initialMedia.cast.length === 0)) {
        setLoading(true);
        getMediaDetails(initialMedia).then((detailed) => {
          setMedia(detailed);
          setLoading(false);
        });
      }
    }
  }, [initialMedia]);

  if (!media) return null;

  const isSaved = isInWatchlist(media.id);
  const currentSeason = media.seasons?.find((s) => s.seasonNumber === selectedSeasonNum) || media.seasons?.[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      {/* Modal Card Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl bg-[#181818] border border-white/10 rounded-2xl overflow-hidden shadow-2xl my-8 text-white"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/70 text-gray-300 hover:text-white hover:bg-black border border-white/20 transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Hero Banner Section inside Modal */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden bg-black">
          <img
            src={media.backdropPath}
            alt={media.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />

          {/* Media Info Overlay inside Header */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 z-20">
            <div className="space-y-2 max-w-xl">
              <span className="text-[#E50914] font-extrabold text-xs tracking-widest uppercase bg-[#E50914]/20 px-2.5 py-1 rounded border border-[#E50914]/30 inline-block">
                NOTmirrorrs {media.type.toUpperCase()}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight drop-shadow-lg">
                {media.title}
              </h2>
              {media.tagline && (
                <p className="text-xs sm:text-sm text-gray-300 italic font-medium">
                  &quot;{media.tagline}&quot;
                </p>
              )}
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => onPlay(media, selectedSeasonNum, 1)}
                className="flex items-center space-x-2 bg-[#E50914] hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg shadow-xl glow-red transition-all transform hover:scale-105 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Play</span>
              </button>

              <button
                onClick={() => toggleWatchlist(media)}
                className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#E50914] border-[#E50914] text-white'
                    : 'bg-black/60 border-white/20 text-white hover:bg-white/20'
                }`}
                title={isSaved ? 'Remove from My List' : 'Add to My List'}
              >
                {isSaved ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>

              <button
                onClick={() => onOpenTrailer(media.trailerUrl)}
                className="p-3 rounded-lg bg-black/60 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
                title="Watch Trailer"
              >
                <Film className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Modal Main Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Metadata Grid (Rating, Year, Match %, Genres) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-white/10 pb-6">
            <div className="md:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                <span className="text-emerald-400 font-bold">{media.matchPercentage}% Match</span>
                <div className="flex items-center space-x-1 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{media.rating}</span>
                </div>
                <span className="text-gray-300 border border-gray-600 px-2 py-0.5 rounded text-xs">
                  {media.ageRating}
                </span>
                <span className="text-gray-300 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>{media.releaseYear}</span>
                </span>
                <span className="text-gray-300 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  <span>{media.duration || `${media.seasonsCount || 1} Season(s)`}</span>
                </span>
                <span className="bg-white/10 text-gray-200 px-2 py-0.5 rounded text-xs font-mono">
                  HD 4K ULTRA
                </span>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {media.overview}
              </p>
            </div>

            {/* Side Details (Cast, Genres, Language) */}
            <div className="space-y-3 text-sm border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
              <div>
                <span className="text-gray-400 font-medium block">Cast:</span>
                <p className="text-gray-200">
                  {media.cast && media.cast.length > 0
                    ? media.cast.map((c) => c.name).join(', ')
                    : 'Popular Ensemble Cast'}
                </p>
              </div>
              <div>
                <span className="text-gray-400 font-medium block">Genres:</span>
                <p className="text-gray-200">{media.genres.join(', ')}</p>
              </div>
              <div>
                <span className="text-gray-400 font-medium block">Audio / Language:</span>
                <p className="text-gray-200">{media.language || 'English, Original Audio'}</p>
              </div>
            </div>
          </div>

          {/* Episode Picker Section (For Web Series & Anime) */}
          {(media.type === 'tv' || media.type === 'anime') && (
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2">
                  <Tv className="w-5 h-5 text-[#E50914]" />
                  <h3 className="text-lg font-bold text-white">Episodes</h3>
                </div>

                {/* Season Dropdown Selector */}
                {media.seasons && media.seasons.length > 1 && (
                  <div className="relative">
                    <select
                      value={selectedSeasonNum}
                      onChange={(e) => setSelectedSeasonNum(Number(e.target.value))}
                      className="bg-zinc-900 text-white text-sm font-semibold border border-white/20 rounded-lg px-4 py-2 focus:outline-none focus:border-[#E50914] cursor-pointer"
                    >
                      {media.seasons.map((s) => (
                        <option key={s.seasonNumber} value={s.seasonNumber}>
                          {s.title} ({s.episodesCount} Episodes)
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Episode Grid List */}
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {(currentSeason?.episodes || Array.from({ length: 10 }).map((_, i) => ({
                  episodeNumber: i + 1,
                  seasonNumber: selectedSeasonNum,
                  title: `Episode ${i + 1}`,
                  overview: `Season ${selectedSeasonNum} Episode ${i + 1}`,
                  duration: '45m',
                  thumbnail: undefined
                }))).map((ep) => (
                  <div
                    key={ep.episodeNumber}
                    onClick={() => onPlay(media, selectedSeasonNum, ep.episodeNumber)}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#E50914]/40 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative w-28 h-16 rounded-lg overflow-hidden bg-zinc-800 flex-shrink-0">
                        <img
                          src={ep.thumbnail || media.backdropPath}
                          alt={ep.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-6 h-6 text-white fill-current" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm font-bold text-white group-hover:text-[#E50914] transition-colors">
                          {ep.title}
                        </p>
                        <p className="text-xs text-gray-400 line-clamp-1 max-w-md">
                          {ep.overview || media.overview}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 text-xs text-gray-400 font-semibold flex-shrink-0">
                      <span>{ep.duration || '45m'}</span>
                      <div className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#E50914] text-white flex items-center justify-center transition-colors">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cast Cards Section */}
          {media.cast && media.cast.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <Users className="w-4 h-4 text-[#E50914]" />
                <span>Featured Cast</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {media.cast.map((actor) => (
                  <div key={actor.name} className="p-2.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-center">
                    {actor.profilePath ? (
                      <img
                        src={actor.profilePath}
                        alt={actor.name}
                        className="w-16 h-16 rounded-full mx-auto object-cover border border-white/20 shadow-md"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full mx-auto bg-zinc-800 flex items-center justify-center text-xs font-bold text-gray-400">
                        {actor.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-white line-clamp-1">{actor.name}</p>
                      <p className="text-[10px] text-gray-400 line-clamp-1">{actor.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
