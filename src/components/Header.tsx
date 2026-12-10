import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';
import { FASHION_TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { ToolIcon } from './ToolIcon';

export function Header() {
  const { theme, toggleTheme, searchOpen, setSearchOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'All Tools', to: '/tools' },
    { label: 'Categories', to: '/categories' },
    { label: 'Guides', to: '/articles' },
    { label: 'About', to: '/about' },
  ];

  const trimmed = query.trim().toLowerCase();
  const matchingTools = trimmed
    ? FASHION_TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(trimmed) ||
          t.shortDesc.toLowerCase().includes(trimmed) ||
          t.keywords.some((k) => k.toLowerCase().includes(trimmed))
      )
    : FASHION_TOOLS.slice(0, 6);

  const handleSelectResult = (path: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#FAF7F2]/95 dark:bg-[#17111A]/95 backdrop-blur-md border-b border-[#29202A]/[0.08] dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo (Matches RajToolBox Top Bar) */}
          <Link to="/" aria-label="RajFashionBox Home" className="shrink-0">
            <BrandLogo size="sm" />
          </Link>

          {/* Zone 2: Desktop Single-Line Text Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#35152D] dark:text-[#C6A15B] font-semibold'
                      : 'text-[#29202A]/75 dark:text-[#FAF7F2]/75 hover:text-[#35152D] dark:hover:text-[#C6A15B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Action Controls (Matches RajToolBox Screenshot Icon Buttons) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              title="Search fashion tools (Ctrl+K)"
              className="w-10 h-10 rounded-xl bg-white dark:bg-[#241A29] border border-[#29202A]/10 dark:border-white/10 text-[#35152D] dark:text-[#C98591] hover:border-[#C6A15B] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="w-10 h-10 rounded-xl bg-white dark:bg-[#241A29] border border-[#29202A]/10 dark:border-white/10 text-[#35152D] dark:text-[#C6A15B] hover:border-[#C6A15B] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-xl bg-white dark:bg-[#241A29] border border-[#29202A]/10 dark:border-white/10 text-[#29202A] dark:text-[#FAF7F2] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-[#FAF7F2] dark:bg-[#17111A] overflow-y-auto border-t border-[#29202A]/10 dark:border-white/10 p-5">
          <nav className="flex flex-col gap-1 mb-6" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A]'
                      : 'text-[#29202A] dark:text-[#FAF7F2] hover:bg-white dark:hover:bg-[#241A29]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-semibold text-[#29202A] dark:text-[#FAF7F2] hover:bg-white dark:hover:bg-[#241A29]"
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="pt-5 border-t border-[#29202A]/10 dark:border-white/10">
            <p className="px-4 text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-3">
              Categories
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#29202A]/80 dark:text-[#FAF7F2]/80 hover:bg-white dark:hover:bg-[#241A29]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Global Quick Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#17111A]/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search RajFashionBox tools"
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#29202A]/10 dark:border-white/10">
              <Search className="w-5 h-5 text-[#35152D] dark:text-[#C6A15B] shrink-0" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 18 fashion tools (e.g., shoe size, colour, wardrobe, budget)..."
                className="w-full bg-transparent text-sm sm:text-base text-[#29202A] dark:text-[#FAF7F2] placeholder:text-[#29202A]/45 dark:placeholder:text-[#FAF7F2]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-[#29202A]/60 dark:text-[#FAF7F2]/60 hover:bg-[#FAF7F2] dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {matchingTools.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#29202A]/60 dark:text-[#FAF7F2]/60">
                  No fashion tools match “{query}”. Try searching for size, colour, wardrobe, fabric, or budget.
                </div>
              ) : (
                <ul className="space-y-1">
                  {matchingTools.map((tool) => (
                    <li key={tool.slug}>
                      <button
                        type="button"
                        onClick={() => handleSelectResult(`/${tool.slug}`)}
                        className="w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left hover:bg-[#FAF7F2] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-[#35152D]/8 dark:bg-[#C98591]/15 text-[#35152D] dark:text-[#C98591] flex items-center justify-center shrink-0">
                            <ToolIcon name={tool.icon} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#29202A] dark:text-[#FAF7F2] truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60 truncate">
                              {tool.shortDesc}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#FAF7F2] dark:bg-[#17111A] border-t border-[#29202A]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
              <span>{FASHION_TOOLS.length} client-side fashion utilities</span>
              <button
                type="button"
                onClick={() => handleSelectResult('/tools')}
                className="font-semibold text-[#35152D] dark:text-[#C6A15B] hover:underline cursor-pointer"
              >
                View all tools →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
