'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, RefreshCw, Tv, Layers, Server, X } from 'lucide-react';
import { MediaItem, Episode } from '@/lib/types';
import { getStreamUrl, STREAM_SERVERS, StreamServer } from '@/lib/stream';
import { getSeasonEpisodes } from '@/lib/tmdb';
import { useWatchlist } from '@/context/WatchlistContext';

interface StreamPlayerModalProps {
  media: MediaItem | null;
  initialSeason?: number;
  initialEpisode?: number;
  onClose: () => void;
}

export default function StreamPlayerModal({
  media,
  initialSeason = 1,
  initialEpisode = 1,
  onClose
}: StreamPlayerModalProps) {
  const [season, setSeason] = useState(initialSeason);
  const [episode, setEpisode] = useState(initialEpisode);
  const [server, setServer] = useState<StreamServer>('streamrip');
  const [isEpisodeDrawerOpen, setIsEpisodeDrawerOpen] = useState(false);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState(false);
  const [key, setKey] = useState(0); // Key to force reload iframe if needed

  const { updateProgress } = useWatchlist();

  useEffect(() => {
    if (!media) return;
    if (media.type === 'tv' || media.type === 'anime') {
      const existingSeason = media.seasons?.find((s) => s.seasonNumber === season);
      if (existingSeason && existingSeason.episodes && existingSeason.episodes.length > 0) {
        setEpisodes(existingSeason.episodes);
      } else if (media.tmdbId) {
        setLoadingEpisodes(true);
        getSeasonEpisodes(media.tmdbId, season).then((eps) => {
          setEpisodes(eps);
          setLoadingEpisodes(false);
        });
      } else {
        setEpisodes(
          Array.from({ length: 12 }).map((_, i) => ({
            episodeNumber: i + 1,
            seasonNumber: season,
            title: `Episode ${i + 1}`,
            overview: `Season ${season} Episode ${i + 1}`,
            duration: '45m'
          }))
        );
      }
    }
  }, [media, season]);

  if (!media) return null;

  const streamUrl = getStreamUrl(media, season, episode, server);
  const seasonsCount = media.seasonsCount || media.seasons?.length || 1;

  const handleSelectEpisode = (sNum: number, epNum: number) => {
    setSeason(sNum);
    setEpisode(epNum);
    setIsEpisodeDrawerOpen(false);
    updateProgress(media.id, media.type, sNum, epNum, 50);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between overflow-hidden animate-fadeIn">
      {/* Top Floating Control Bar */}
      <div className="absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/95 via-black/70 to-transparent p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
        <div className="flex items-center space-x-4">
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/60 hover:bg-[#E50914] text-white border border-white/20 transition-all shadow-xl"
            aria-label="Back to browse"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-[#E50914] text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                {media.type}
              </span>
              <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight line-clamp-1">
                {media.title}
              </h2>
            </div>

            {(media.type === 'tv' || media.type === 'anime') && (
              <p className="text-xs text-gray-300 font-medium">
                Season {season} • Episode {episode}
              </p>
            )}
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Server Switcher Dropdown */}
          <div className="relative flex items-center space-x-1.5 bg-black/70 border border-white/20 rounded-lg px-2.5 py-1.5 text-xs text-white">
            <Server className="w-4 h-4 text-[#E50914]" />
            <select
              value={server}
              onChange={(e) => setServer(e.target.value as StreamServer)}
              className="bg-transparent text-white font-bold focus:outline-none cursor-pointer text-xs"
            >
              {STREAM_SERVERS.map((srv) => (
                <option key={srv.id} value={srv.id} className="bg-zinc-900 text-white">
                  {srv.name}
                </option>
              ))}
            </select>
          </div>

          {(media.type === 'tv' || media.type === 'anime') && (
            <button
              onClick={() => setIsEpisodeDrawerOpen(!isEpisodeDrawerOpen)}
              className="flex items-center space-x-2 bg-white/10 hover:bg-[#E50914] text-white px-3 sm:px-4 py-2 rounded-lg backdrop-blur-md border border-white/20 transition-all text-xs font-bold"
            >
              <Tv className="w-4 h-4" />
              <span className="hidden sm:inline">Episodes</span>
            </button>
          )}

          <button
            onClick={() => setKey((prev) => prev + 1)}
            className="p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/20 transition-colors"
            title="Reload Stream Server"
          >
            <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={onClose}
            className="p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/20 transition-colors"
            title="Exit Player"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Main Stream Iframe Container */}
      <div className="relative w-full h-full bg-black flex items-center justify-center">
        <iframe
          key={`${streamUrl}-${key}`}
          src={streamUrl}
          className="w-full h-full border-0"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
        {/* Bottom Floating Disclaimer Badge */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] text-gray-400 pointer-events-none hidden sm:block">
          NOTmirrorrs does not host any media files. Content embedded from non-affiliated 3rd party providers.
        </div>
      </div>

      {/* Slide-out Episode Drawer (For TV & Anime) */}
      {isEpisodeDrawerOpen && (
        <div className="absolute right-0 top-0 bottom-0 z-50 w-80 sm:w-96 bg-[#181818]/95 backdrop-blur-xl border-l border-white/10 p-6 overflow-y-auto space-y-6 animate-slideLeft">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Layers className="w-5 h-5 text-[#E50914]" />
              <span>Select Episode</span>
            </h3>
            <button
              onClick={() => setIsEpisodeDrawerOpen(false)}
              className="p-1.5 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Season Selector inside Drawer */}
          {seasonsCount > 1 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400">Season</label>
              <select
                value={season}
                onChange={(e) => {
                  setSeason(Number(e.target.value));
                  setEpisode(1);
                }}
                className="w-full bg-zinc-900 text-white text-sm font-semibold border border-white/20 rounded-lg p-2.5 focus:outline-none focus:border-[#E50914]"
              >
                {Array.from({ length: seasonsCount }).map((_, idx) => (
                  <option key={idx + 1} value={idx + 1}>
                    Season {idx + 1}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Episode List */}
          <div className="space-y-2">
            {loadingEpisodes ? (
              <div className="py-12 text-center text-xs font-bold text-gray-400">
                Loading TMDB Episodes...
              </div>
            ) : (
              episodes.map((ep) => {
                const isCurrent = ep.episodeNumber === episode;
                return (
                  <div
                    key={ep.episodeNumber}
                    onClick={() => handleSelectEpisode(season, ep.episodeNumber)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#E50914] border-[#E50914] text-white font-bold'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm line-clamp-1">
                        Ep {ep.episodeNumber}: {ep.title}
                      </p>
                      <span className="text-xs opacity-75">{ep.duration || '45m'}</span>
                    </div>
                    {ep.overview && (
                      <p className="text-xs opacity-75 mt-1 line-clamp-2">{ep.overview}</p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
