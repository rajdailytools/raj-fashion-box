import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Shield, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/categories';
import { FASHION_TOOLS } from '../data/tools';
import { CONTACT_EMAIL, FOUNDER_NAME, NETWORK_NAME } from '../utils/seo';

export function Footer() {
  const popularTools = FASHION_TOOLS.filter((t) => t.popular).slice(0, 6);

  return (
    <footer className="mt-20 bg-white dark:bg-[#1D1522] border-t border-[#29202A]/[0.08] dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column (Matches RajToolBox Footer Screenshot) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajFashionBox Home" className="inline-block">
              <BrandLogo size="md" />
            </Link>

            <p className="text-[15px] font-medium text-[#29202A]/80 dark:text-[#FAF7F2]/85">
              “Discover Your Style. Dress With Confidence.”
            </p>

            <p className="text-sm leading-relaxed text-[#29202A]/68 dark:text-[#FAF7F2]/68 max-w-sm">
              Smart online fashion tools for outfit planning, clothing measurements, colour matching, wardrobe organization and personal styling. All calculations and wardrobe records run locally in your browser.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 text-[#29202A]/80 dark:text-[#FAF7F2]/80 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C98591] shrink-0" />
                <span className="underline underline-offset-4">{CONTACT_EMAIL}</span>
              </a>
              <p className="flex items-center gap-2.5 text-[#29202A]/75 dark:text-[#FAF7F2]/75">
                <Shield className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>
                  Founder: {FOUNDER_NAME} ({NETWORK_NAME})
                </span>
              </p>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-4">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1 font-semibold text-[#35152D] dark:text-[#C98591] hover:text-[#C6A15B] transition-colors"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-4">
              Popular Tools
            </h2>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 font-semibold text-[#35152D] dark:text-[#C98591] hover:text-[#C6A15B] transition-colors"
                >
                  <span>Explore All 18 Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Trust Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-4">
              Resources &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/articles" className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors">
                  30 Fashion Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#29202A]/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
          <p>
            © {new Date().getFullYear()} RajFashionBox (rajfashionbox.online). Founded by {FOUNDER_NAME}. Part of the {NETWORK_NAME}.
          </p>
          <p>100% Client-Side Privacy · No Account Required</p>
        </div>
      </div>
    </footer>
  );
}
