'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import MediaCard from './MediaCard';

interface ContentRowProps {
  title: string;
  items: MediaItem[];
  onSelectMedia: (media: MediaItem) => void;
  onPlayMedia: (media: MediaItem) => void;
  isTop10?: boolean;
}

export default function ContentRow({
  title,
  items,
  onSelectMedia,
  onPlayMedia,
  isTop10 = false
}: ContentRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3 py-4 relative group">
      {/* Category Row Title */}
      <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
          <span>{title}</span>
          <span className="text-[#E50914] text-xs font-semibold px-2 py-0.5 rounded-full bg-[#E50914]/10 border border-[#E50914]/20">
            {items.length} Titles
          </span>
        </h2>
      </div>

      {/* Row Container & Navigation Controls */}
      <div className="relative px-4 sm:px-6 lg:px-8">
        {/* Left Arrow Button */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-1 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/70 hover:bg-[#E50914] text-white border border-white/10 shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 hidden sm:block"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Horizontal Carousel */}
        <div
          ref={rowRef}
          className="flex items-center space-x-4 overflow-x-auto no-scrollbar py-2 scroll-smooth"
        >
          {items.map((item, index) => (
            <MediaCard
              key={item.id}
              media={item}
              rank={isTop10 ? index + 1 : undefined}
              onSelect={onSelectMedia}
              onPlay={onPlayMedia}
            />
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-1 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/70 hover:bg-[#E50914] text-white border border-white/10 shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 hidden sm:block"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
