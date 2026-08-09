'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0b] border-t border-white/10 text-gray-400 text-xs py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Brand Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Link href="/" className="text-2xl font-extrabold text-[#E50914] tracking-tighter">
              NOT<span className="text-white">mirrorrs</span>
            </Link>
            <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded text-gray-300 font-semibold border border-white/10">
              TMDB Live Indexing Enabled
            </span>
          </div>

          <div className="flex flex-wrap gap-4 text-gray-300 text-xs">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/movies" className="hover:text-white transition-colors">
              Movies
            </Link>
            <Link href="/tv" className="hover:text-white transition-colors">
              Web Series
            </Link>
            <Link href="/anime" className="hover:text-white transition-colors">
              Anime
            </Link>
            <Link href="/search" className="hover:text-white transition-colors">
              Search
            </Link>
          </div>
        </div>

        {/* DMCA & Legal Disclaimer Box */}
        <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>DISCLAIMER & LEGAL NOTICE</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            NOTmirrorrs does not host, store, stream, or upload any video files on its servers. All movies, TV series, anime, and media content presented on this website are linked to and embedded from non-affiliated 3rd party video services and public media hosts. NOTmirrorrs does not claim or reserve copyright ownership over any streaming content. All trademarks, logos, posters, and metadata belong to their respective owners.
          </p>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[11px]">
          <p>© {new Date().getFullYear()} NOTmirrorrs Streaming Catalog. All rights reserved.</p>
          <p className="font-mono text-[10px]">Embedded 3rd Party Player Integration</p>
        </div>
      </div>
    </footer>
  );
}
