import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import { getArticleBySlug } from '../data/articles';
import { FashionToolMeta, getToolBySlug } from '../data/tools';
import { FaqAccordion } from '../components/FaqAccordion';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';
import { FOUNDER_NAME, SITE_NAME, SITE_URL, useSEO } from '../utils/seo';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useSEO({
    title: article ? article.seoTitle : 'Article Not Found — RajFashionBox',
    description: article?.metaDescription || 'Fashion styling, sizing, and wardrobe guide on RajFashionBox.',
    path: article ? `/articles/${article.slug}` : '/articles',
    type: 'article',
    jsonLd: article
      ? [
          {
            '@type': 'Article',
            headline: article.title,
            description: article.metaDescription,
            datePublished: article.publishedDate,
            author: { '@type': 'Person', name: FOUNDER_NAME },
            publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
            mainEntityOfPage: `${SITE_URL}/articles/${article.slug}`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Fashion Guides', item: `${SITE_URL}/articles` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}/articles/${article.slug}` },
            ],
          },
          ...(article.faqs.length > 0
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: article.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                  })),
                },
              ]
            : []),
        ]
      : undefined,
  });

  if (!article) return <NotFoundPage />;

  const relatedTools = article.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is FashionToolMeta => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
        <Link to="/" className="inline-flex items-center gap-1 hover:text-[#35152D] dark:hover:text-[#C6A15B]">
          <Home className="w-3.5 h-3.5" />
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/articles" className="hover:text-[#35152D] dark:hover:text-[#C6A15B]">
          Fashion Guides
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#29202A] dark:text-[#FAF7F2] truncate">{article.title}</span>
      </nav>

      <header className="space-y-4">
        <p className="text-xs font-semibold text-[#C98591] dark:text-[#C6A15B]">
          {article.category} · {article.readTime} · By {FOUNDER_NAME}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          {article.title}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#29202A]/75 dark:text-[#FAF7F2]/75">
          {article.intro}
        </p>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-6 sm:p-8 space-y-8">
        {article.sections.map((sec) => (
          <section key={sec.h2} className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#35152D] dark:text-[#FAF7F2]">
              {sec.h2}
            </h2>
            {sec.body.map((para, i) => (
              <p key={i} className="text-sm sm:text-[15.5px] leading-relaxed text-[#29202A]/82 dark:text-[#FAF7F2]/82">
                {para}
              </p>
            ))}
            {sec.h3 && (
              <div className="space-y-4 pt-1">
                {sec.h3.map((sub) => (
                  <div key={sub.title} className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#29202A] dark:text-[#C6A15B]">
                      {sub.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#29202A]/78 dark:text-[#FAF7F2]/78">
                      {sub.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* Practical Example */}
        <div className="p-5 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#C6A15B]/30 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C6A15B]">
            Practical Example · {article.practicalExample.heading}
          </p>
          <p className="text-sm leading-relaxed text-[#29202A]/85 dark:text-[#FAF7F2]/85">
            {article.practicalExample.detail}
          </p>
        </div>
      </div>

      {/* FAQs */}
      {article.faqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <FaqAccordion items={article.faqs} />
        </section>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Try the Matching Fashion Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Internal Related Guides */}
      {relatedArticles.length > 0 && (
        <section className="p-6 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] space-y-3">
          <h2 className="text-base font-bold">Continue Reading</h2>
          <ul className="space-y-2">
            {relatedArticles.map((rel) => (
              <li key={rel.slug}>
                <Link
                  to={`/articles/${rel.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C6A15B] hover:underline"
                >
                  <span>{rel.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
