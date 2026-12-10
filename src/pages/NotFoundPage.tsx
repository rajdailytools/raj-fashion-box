import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSEO } from '../utils/seo';

export function NotFoundPage() {
  const { setSearchOpen } = useApp();

  useSEO({
    title: 'Page Not Found (404) — RajFashionBox',
    description: 'The page you requested could not be found on RajFashionBox. Explore our 18 free fashion tools or 30 style guides.',
    path: '/404',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <p className="font-mono text-sm font-bold text-[#C6A15B]">404</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
        This fashion page could not be found.
      </h1>
      <p className="text-sm sm:text-base text-[#29202A]/70 dark:text-[#FAF7F2]/70">
        The link may have moved or been mistyped. Return to the homepage or search all 18 fashion tools directly.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
        >
          <Search className="w-4 h-4" />
          Search Tools
        </button>
      </div>
    </div>
  );
}
