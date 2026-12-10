import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { ARTICLE_CATEGORIES, ARTICLES } from '../data/articles';
import { useSEO } from '../utils/seo';

export function ArticlesDirectoryPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useSEO({
    title: '30 Fashion, Sizing & Wardrobe Styling Guides — RajFashionBox',
    description:
      'Read 30 practical fashion guides covering colour combinations, international clothing & shoe sizing, wardrobe organization, sewing fabric math, and fashion budgeting.',
    path: '/articles',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
      if (q && !`${a.title} ${a.metaDescription} ${a.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
          Style &amp; Sizing Library
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">30 Practical Fashion &amp; Wardrobe Guides</h1>
        <p className="text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72">
          In-depth articles on colour theory, international sizing charts, accurate body measuring, capsule wardrobes, sewing conversions, and smart fashion budgeting.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#29202A]/45 dark:text-[#FAF7F2]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fashion guides..."
            className="w-full h-11 pl-10 pr-4 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/12 dark:border-white/12 focus:outline-none focus:border-[#C6A15B]"
          />
        </div>
        <p className="text-xs font-semibold text-[#29202A]/60 dark:text-[#FAF7F2]/60">
          Showing {filtered.length} of {ARTICLES.length} articles
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', ...ARTICLE_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                : 'bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 text-[#29202A]/75 dark:text-[#FAF7F2]/75'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((article, idx) => (
          <article
            key={article.slug}
            className="group p-6 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] hover:border-[#C6A15B]/50 transition-all flex flex-col justify-between"
          >
            <div>
              <p className="text-xs text-[#29202A]/55 dark:text-[#FAF7F2]/55 mb-2.5">
                {article.category} · {article.readTime} · #{String(idx + 1).padStart(2, '0')}
              </p>
              <Link to={`/articles/${article.slug}`}>
                <h2 className="text-lg font-bold tracking-tight group-hover:text-[#35152D] dark:group-hover:text-[#C6A15B] transition-colors">
                  {article.title}
                </h2>
              </Link>
              <p className="mt-2 text-sm text-[#29202A]/70 dark:text-[#FAF7F2]/70 leading-relaxed line-clamp-3">
                {article.metaDescription}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#29202A]/[0.07] dark:border-white/[0.07]">
              <Link
                to={`/articles/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C98591] group-hover:text-[#C6A15B]"
              >
                <span>Read Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
