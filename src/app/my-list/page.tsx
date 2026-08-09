'use client';

import React, { useState } from 'react';
import { useWatchlist } from '@/context/WatchlistContext';
import MediaCard from '@/components/MediaCard';
import DetailModal from '@/components/DetailModal';
import StreamPlayerModal from '@/components/StreamPlayerModal';
import TrailerModal from '@/components/TrailerModal';
import { Bookmark, Clock, Play, Trash2, Sparkles } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import Link from 'next/link';

export default function MyListPage() {
  const { watchlist, watchHistory, removeFromWatchlist } = useWatchlist();
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [playingMedia, setPlayingMedia] = useState<MediaItem | null>(null);
  const [trailerUrl, setTrailerUrl] = useState<string | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<'watchlist' | 'history'>('watchlist');

  const historyKeys = Object.keys(watchHistory);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-[#E50914] font-bold text-sm">
            <Bookmark className="w-5 h-5" />
            <span>MY NOTmirrorrs LIBRARY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Bookmarked & Watch Progress
          </h1>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-2 bg-zinc-900 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('watchlist')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'watchlist' ? 'bg-[#E50914] text-white shadow-md' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>My List ({watchlist.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'history' ? 'bg-[#E50914] text-white shadow-md' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Continue Watching ({historyKeys.length})</span>
          </button>
        </div>
      </div>

      {/* Watchlist Tab Content */}
      {activeTab === 'watchlist' && (
        <>
          {watchlist.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {watchlist.map((item) => (
                <div key={item.id} className="relative group">
                  <MediaCard
                    media={item}
                    onSelect={(m) => setSelectedMedia(m)}
                    onPlay={(m) => setPlayingMedia(m)}
                  />
                  <button
                    onClick={() => removeFromWatchlist(item.id)}
                    className="absolute top-2 right-2 z-30 p-2 rounded-full bg-black/80 text-gray-300 hover:text-white hover:bg-red-700 transition-colors opacity-0 group-hover:opacity-100 shadow-xl"
                    title="Remove from My List"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-[#E50914]">
                <Bookmark className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Your List is Empty</h3>
              <p className="text-sm text-gray-400">
                Bookmark your favorite movies, web series, and anime to easily resume watching anytime.
              </p>
              <Link
                href="/"
                className="inline-flex items-center space-x-2 bg-[#E50914] text-white font-bold px-6 py-3 rounded-lg shadow-xl glow-red hover:bg-red-700 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Trending Now</span>
              </Link>
            </div>
          )}
        </>
      )}

      {/* History Tab Content */}
      {activeTab === 'history' && (
        <>
          {historyKeys.length > 0 ? (
            <div className="space-y-4">
              {historyKeys.map((key) => {
                const item = watchHistory[key];
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-white/10 hover:border-[#E50914]/50 transition-all"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-[#E50914]/20 text-[#E50914] flex items-center justify-center font-bold text-sm">
                        <Play className="w-5 h-5 fill-current" />
                      </div>
                      <div>
                        <p className="text-base font-bold text-white">Media ID: {item.mediaId}</p>
                        <p className="text-xs text-gray-400">
                          Season {item.season} • Episode {item.episode} • Updated{' '}
                          {new Date(item.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-800 rounded-full h-2 overflow-hidden hidden sm:block">
                        <div
                          className="bg-[#E50914] h-full"
                          style={{ width: `${item.progressPercent}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 font-bold">{item.progressPercent}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24 space-y-4 max-w-md mx-auto">
              <Clock className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-xl font-bold text-white">No Watch History Yet</h3>
              <p className="text-sm text-gray-400">Start streaming any movie or episode to automatically track your watch progress.</p>
            </div>
          )}
        </>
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
