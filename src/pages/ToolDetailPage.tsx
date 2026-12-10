import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronRight, Home } from 'lucide-react';
import { FashionToolMeta, getToolBySlug } from '../data/tools';
import { getCategoryById } from '../data/categories';
import { ToolIcon } from '../components/ToolIcon';
import { ToolRenderer } from '../components/tools/ToolRenderer';
import { FaqAccordion } from '../components/FaqAccordion';
import { ToolCard } from '../components/ToolCard';
import { useApp } from '../context/AppContext';
import { SITE_URL, useSEO } from '../utils/seo';

export function ToolDetailPage({ tool }: { tool: FashionToolMeta }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const category = getCategoryById(tool.categoryId);
  const saved = isBookmarked(tool.slug);

  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is FashionToolMeta => Boolean(t));

  useSEO({
    title: tool.seoTitle,
    description: tool.metaDescription,
    path: `/${tool.slug}`,
    jsonLd: [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/${tool.slug}#webpage`,
        url: `${SITE_URL}/${tool.slug}`,
        name: tool.seoTitle,
        description: tool.metaDescription,
      },
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        url: `${SITE_URL}/${tool.slug}`,
        description: tool.longDesc,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          ...(category
            ? [{ '@type': 'ListItem', position: 2, name: category.name, item: `${SITE_URL}/category/${category.slug}` }]
            : []),
          { '@type': 'ListItem', position: category ? 3 : 2, name: tool.name, item: `${SITE_URL}/${tool.slug}` },
        ],
      },
      ...(tool.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: tool.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ]
        : []),
    ],
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Breadcrumb Navigation (Exact RajToolBox Detail Template) */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
        <Link to="/" className="inline-flex items-center gap-1 hover:text-[#35152D] dark:hover:text-[#C6A15B]">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        {category && (
          <>
            <Link to={`/category/${category.slug}`} className="hover:text-[#35152D] dark:hover:text-[#C6A15B]">
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </>
        )}
        <span className="font-semibold text-[#29202A] dark:text-[#FAF7F2]">{tool.name}</span>
      </nav>

      {/* Tool Title & Description Header */}
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="w-13 h-13 rounded-2xl bg-[#35152D] dark:bg-[#4D2142] text-[#FAF7F2] flex items-center justify-center shrink-0 shadow-xs">
            <ToolIcon name={tool.icon} className="w-6 h-6 text-[#C6A15B]" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              {category?.name || tool.badgeLabel} · 100% Free In-Browser
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 text-[#29202A] dark:text-[#FAF7F2]">
              {tool.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72 max-w-2xl leading-relaxed">
              {tool.longDesc}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(tool.slug)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors shrink-0 self-start cursor-pointer ${
            saved
              ? 'bg-[#35152D] text-[#FAF7F2] border-[#35152D] dark:bg-[#C6A15B] dark:text-[#17111A] dark:border-[#C6A15B]'
              : 'bg-white dark:bg-[#211826] border-[#29202A]/15 dark:border-white/15 hover:border-[#C6A15B]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
          <span>{saved ? 'Bookmarked' : 'Save Tool'}</span>
        </button>
      </header>

      {/* Main Interactive Tool Interface Card */}
      <section
        aria-label={`${tool.name} workspace`}
        className="rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-5 sm:p-7 shadow-[0_4px_20px_rgba(53,21,45,0.05)]"
      >
        <ToolRenderer slug={tool.slug} />
      </section>

      {/* How to Use Section */}
      <section className="rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-6 sm:p-7 space-y-4">
        <h2 className="text-xl font-bold tracking-tight">How to Use {tool.name}</h2>
        <ol className="space-y-3 text-sm text-[#29202A]/80 dark:text-[#FAF7F2]/80">
          {tool.howToUse.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-mono text-xs font-bold text-[#C6A15B] pt-0.5 shrink-0">0{i + 1}.</span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Practical Examples */}
      {tool.examples.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Practical Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tool.examples.map((ex) => (
              <div
                key={ex.title}
                className="p-5 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] space-y-2"
              >
                <h3 className="text-sm font-bold text-[#35152D] dark:text-[#C6A15B]">{ex.title}</h3>
                <p className="text-xs font-mono text-[#29202A]/65 dark:text-[#FAF7F2]/65">
                  Input: {ex.input}
                </p>
                <p className="text-sm text-[#29202A]/82 dark:text-[#FAF7F2]/82 leading-relaxed">
                  {ex.output}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Detailed SEO Information Section */}
      <section className="rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-6 sm:p-7 space-y-5">
        {tool.seoSections.map((sec) => (
          <div key={sec.heading} className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight">{sec.heading}</h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-[#29202A]/78 dark:text-[#FAF7F2]/78">
                {p}
              </p>
            ))}
          </div>
        ))}
      </section>

      {/* FAQs */}
      {tool.faqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <FaqAccordion items={tool.faqs} />
        </section>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight">Related Fashion Tools</h2>
            <Link to="/tools" className="text-xs font-semibold text-[#35152D] dark:text-[#C6A15B] hover:underline">
              Explore all tools →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
