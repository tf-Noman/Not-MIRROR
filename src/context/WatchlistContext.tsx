'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MediaItem, WatchProgress } from '@/lib/types';

interface WatchlistContextType {
  watchlist: MediaItem[];
  watchHistory: Record<string, WatchProgress>;
  addToWatchlist: (media: MediaItem) => void;
  removeFromWatchlist: (mediaId: string) => void;
  toggleWatchlist: (media: MediaItem) => void;
  isInWatchlist: (mediaId: string) => boolean;
  updateProgress: (mediaId: string, type: any, season: number, episode: number, progressPercent: number) => void;
  getProgress: (mediaId: string) => WatchProgress | undefined;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [watchlist, setWatchlist] = useState<MediaItem[]>([]);
  const [watchHistory, setWatchHistory] = useState<Record<string, WatchProgress>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const savedList = localStorage.getItem('notmirrorrs_watchlist');
      const savedHistory = localStorage.getItem('notmirrorrs_watch_history');
      if (savedList) setWatchlist(JSON.parse(savedList));
      if (savedHistory) setWatchHistory(JSON.parse(savedHistory));
    } catch (e) {
      console.error('Error loading watchlist from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('notmirrorrs_watchlist', JSON.stringify(watchlist));
    } catch (e) {
      console.error('Error saving watchlist', e);
    }
  }, [watchlist, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('notmirrorrs_watch_history', JSON.stringify(watchHistory));
    } catch (e) {
      console.error('Error saving watch history', e);
    }
  }, [watchHistory, isLoaded]);

  const addToWatchlist = (media: MediaItem) => {
    setWatchlist((prev) => {
      if (prev.some((item) => item.id === media.id)) return prev;
      return [media, ...prev];
    });
  };

  const removeFromWatchlist = (mediaId: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== mediaId));
  };

  const toggleWatchlist = (media: MediaItem) => {
    if (isInWatchlist(media.id)) {
      removeFromWatchlist(media.id);
    } else {
      addToWatchlist(media);
    }
  };

  const isInWatchlist = (mediaId: string) => {
    return watchlist.some((item) => item.id === mediaId);
  };

  const updateProgress = (
    mediaId: string,
    type: any,
    season: number,
    episode: number,
    progressPercent: number
  ) => {
    setWatchHistory((prev) => ({
      ...prev,
      [mediaId]: {
        mediaId,
        type,
        season,
        episode,
        progressPercent,
        updatedAt: new Date().toISOString()
      }
    }));
  };

  const getProgress = (mediaId: string) => {
    return watchHistory[mediaId];
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        watchHistory,
        addToWatchlist,
        removeFromWatchlist,
        toggleWatchlist,
        isInWatchlist,
        updateProgress,
        getProgress
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
}
