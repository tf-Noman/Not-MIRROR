'use client';

import React from 'react';
import Image from 'next/image';
import { Play, Plus, Check, Info, Star } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { useWatchlist } from '@/context/WatchlistContext';
import { motion } from 'framer-motion';

interface MediaCardProps {
  media: MediaItem;
  onSelect: (media: MediaItem) => void;
  onPlay: (media: MediaItem) => void;
  rank?: number;
}

export default function MediaCard({ media, onSelect, onPlay, rank }: MediaCardProps) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const isSaved = isInWatchlist(media.id);

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative flex-shrink-0 w-44 sm:w-56 md:w-64 bg-[#181818] rounded-xl overflow-hidden shadow-lg border border-white/5 hover:border-[#E50914]/50 cursor-pointer select-none"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/9] sm:aspect-[16/9.5] w-full overflow-hidden bg-zinc-900">
        <img
          src={media.backdropPath || media.posterPath}
          alt={media.title}
          className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
          loading="lazy"
        />

        {/* Top 10 Rank Badge */}
        {rank !== undefined && (
          <div className="absolute top-2 left-2 z-10 bg-[#E50914] text-white font-extrabold text-xs px-2 py-0.5 rounded shadow-md uppercase tracking-wider">
            Top 10 #{rank}
          </div>
        )}

        {/* Type Badge (Movie / Web Series / Anime) */}
        <div className="absolute top-2 right-2 z-10 bg-black/60 backdrop-blur-md text-gray-200 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
          {media.type === 'tv' ? 'Series' : media.type}
        </div>

        {/* Play Overlay Button on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlay(media);
            }}
            className="w-12 h-12 rounded-full bg-[#E50914] hover:bg-red-700 text-white flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-200 glow-red"
            aria-label={`Play ${media.title}`}
          >
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </button>
        </div>
      </div>

      {/* Card Info Details */}
      <div className="p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold text-white truncate max-w-[75%]" title={media.title}>
            {media.title}
          </h3>
          <div className="flex items-center space-x-1 text-amber-400 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{media.rating}</span>
          </div>
        </div>

        {/* Key Metrics (Match %, Age, Duration/Seasons) */}
        <div className="flex items-center space-x-2 text-xs font-medium">
          <span className="text-emerald-400 font-bold">{media.matchPercentage}% Match</span>
          <span className="text-gray-400 border border-gray-600 px-1 py-0.2 text-[10px] rounded">
            {media.ageRating}
          </span>
          <span className="text-gray-400 truncate">
            {media.duration || (media.seasonsCount ? `${media.seasonsCount} Season${media.seasonsCount > 1 ? 's' : ''}` : '')}
          </span>
        </div>

        {/* Genres */}
        <div className="flex flex-wrap gap-1 pt-1">
          {media.genres.slice(0, 2).map((genre) => (
            <span key={genre} className="text-[10px] text-gray-300 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              {genre}
            </span>
          ))}
        </div>

        {/* Hover Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10 opacity-90">
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlay(media);
              }}
              className="p-1.5 rounded-full bg-white/10 hover:bg-[#E50914] text-white transition-colors"
              title="Play Now"
            >
              <Play className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWatchlist(media);
              }}
              className={`p-1.5 rounded-full transition-colors ${
                isSaved ? 'bg-[#E50914] text-white' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title={isSaved ? 'Remove from My List' : 'Add to My List'}
            >
              {isSaved ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          </div>

          <button
            onClick={() => onSelect(media)}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="More Info"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
