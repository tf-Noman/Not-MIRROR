'use client';

import React, { useState, useEffect } from 'react';
import { Play, Plus, Check, Info, Film, Star, Sparkles } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { useWatchlist } from '@/context/WatchlistContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroBannerProps {
  featuredItems: MediaItem[];
  onSelectMedia: (media: MediaItem) => void;
  onPlayMedia: (media: MediaItem) => void;
  onOpenTrailer: (trailerUrl?: string) => void;
}

export default function HeroBanner({
  featuredItems,
  onSelectMedia,
  onPlayMedia,
  onOpenTrailer
}: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  // Auto rotate banner every 8 seconds
  useEffect(() => {
    if (!featuredItems || featuredItems.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredItems.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [featuredItems]);

  if (!featuredItems || featuredItems.length === 0) return null;

  const activeItem = featuredItems[currentIndex];
  const isSaved = isInWatchlist(activeItem.id);

  return (
    <div className="relative w-full h-[75vh] sm:h-[85vh] lg:h-[90vh] overflow-hidden bg-black select-none">
      {/* Background Image Banner with Fade Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={activeItem.backdropPath}
            alt={activeItem.title}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Vignette Gradient Masks */}
      <div className="absolute inset-0 hero-vignette z-10" />
      <div className="absolute inset-0 hero-vignette-side z-10 hidden sm:block" />

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16 sm:pt-24">
          <div className="max-w-2xl space-y-4 sm:space-y-6">
            {/* NOTmirrorrs Original Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#E50914] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg glow-red">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NOTmirrorrs Spotlight</span>
            </div>

            {/* Title */}
            <motion.h1
              key={`title-${activeItem.id}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none drop-shadow-2xl"
            >
              {activeItem.title}
            </motion.h1>

            {/* Badges & Rating */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold">
              <span className="text-emerald-400 font-bold text-base">{activeItem.matchPercentage}% Match</span>
              <div className="flex items-center space-x-1 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{activeItem.rating} Score</span>
              </div>
              <span className="text-gray-300 border border-gray-600 px-2 py-0.5 rounded">
                {activeItem.ageRating}
              </span>
              <span className="text-gray-300">{activeItem.releaseYear}</span>
              <span className="text-gray-300">
                {activeItem.duration || (activeItem.seasonsCount ? `${activeItem.seasonsCount} Season${activeItem.seasonsCount > 1 ? 's' : ''}` : '')}
              </span>
            </div>

            {/* Synopsis */}
            <motion.p
              key={`overview-${activeItem.id}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-300 text-sm sm:text-base lg:text-lg line-clamp-3 leading-relaxed drop-shadow"
            >
              {activeItem.overview}
            </motion.p>

            {/* Genres Tag Cloud */}
            <div className="flex flex-wrap gap-2 pt-1">
              {activeItem.genres.map((g) => (
                <span
                  key={g}
                  className="bg-white/10 text-gray-200 text-xs px-2.5 py-1 rounded-md backdrop-blur-md border border-white/10"
                >
                  {g}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                onClick={() => onPlayMedia(activeItem)}
                className="flex items-center space-x-2 bg-[#E50914] hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg shadow-xl glow-red transition-all duration-200 transform hover:scale-105"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Stream Now</span>
              </button>

              <button
                onClick={() => onOpenTrailer(activeItem.trailerUrl)}
                className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white font-semibold px-5 py-3 rounded-lg backdrop-blur-md border border-white/20 transition-all duration-200"
              >
                <Film className="w-5 h-5" />
                <span>Trailer</span>
              </button>

              <button
                onClick={() => toggleWatchlist(activeItem)}
                className={`p-3 rounded-lg border transition-all duration-200 ${
                  isSaved
                    ? 'bg-[#E50914] border-[#E50914] text-white'
                    : 'bg-black/40 border-white/30 text-white hover:bg-white/20'
                }`}
                title={isSaved ? 'Remove from My List' : 'Add to My List'}
              >
                {isSaved ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>

              <button
                onClick={() => onSelectMedia(activeItem)}
                className="p-3 rounded-lg bg-black/40 border border-white/30 text-white hover:bg-white/20 transition-all duration-200"
                title="More Info"
              >
                <Info className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Navigation Indicators (Dots) */}
      <div className="absolute bottom-6 right-6 sm:right-12 z-30 flex items-center space-x-2">
        {featuredItems.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-[#E50914] glow-red' : 'w-2 bg-white/40 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
