import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { FASHION_TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { ToolCard } from '../components/ToolCard';
import { useApp } from '../context/AppContext';
import { useSEO } from '../utils/seo';

export function ToolsDirectoryPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCat, setSelectedCat] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const { bookmarks } = useApp();

  useSEO({
    title: 'All 18 Free Online Fashion Tools — RajFashionBox',
    description:
      'Browse all 18 free browser-based fashion calculators, international size converters, colour matching tools, wardrobe organizers, and budget planners.',
    path: '/tools',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FASHION_TOOLS.filter((tool) => {
      if (selectedCat !== 'all' && tool.categoryId !== selectedCat) return false;
      if (savedOnly && !bookmarks.includes(tool.slug)) return false;
      if (
        q &&
        !`${tool.name} ${tool.shortDesc} ${tool.keywords.join(' ')}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, selectedCat, savedOnly, bookmarks]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
          Complete Suite
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">All 18 Fashion &amp; Style Tools</h1>
        <p className="text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72">
          Search and filter every free browser-based size calculator, colour matcher, wardrobe organizer, sewing converter, and budget planner.
        </p>
      </header>

      {/* Search & Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#29202A]/45 dark:text-[#FAF7F2]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name or keyword..."
            className="w-full h-11 pl-10 pr-4 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/12 dark:border-white/12 focus:outline-none focus:border-[#C6A15B]"
          />
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`inline-flex items-center justify-center gap-2 px-4 h-11 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            savedOnly
              ? 'bg-[#35152D] text-[#FAF7F2] border-[#35152D] dark:bg-[#C6A15B] dark:text-[#17111A] dark:border-[#C6A15B]'
              : 'bg-white dark:bg-[#211826] border-[#29202A]/12 dark:border-white/12'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`} />
          Saved Tools ({bookmarks.length})
        </button>
      </div>

      {/* Interactive Category Filter Bar */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCat('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            selectedCat === 'all'
              ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
              : 'bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-[#29202A]/75 dark:text-[#FAF7F2]/75'
          }`}
        >
          All Categories ({FASHION_TOOLS.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCat(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCat === cat.id
                ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                : 'bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-[#29202A]/75 dark:text-[#FAF7F2]/75'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Tool Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-center space-y-3">
          <p className="text-sm font-semibold">No fashion tools match your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCat('all');
              setSavedOnly(false);
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
