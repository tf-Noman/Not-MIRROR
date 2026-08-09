'use client';

import React from 'react';
import { X } from 'lucide-react';
import { getTrailerEmbedUrl } from '@/lib/stream';

interface TrailerModalProps {
  trailerUrl?: string;
  onClose: () => void;
}

export default function TrailerModal({ trailerUrl, onClose }: TrailerModalProps) {
  if (!trailerUrl) return null;

  const embedUrl = getTrailerEmbedUrl(trailerUrl);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/20">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/70 text-gray-300 hover:text-white hover:bg-[#E50914] border border-white/20 transition-all shadow-xl"
          aria-label="Close trailer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Video Frame */}
        <iframe
          src={embedUrl}
          title="Official Trailer"
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
