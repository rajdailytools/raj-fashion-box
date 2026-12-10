import React, { useMemo, useState } from 'react';
import { Download, Edit3, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import {
  downloadTextFile,
  escapeCsvField,
  readStorage,
  STORAGE_KEYS,
  writeStorage,
} from '../../utils/storage';

interface WardrobeItem {
  id: string;
  name: string;
  category: string;
  colorName: string;
  colorHex: string;
  season: string;
  occasion: string;
}

const ITEM_CATEGORIES = ['Tops', 'Bottoms', 'Outerwear', 'Dresses', 'Footwear', 'Accessories'];
const SEASONS = ['All-Season', 'Spring/Summer', 'Autumn/Winter'];
const OCCASIONS = ['Everyday', 'Work / Tailored', 'Evening / Formal', 'Travel / Active'];

const STARTER_ITEMS: WardrobeItem[] = [
  { id: 'w1', name: 'Tailored Midnight Plum Wool Blazer', category: 'Outerwear', colorName: 'Midnight Plum', colorHex: '#35152D', season: 'Autumn/Winter', occasion: 'Work / Tailored' },
  { id: 'w2', name: 'Champagne Silk Camisole', category: 'Tops', colorName: 'Champagne Gold', colorHex: '#C6A15B', season: 'All-Season', occasion: 'Evening / Formal' },
  { id: 'w3', name: 'Warm Ivory Pleated Wide Trousers', category: 'Bottoms', colorName: 'Warm Ivory', colorHex: '#F3ECE2', season: 'Spring/Summer', occasion: 'Work / Tailored' },
  { id: 'w4', name: 'Dusty Rose Cashmere Scarf', category: 'Accessories', colorName: 'Dusty Rose', colorHex: '#C98591', season: 'Autumn/Winter', occasion: 'Everyday' },
];

export function WardrobeOrganizer() {
  const [items, setItems] = useState<WardrobeItem[]>(() =>
    readStorage<WardrobeItem[]>(STORAGE_KEYS.WARDROBE, STARTER_ITEMS)
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState(ITEM_CATEGORIES[0]);
  const [colorName, setColorName] = useState('Midnight Plum');
  const [colorHex, setColorHex] = useState('#35152D');
  const [season, setSeason] = useState(SEASONS[0]);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [filterSeason, setFilterSeason] = useState('All');
  const [filterOccasion, setFilterOccasion] = useState('All');

  const persist = (next: WardrobeItem[]) => {
    setItems(next);
    writeStorage(STORAGE_KEYS.WARDROBE, next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Enter a clothing item name.');
      return;
    }
    setError('');
    if (editingId) {
      persist(
        items.map((it) =>
          it.id === editingId
            ? { ...it, name: name.trim(), category, colorName: colorName.trim() || 'Custom', colorHex, season, occasion }
            : it
        )
      );
      setEditingId(null);
    } else {
      const nextItem: WardrobeItem = {
        id: `${Date.now()}`,
        name: name.trim(),
        category,
        colorName: colorName.trim() || 'Custom',
        colorHex,
        season,
        occasion,
      };
      persist([nextItem, ...items]);
    }
    setName('');
  };

  const startEdit = (item: WardrobeItem) => {
    setEditingId(item.id);
    setName(item.name);
    setCategory(item.category);
    setColorName(item.colorName);
    setColorHex(item.colorHex);
    setSeason(item.season);
    setOccasion(item.occasion);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (filterCat !== 'All' && item.category !== filterCat) return false;
      if (filterSeason !== 'All' && item.season !== filterSeason) return false;
      if (filterOccasion !== 'All' && item.occasion !== filterOccasion) return false;
      if (q && !`${item.name} ${item.colorName} ${item.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, search, filterCat, filterSeason, filterOccasion]);

  const handleExportCsv = () => {
    const header = ['Item Name', 'Category', 'Color Name', 'Color HEX', 'Season', 'Occasion'];
    const rows = items.map((i) =>
      [i.name, i.category, i.colorName, i.colorHex, i.season, i.occasion].map(escapeCsvField).join(',')
    );
    downloadTextFile('rajfashionbox-wardrobe.csv', [header.join(','), ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  const handleResetFilters = () => {
    setSearch('');
    setFilterCat('All');
    setFilterSeason('All');
    setFilterOccasion('All');
  };

  return (
    <div className="space-y-6">
      {/* Add / Edit Item Form */}
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold">{editingId ? 'Edit Clothing Item' : 'Add Clothing Item'}</h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setName('');
              }}
              className="text-xs font-semibold text-[#C98591] hover:underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="sm:col-span-2">
            <label htmlFor="wo-name" className="block text-xs font-semibold mb-1">Garment Name</label>
            <input
              id="wo-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Camel Trench Coat"
              className="w-full h-10 px-3 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/15 dark:border-white/15"
            />
          </div>

          <div>
            <label htmlFor="wo-cat" className="block text-xs font-semibold mb-1">Category</label>
            <select id="wo-cat" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full h-10 px-2.5 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/15 dark:border-white/15">
              {ITEM_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="wo-col" className="block text-xs font-semibold mb-1">Colour</label>
            <div className="flex items-center gap-1.5">
              <input
                type="color"
                aria-label="Garment colour swatch"
                value={colorHex}
                onChange={(e) => setColorHex(e.target.value)}
                className="w-10 h-10 rounded-lg border border-[#29202A]/15 dark:border-white/15 bg-transparent cursor-pointer shrink-0 p-0.5"
              />
              <input
                id="wo-col"
                type="text"
                value={colorName}
                onChange={(e) => setColorName(e.target.value)}
                className="w-full h-10 px-2.5 rounded-xl text-xs bg-white dark:bg-[#211826] border border-[#29202A]/15 dark:border-white/15"
              />
            </div>
          </div>

          <div>
            <label htmlFor="wo-season" className="block text-xs font-semibold mb-1">Season</label>
            <select id="wo-season" value={season} onChange={(e) => setSeason(e.target.value)} className="w-full h-10 px-2.5 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/15 dark:border-white/15">
              {SEASONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="wo-occ" className="block text-xs font-semibold mb-1">Occasion</label>
            <select id="wo-occ" value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full h-10 px-2.5 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/15 dark:border-white/15">
              {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap gap-2.5">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update Item' : 'Add to Wardrobe'}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={items.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 disabled:opacity-40 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export CSV ({items.length})
          </button>
          <button
            type="button"
            onClick={() => persist(STARTER_ITEMS)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer ml-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Starter Set
          </button>
        </div>
      </form>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#29202A]/45 dark:text-[#FAF7F2]/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search garments or colours..."
            className="w-full h-10 pl-9 pr-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          />
        </div>
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} aria-label="Filter by category" className="h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
          <option value="All">All Categories</option>
          {ITEM_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={filterSeason} onChange={(e) => setFilterSeason(e.target.value)} aria-label="Filter by season" className="h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
          <option value="All">All Seasons</option>
          {SEASONS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <div className="flex gap-2">
          <select value={filterOccasion} onChange={(e) => setFilterOccasion(e.target.value)} aria-label="Filter by occasion" className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            <option value="All">All Occasions</option>
            {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
          {(search || filterCat !== 'All' || filterSeason !== 'All' || filterOccasion !== 'All') && (
            <button type="button" onClick={handleResetFilters} className="px-3 rounded-xl text-xs font-semibold border border-[#29202A]/15 dark:border-white/15 shrink-0 cursor-pointer">
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Wardrobe Grid */}
      {filtered.length === 0 ? (
        <div className="p-8 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-dashed border-[#29202A]/20 dark:border-white/15 text-center text-sm text-[#29202A]/65 dark:text-[#FAF7F2]/65">
          No wardrobe items match your current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className="w-10 h-10 rounded-xl border border-black/10 shrink-0"
                  style={{ backgroundColor: item.colorHex }}
                  title={item.colorName}
                />
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{item.name}</p>
                  <p className="text-xs text-[#29202A]/65 dark:text-[#FAF7F2]/65">
                    {item.category} · {item.colorName} · {item.season} · {item.occasion}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  aria-label={`Edit ${item.name}`}
                  className="p-2 rounded-lg text-[#35152D] dark:text-[#C6A15B] hover:bg-[#FAF7F2] dark:hover:bg-white/10 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => persist(items.filter((x) => x.id !== item.id))}
                  aria-label={`Delete ${item.name}`}
                  className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
