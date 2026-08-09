'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Bell, User, Menu, X, Bookmark, Film, Tv, Sparkles, Home } from 'lucide-react';
import { useWatchlist } from '@/context/WatchlistContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { watchlist } = useWatchlist();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Movies', href: '/movies', icon: Film },
    { label: 'Web Series', href: '/tv', icon: Tv },
    { label: 'Anime Hub', href: '/anime', icon: Sparkles },
    { label: 'My List', href: '/my-list', icon: Bookmark, badge: watchlist.length }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass-header py-3 shadow-2xl border-b border-white/5' : 'bg-gradient-to-b from-black/90 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Main Nav */}
        <div className="flex items-center space-x-8">
          <Link href="/" className="group flex items-center space-x-1.5 focus:outline-none">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-[#E50914] group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_12px_rgba(229,9,20,0.6)]">
              NOT<span className="text-white">mirrorrs</span>
            </span>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-200 flex items-center space-x-1.5 ${
                    isActive ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="bg-[#E50914] text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full animate-pulse" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Action Items */}
        <div className="flex items-center space-x-4">
          {/* Search Input / Button */}
          <div className="relative">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <div className="relative flex items-center bg-black/80 border border-white/20 rounded-full px-3 py-1.5 focus-within:border-[#E50914] transition-all w-48 sm:w-64">
                  <Search className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search titles, genres..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="text-gray-400 hover:text-white ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-gray-300 hover:text-white transition-colors hover:bg-white/10 rounded-full"
                aria-label="Open search"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Notifications Icon */}
          <button className="relative p-2 text-gray-300 hover:text-white transition-colors hover:bg-white/10 rounded-full hidden sm:block">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E50914] rounded-full animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E50914] rounded-full" />
          </button>

          {/* User Profile Avatar */}
          <div className="relative group cursor-pointer">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-red-600 to-red-900 flex items-center justify-center text-white font-bold text-sm border border-white/20 shadow-md group-hover:border-[#E50914] transition-all">
              <User className="w-4 h-4" />
            </div>

            {/* User Menu Dropdown */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900/95 border border-white/10 rounded-lg shadow-2xl py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50">
              <div className="px-4 py-2 border-b border-white/10">
                <p className="text-xs text-gray-400">Signed in as</p>
                <p className="text-sm font-semibold text-white truncate">streamer@notmirrorrs.com</p>
              </div>
              <Link
                href="/my-list"
                className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-white/10 hover:text-white"
              >
                <Bookmark className="w-4 h-4 mr-2 text-[#E50914]" />
                My Watchlist ({watchlist.length})
              </Link>
              <div className="border-t border-white/10 my-1" />
              <button
                onClick={() => alert('NOTmirrorrs Premium Account active!')}
                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/10"
              >
                Account Settings
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-300 hover:text-white md:hidden focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-modal border-b border-white/10 px-4 pt-4 pb-6 space-y-3 mt-2 animate-fadeIn">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive ? 'bg-[#E50914] text-white font-bold' : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </div>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
