import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { FashionToolMeta } from '../data/tools';
import { ToolIcon } from './ToolIcon';
import { useApp } from '../context/AppContext';

export function ToolCard({ tool }: { tool: FashionToolMeta }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const saved = isBookmarked(tool.slug);

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-6 shadow-[0_2px_10px_rgba(53,21,45,0.04)] hover:shadow-[0_10px_28px_rgba(53,21,45,0.09)] hover:border-[#C6A15B]/45 dark:hover:border-[#C6A15B]/40 transition-all duration-200">
      <div>
        {/* Top Row: Tinted Icon Box + Quiet Category Text & Bookmark Button (Exact RajToolBox Card Pattern) */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <Link
            to={`/${tool.slug}`}
            tabIndex={-1}
            className="w-12 h-12 rounded-2xl bg-[#35152D]/[0.07] dark:bg-[#C98591]/15 text-[#35152D] dark:text-[#C98591] flex items-center justify-center shrink-0 group-hover:bg-[#35152D] group-hover:text-[#FAF7F2] dark:group-hover:bg-[#C6A15B] dark:group-hover:text-[#17111A] transition-colors duration-200"
            aria-hidden="true"
          >
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </Link>

          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#C98591] dark:text-[#C6A15B] whitespace-nowrap">
              {tool.badgeLabel}
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(tool.slug)}
              aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
              title={saved ? 'Saved tool' : 'Bookmark tool'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                saved
                  ? 'text-[#35152D] dark:text-[#C6A15B]'
                  : 'text-[#29202A]/40 dark:text-[#FAF7F2]/40 hover:text-[#35152D] dark:hover:text-[#C6A15B]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <Link to={`/${tool.slug}`} className="block focus-visible:outline-none">
          <h3 className="text-[18px] font-bold tracking-tight text-[#29202A] dark:text-[#FAF7F2] group-hover:text-[#35152D] dark:group-hover:text-[#C6A15B] transition-colors mb-2">
            {tool.name}
          </h3>
          <p className="text-sm leading-relaxed text-[#29202A]/68 dark:text-[#FAF7F2]/68 line-clamp-2">
            {tool.shortDesc}
          </p>
        </Link>
      </div>

      {/* Hairline Divider + Bottom Action Bar (Exact RajToolBox Card Footer) */}
      <div className="mt-6 pt-4 border-t border-[#29202A]/[0.07] dark:border-white/[0.08] flex items-center justify-between gap-2">
        <Link
          to={`/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35152D] dark:text-[#C98591] group-hover:text-[#C6A15B] transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#29202A]/45 dark:text-[#FAF7F2]/45 whitespace-nowrap">
          100% Free
        </span>
      </div>
    </article>
  );
}
