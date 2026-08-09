'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert, Crown, Sparkles, Code, Heart } from 'lucide-react';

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

          <div className="flex flex-wrap gap-4 text-gray-300 text-xs font-medium">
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

        {/* Creator Greatness Spotlight Banner - NOMAN SHEIKH */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-950/60 via-zinc-900 to-amber-950/40 border border-[#E50914]/30 p-6 shadow-2xl space-y-3">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2 text-amber-400 font-black text-sm tracking-wider uppercase">
              <Crown className="w-5 h-5 text-amber-400 fill-amber-400/20" />
              <span>PLATFORM ARCHITECT & CREATOR</span>
            </div>
            <div className="flex items-center space-x-2 bg-amber-500/20 text-amber-300 text-[11px] font-extrabold px-3 py-1 rounded-full border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Master Mind Edition</span>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Crafted with Greatness by <span className="text-[#E50914] underline decoration-amber-400 decoration-2 underline-offset-4">NOMAN SHEIKH</span>
          </h3>

          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-4xl italic">
            &quot;Architected and brought to life by the visionary pioneer <strong className="text-white not-italic font-bold">NOMAN SHEIKH</strong> — blending cutting-edge engineering, unmatched aesthetic perfection, and relentless innovation to redefine the ultimate cinematic streaming experience.&quot;
          </p>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-400 font-semibold pt-1">
            <span className="flex items-center space-x-1.5 text-gray-300">
              <Code className="w-4 h-4 text-[#E50914]" />
              <span>Lead Developer & Architect</span>
            </span>
            <span className="text-gray-600">•</span>
            <span className="flex items-center space-x-1 text-amber-400">
              <Sparkles className="w-4 h-4" />
              <span>Visionary Creator</span>
            </span>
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
          <p>© {new Date().getFullYear()} NOTmirrorrs Streaming Catalog. Created & Maintained by <span className="text-white font-bold">NOMAN SHEIKH</span>.</p>
          <p className="font-mono text-[10px]">Embedded 3rd Party Player Integration</p>
        </div>
      </div>
    </footer>
  );
}
