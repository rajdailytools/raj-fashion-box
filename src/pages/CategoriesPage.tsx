import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { NotFoundPage } from './NotFoundPage';
import { useSEO } from '../utils/seo';

export function CategoriesPage() {
  useSEO({
    title: 'Fashion Tool Categories — RajFashionBox',
    description:
      'Explore all 8 fashion tool categories on RajFashionBox: Clothing Size, Fashion Colour, Outfit Planning, Wardrobe Management, Budget, Sewing, Accessories, and Personal Styling.',
    path: '/categories',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
          Organized Directory
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Fashion Tool Categories</h1>
        <p className="text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72">
          Browse our 8 specialized fashion utility categories to find the exact calculator, converter, or planner you need.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CATEGORIES.map((cat) => {
          const tools = getToolsByCategory(cat.id);
          return (
            <div
              key={cat.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-12 h-12 rounded-2xl bg-[#35152D]/[0.07] dark:bg-[#C98591]/15 text-[#35152D] dark:text-[#C98591] flex items-center justify-center">
                    <ToolIcon name={cat.icon} className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#29202A]/55 dark:text-[#FAF7F2]/55">
                    {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>
                <h2 className="text-xl font-bold">
                  <Link to={`/category/${cat.slug}`} className="hover:text-[#35152D] dark:hover:text-[#C6A15B]">
                    {cat.name}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-[#29202A]/70 dark:text-[#FAF7F2]/70 leading-relaxed">
                  {cat.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm">
                  {tools.map((t) => (
                    <li key={t.slug}>
                      <Link
                        to={`/${t.slug}`}
                        className="text-[#35152D] dark:text-[#FAF7F2]/88 hover:text-[#C6A15B] hover:underline"
                      >
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#29202A]/[0.07] dark:border-white/[0.07]">
                <Link
                  to={`/category/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C6A15B]"
                >
                  <span>Open {cat.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CategoryDetailPage() {
  const { slug } = useParams();
  const category = slug ? getCategoryById(slug) : undefined;

  useSEO({
    title: category ? `${category.name} — RajFashionBox` : 'Category Not Found — RajFashionBox',
    description: category?.description || 'Explore categorized online fashion tools on RajFashionBox.',
    path: category ? `/category/${category.slug}` : '/categories',
  });

  if (!category) return <NotFoundPage />;

  const tools = getToolsByCategory(category.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
        <Link to="/" className="inline-flex items-center gap-1 hover:text-[#35152D] dark:hover:text-[#C6A15B]">
          <Home className="w-3.5 h-3.5" />
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/categories" className="hover:text-[#35152D] dark:hover:text-[#C6A15B]">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#29202A] dark:text-[#FAF7F2]">{category.name}</span>
      </nav>

      <header className="flex items-start gap-4 max-w-3xl">
        <span className="w-14 h-14 rounded-2xl bg-[#35152D] dark:bg-[#4D2142] text-[#C6A15B] flex items-center justify-center shrink-0">
          <ToolIcon name={category.icon} className="w-6 h-6" />
        </span>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
            {tools.length} {tools.length === 1 ? 'Utility' : 'Utilities'}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight mt-0.5">{category.name}</h1>
          <p className="mt-2 text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72 leading-relaxed">
            {category.description}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
