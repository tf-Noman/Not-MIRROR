import type { Metadata } from 'next';
import './globals.css';
import { WatchlistProvider } from '@/context/WatchlistContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'NOTmirrorrs - Watch Movies, Web Series & Anime Online',
  description: 'Stream unlimited movies, web series, top 10 shows, and anime in HD with NOTmirrorrs.',
  keywords: ['NOTmirrorrs', 'Movie Streaming', 'Web Series', 'Anime', 'NOTmirrorrs Clone', 'Netflix Clone', 'StreamRip'],
  openGraph: {
    title: 'NOTmirrorrs - Ultimate Streaming Platform',
    description: 'Unlimited Movies, Web Series, and Anime streaming.',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#141414] text-white min-h-screen flex flex-col font-sans antialiased selection:bg-[#E50914] selection:text-white">
        <WatchlistProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </WatchlistProvider>
        <Analytics />
      </body>
    </html>
  );
}
