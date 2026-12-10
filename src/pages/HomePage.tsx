import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { FASHION_TOOLS } from '../data/tools';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { FaqAccordion, FaqItem } from '../components/FaqAccordion';
import { EditorialImage } from '../components/EditorialImage';
import { SITE_URL, useSEO } from '../utils/seo';

const HERO_IMG = '/src/assets/images/hero_fashion_editorial_1796885462641.jpg';
const ATELIER_IMG = '/src/assets/images/fashion_color_atelier_1796885474762.jpg';
const CAPSULE_IMG = '/src/assets/images/wardrobe_capsule_rack_1796885464180.jpg';
const TAILORING_IMG = '/src/assets/images/tailoring_measurements_flatlay_1796885653795.jpg';

const HOME_FAQS: FaqItem[] = [
  {
    question: 'Are all 18 fashion tools on RajFashionBox completely free?',
    answer: 'Yes. Every calculator, international size converter, colour matching utility, and wardrobe planner on RajFashionBox is 100% free with no account sign-up required.',
  },
  {
    question: 'How does RajFashionBox protect my personal body measurements and wardrobe data?',
    answer: 'All calculations execute directly inside your browser. Saved body measurements, wardrobe items, and fashion budgets stay exclusively in your device localStorage, and the Bra Size Calculator never stores measurements at all.',
  },
  {
    question: 'How accurate are the clothing, dress, shoe, and ring size conversions?',
    answer: 'All size tools use documented international reference tables (US, UK, EU, IT, JP, AU, and centimetre/millimetre anchors). Because individual fashion brands vary in cut, stretch, and grading, treat conversions as practical approximations.',
  },
  {
    question: 'Who created RajFashionBox?',
    answer: 'RajFashionBox was founded by Raj Singh Sengar as part of the RajToolBox Network—bringing the fast, clean, privacy-focused utility philosophy of RajToolBox to personal fashion and styling.',
  },
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const navigate = useNavigate();

  useSEO({
    title: 'RajFashionBox — Explore Fashion, Style & Smart Clothing Tools',
    description:
      'Find your style, plan outfits, calculate clothing sizes, organize your wardrobe and explore 18 free browser-based fashion tools on RajFashionBox.',
    path: '/',
    jsonLd: [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: 'RajFashionBox — Explore Fashion, Style & Smart Clothing Tools',
        description:
          'Smart online fashion tools for outfit planning, clothing measurements, colour matching, wardrobe organization and personal styling.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  });

  const featuredTools = FASHION_TOOLS.filter((t) => t.featured);
  const popularTools = FASHION_TOOLS.filter((t) => t.popular).slice(0, 6);
  const recentTools = FASHION_TOOLS.filter((t) => t.recentlyAdded).slice(0, 6);
  const highlightedArticles = ARTICLES.slice(0, 6);

  const trimmed = heroQuery.trim().toLowerCase();
  const quickSuggestions = trimmed
    ? FASHION_TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(trimmed) ||
          t.shortDesc.toLowerCase().includes(trimmed) ||
          t.keywords.some((k) => k.toLowerCase().includes(trimmed))
      ).slice(0, 5)
    : [];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSuggestions.length === 1) {
      navigate(`/${quickSuggestions[0].slug}`);
      return;
    }
    navigate(`/tools${heroQuery.trim() ? `?q=${encodeURIComponent(heroQuery.trim())}` : ''}`);
  };

  return (
    <div>
      {/* 1. HERO SECTION — Exact RajToolBox Structure + Mandatory Luxury Fashion Hero Image */}
      <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-[#29202A]/[0.07] dark:border-white/[0.07] bg-gradient-to-b from-[#FAF7F2] to-white dark:from-[#17111A] dark:to-[#1C1421]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C98591] dark:text-[#C6A15B] mb-4">
              Client-Side Fashion &amp; Style Utilities
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-[#29202A] dark:text-[#FAF7F2]">
              Explore Fashion, Style &amp;{' '}
              <span className="bg-gradient-to-r from-[#35152D] via-[#9E4B68] to-[#C6A15B] dark:from-[#C98591] dark:via-[#E2BA78] dark:to-[#FAF7F2] bg-clip-text text-transparent">
                Smart Clothing Tools.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#29202A]/72 dark:text-[#FAF7F2]/75 max-w-2xl mx-auto">
              Find your style, plan outfits, calculate clothing sizes, organize your wardrobe and explore useful fashion tools. All running privately in your browser.
            </p>

            {/* Pill Search Bar matching RajToolBox Hero Screenshot */}
            <div className="relative max-w-xl mx-auto mt-8">
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex items-center p-1.5 pl-4 rounded-full bg-white dark:bg-[#231929] border border-[#29202A]/12 dark:border-white/12 shadow-[0_8px_28px_rgba(53,21,45,0.08)] focus-within:border-[#C6A15B] transition-colors"
              >
                <Search className="w-5 h-5 text-[#C98591] dark:text-[#C6A15B] shrink-0 mr-2.5" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search 18 free fashion tools..."
                  aria-label="Search fashion tools"
                  className="w-full bg-transparent text-sm sm:text-base text-[#29202A] dark:text-[#FAF7F2] placeholder:text-[#29202A]/45 dark:placeholder:text-[#FAF7F2]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] dark:hover:bg-[#d5b36e] transition-colors shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {quickSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/12 dark:border-white/12 shadow-xl overflow-hidden text-left z-20">
                  {quickSuggestions.map((tool) => (
                    <Link
                      key={tool.slug}
                      to={`/${tool.slug}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#FAF7F2] dark:hover:bg-white/[0.05] border-b last:border-b-0 border-[#29202A]/[0.06] dark:border-white/[0.06]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{tool.name}</p>
                        <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60 truncate">{tool.shortDesc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#C6A15B] shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs matching RajToolBox Hero Screenshot */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/tools"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-[15px] font-bold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] dark:hover:bg-[#d5b36e] shadow-[0_8px_22px_rgba(53,21,45,0.22)] transition-all whitespace-nowrap"
              >
                <span>Explore All Tools ({FASHION_TOOLS.length})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#popular-tools"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-sm sm:text-[15px] font-bold bg-white dark:bg-[#231929] text-[#29202A] dark:text-[#FAF7F2] border border-[#29202A]/12 dark:border-white/12 hover:border-[#C6A15B] transition-colors whitespace-nowrap"
              >
                Popular Tools
              </a>
            </div>
          </div>

          {/* Mandatory Luxury Fashion Editorial Hero Image Showcase */}
          <div className="max-w-5xl mx-auto mt-10 sm:mt-12">
            <figure className="rounded-3xl overflow-hidden border border-[#29202A]/[0.08] dark:border-white/[0.08] shadow-[0_14px_40px_rgba(53,21,45,0.10)] bg-white dark:bg-[#211826]">
              <EditorialImage
                src={HERO_IMG}
                alt="Luxury fashion editorial flatlay featuring a tailored midnight plum wool blazer, draped champagne gold silk camisole, dusty rose cashmere scarf, sculptural gold earrings, and structured leather clutch on travertine stone"
                aspectClass="aspect-[16/9]"
                className="rounded-none"
                fallbackTitle="RajFashionBox Luxury Editorial Styling"
                priority
              />
            </figure>
          </div>

          {/* 4-Item Trust Strip matching RajToolBox Hero Bottom */}
          <div className="max-w-4xl mx-auto mt-10 pt-8 border-t border-[#29202A]/[0.08] dark:border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-[#29202A]/85 dark:text-[#FAF7F2]/85">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>100% In-Browser</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-[#29202A]/85 dark:text-[#FAF7F2]/85">
              <Zap className="w-4 h-4 text-[#C6A15B] shrink-0" />
              <span>Zero Waiting Time</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-[#29202A]/85 dark:text-[#FAF7F2]/85">
              <Smartphone className="w-4 h-4 text-[#C98591] shrink-0" />
              <span>Mobile Optimized</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-[#29202A]/85 dark:text-[#FAF7F2]/85">
              <Layers className="w-4 h-4 text-[#35152D] dark:text-[#C6A15B] shrink-0" />
              <span>{CATEGORIES.length} Fashion Categories</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-1.5">
              Curated Selection
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Featured Fashion Tools</h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C6A15B] hover:underline whitespace-nowrap"
          >
            <span>View all {FASHION_TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 3. POPULAR TOOLS */}
      <section id="popular-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-1.5">
              Everyday Essentials
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Popular Fashion Calculators &amp; Converters</h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C6A15B] hover:underline whitespace-nowrap"
          >
            <span>Browse directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 4. TOOL CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-1.5">
              Organized By Craft
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Explore Tool Categories</h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C6A15B] hover:underline whitespace-nowrap"
          >
            <span>All {CATEGORIES.length} categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const count = FASHION_TOOLS.filter((t) => t.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="group p-5 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] hover:border-[#C6A15B]/50 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-xl bg-[#35152D]/[0.07] dark:bg-[#C98591]/15 text-[#35152D] dark:text-[#C98591] flex items-center justify-center group-hover:bg-[#35152D] group-hover:text-[#FAF7F2] dark:group-hover:bg-[#C6A15B] dark:group-hover:text-[#17111A] transition-colors">
                      <ToolIcon name={cat.icon} className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#29202A]/55 dark:text-[#FAF7F2]/55">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#29202A] dark:text-[#FAF7F2] group-hover:text-[#35152D] dark:group-hover:text-[#C6A15B] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#29202A]/68 dark:text-[#FAF7F2]/68 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#35152D] dark:text-[#C98591] inline-flex items-center gap-1">
                  Explore category <ArrowRight className="w-3.5 h-3.5" />
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. RECENTLY ADDED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-1.5">
            New Releases
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Recently Added Tools</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recentTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 6. HOW RAJFASHIONBOX WORKS (With Atelier Editorial Image) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-2">
                Simple Workflow
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">How RajFashionBox Works</h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72 leading-relaxed">
                Designed with the exact speed and clarity of the RajToolBox Network—get accurate styling, sizing, and wardrobe results in three instant steps.
              </p>
            </div>

            <ol className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Choose Your Fashion Utility',
                  desc: 'Open any of the 18 specialized tools—from colour harmony and dress sizing to capsule wardrobe planning and sewing conversions.',
                },
                {
                  step: '02',
                  title: 'Enter Measurements, Shades, or Closet Items',
                  desc: 'Every calculation uses transparent colour-wheel mathematics, documented international charts, or editable rules right in your browser.',
                },
                {
                  step: '03',
                  title: 'Copy, Save Locally, or Export Reports',
                  desc: 'Copy HEX swatches, save private wardrobe catalogs to your own device, or export CSV and text checklists with zero registration.',
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#C6A15B] pt-0.5 shrink-0">{item.step}.</span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold">{item.title}</h3>
                    <p className="text-sm text-[#29202A]/70 dark:text-[#FAF7F2]/70 mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={ATELIER_IMG}
              alt="Curated luxury textile fabric swatches in midnight plum, champagne silk, dusty rose cashmere, ivory linen, and espresso wool arranged beside brass dressmaker shears on ivory marble"
              aspectClass="aspect-[4/3] lg:h-full"
              fallbackTitle="Atelier Textile & Colour System"
            />
          </div>
        </div>
      </section>

      {/* 7. WHY USE RAJFASHIONBOX (With Capsule Rack Editorial Image) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <EditorialImage
              src={CAPSULE_IMG}
              alt="Minimalist luxury dressing room capsule wardrobe on a brushed brass garment rack holding curated camel, ivory, midnight plum, champagne, and dusty rose garments"
              aspectClass="aspect-[4/3] lg:h-full"
              fallbackTitle="Curated Capsule Wardrobe Architecture"
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-2">
                Built For Practical Confidence
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Why Use RajFashionBox?</h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72 leading-relaxed">
                Most online fashion tools hide behind paywalls, popups, or vague guesses. RajFashionBox delivers honest, documented tools built for everyday shoppers, stylists, and home sewists.
              </p>
            </div>

            <ul className="space-y-3.5 text-sm text-[#29202A]/82 dark:text-[#FAF7F2]/82">
              {[
                'Privacy-first architecture: sensitive measurements and wardrobe inventories remain strictly on your device.',
                'Honest sizing transparency: every chart clearly labels regional scales and reminds you where brand cuts vary.',
                'Real colour-wheel & financial math: genuine HSL/RGB conversions, stacked discount formulas, and cost-per-wear tracking.',
                'Part of the RajToolBox Network founded by Raj Singh Sengar—fast, clean, accessible in light and dark mode.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. FASHION & STYLING INFORMATION SECTION + GUIDES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Editorial Library
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Fashion Sizing, Colour Theory &amp; Wardrobe Guides
            </h2>
            <p className="text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72 leading-relaxed">
              Alongside our 18 calculators and planners, explore 30 practical fashion guides covering US/UK/EU sizing offsets, home measuring techniques, colour matching rules, sewing conversions, and intentional wardrobe budgeting.
            </p>
            <div>
              <Link
                to="/articles"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Browse All 30 Fashion Guides
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src={TAILORING_IMG}
              alt="Haute couture tailoring table featuring a coiled flexible measuring tape, folded champagne silk fabric, dusty rose thread spools, brass shears, and garment pattern sketch"
              aspectClass="aspect-[4/3] lg:h-full"
              fallbackTitle="Tailoring & Precision Measurements"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlightedArticles.map((art) => (
            <Link
              key={art.slug}
              to={`/articles/${art.slug}`}
              className="group p-5 rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] hover:border-[#C6A15B]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#29202A]/55 dark:text-[#FAF7F2]/55 mb-2">
                  {art.category} · {art.readTime}
                </p>
                <h3 className="text-base font-bold group-hover:text-[#35152D] dark:group-hover:text-[#C6A15B] transition-colors">
                  {art.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#29202A]/68 dark:text-[#FAF7F2]/68 line-clamp-2">
                  {art.metaDescription}
                </p>
              </div>
              <p className="mt-4 text-xs font-semibold text-[#35152D] dark:text-[#C98591] inline-flex items-center gap-1">
                Read guide <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. HOMEPAGE FAQS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center mb-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Everything You Need to Know</h2>
        </div>

        <FaqAccordion items={HOME_FAQS} />
      </section>
    </div>
  );
}
