import React, { useMemo, useState } from 'react';
import { Check, Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { downloadTextFile } from '../../utils/storage';

type Lifestyle = 'work' | 'everyday' | 'creative' | 'travel';
type StyleMood = 'classic-luxury' | 'warm-neutrals' | 'plum-rose' | 'monochrome';

interface CapsulePiece {
  id: string;
  category: 'Tops' | 'Bottoms' | 'Outerwear' | 'Dresses' | 'Footwear' | 'Accessories';
  name: string;
  owned: boolean;
}

const CAPSULE_TEMPLATES: Record<Lifestyle, CapsulePiece[]> = {
  work: [
    { id: 'c1', category: 'Tops', name: 'Crisp Ivory Silk Blouse', owned: true },
    { id: 'c2', category: 'Tops', name: 'Fine Merino Knit Turtleneck', owned: true },
    { id: 'c3', category: 'Tops', name: 'Champagne Satin Shell Top', owned: false },
    { id: 'c4', category: 'Tops', name: 'Tailored Poplin Button-Down', owned: true },
    { id: 'c5', category: 'Bottoms', name: 'High-Waist Charcoal Wool Trousers', owned: true },
    { id: 'c6', category: 'Bottoms', name: 'Tailored Midnight Plum Cigarette Pants', owned: false },
    { id: 'c7', category: 'Bottoms', name: 'Structured Midi Pencil Skirt', owned: false },
    { id: 'c8', category: 'Outerwear', name: 'Single-Breasted Tailored Blazer', owned: true },
    { id: 'c9', category: 'Outerwear', name: 'Belted Camel Wool Coat', owned: false },
    { id: 'c10', category: 'Dresses', name: 'Structured Wrap Midi Dress', owned: true },
    { id: 'c11', category: 'Footwear', name: 'Leather Penny Loafers', owned: true },
    { id: 'c12', category: 'Footwear', name: 'Low-Block Pointed Pumps', owned: true },
    { id: 'c13', category: 'Accessories', name: 'Structured Leather Work Tote', owned: true },
    { id: 'c14', category: 'Accessories', name: 'Minimalist Gold Hoop Earrings & Watch', owned: true },
  ],
  everyday: [
    { id: 'e1', category: 'Tops', name: 'Heavyweight Ivory Cotton Tee', owned: true },
    { id: 'e2', category: 'Tops', name: 'Dusty Rose Ribbed Long-Sleeve Knit', owned: false },
    { id: 'e3', category: 'Tops', name: 'Relaxed Striped Breton Top', owned: true },
    { id: 'e4', category: 'Tops', name: 'Soft Cashmere Crewneck Sweater', owned: true },
    { id: 'e5', category: 'Bottoms', name: 'Straight-Leg Dark Indigo Jeans', owned: true },
    { id: 'e6', category: 'Bottoms', name: 'Relaxed Stone Linen Trousers', owned: false },
    { id: 'e7', category: 'Outerwear', name: 'Classic Trench Coat', owned: true },
    { id: 'e8', category: 'Outerwear', name: 'Unstructured Wool Overshirt', owned: false },
    { id: 'e9', category: 'Dresses', name: 'Everyday Knit Midi Dress', owned: true },
    { id: 'e10', category: 'Footwear', name: 'Minimalist Leather Sneakers', owned: true },
    { id: 'e11', category: 'Footwear', name: 'Suede Chelsea Ankle Boots', owned: true },
    { id: 'e12', category: 'Accessories', name: 'Crossbody Leather Saddle Bag', owned: true },
  ],
  creative: [
    { id: 'cr1', category: 'Tops', name: 'Sculptural Asymmetric Knit Top', owned: false },
    { id: 'cr2', category: 'Tops', name: 'Oversized Crisp Cotton Shirt', owned: true },
    { id: 'cr3', category: 'Tops', name: 'Draped Champagne Silk Camisole', owned: true },
    { id: 'cr4', category: 'Bottoms', name: 'Wide-Leg Pleated Fluid Trousers', owned: true },
    { id: 'cr5', category: 'Bottoms', name: 'Bias-Cut Satin Midi Skirt', owned: false },
    { id: 'cr6', category: 'Outerwear', name: 'Relaxed Midnight Plum Double-Breasted Blazer', owned: true },
    { id: 'cr7', category: 'Outerwear', name: 'Cropped Structured Leather Jacket', owned: false },
    { id: 'cr8', category: 'Dresses', name: 'Column Slip Dress for Layering', owned: true },
    { id: 'cr9', category: 'Footwear', name: 'Square-Toe Leather Ankle Boots', owned: true },
    { id: 'cr10', category: 'Footwear', name: 'Architectural Slingback Flats', owned: false },
    { id: 'cr11', category: 'Accessories', name: 'Sculptural Brushed Gold Cuff & Tote', owned: true },
  ],
  travel: [
    { id: 't1', category: 'Tops', name: 'Wrinkle-Resistant Ivory Merino Tee', owned: true },
    { id: 't2', category: 'Tops', name: 'Breathable Linen Overshirt', owned: true },
    { id: 't3', category: 'Tops', name: 'Silk Evening Camisole', owned: true },
    { id: 't4', category: 'Bottoms', name: 'Crease-Free Tailored Travel Trousers', owned: true },
    { id: 't5', category: 'Bottoms', name: 'Versatile Dark Straight Denim', owned: true },
    { id: 't6', category: 'Outerwear', name: 'Packable Belted Trench or Blazer', owned: true },
    { id: 't7', category: 'Dresses', name: 'Day-to-Night Jersey Midi Dress', owned: false },
    { id: 't8', category: 'Footwear', name: 'All-Day Walking Leather Loafers', owned: true },
    { id: 't9', category: 'Footwear', name: 'Packable Flat Dress Sandals / Mules', owned: true },
    { id: 't10', category: 'Accessories', name: 'Cashmere Travel Wrap & Crossbody Bag', owned: true },
  ],
};

const ALL_CATEGORIES: CapsulePiece['category'][] = ['Tops', 'Bottoms', 'Outerwear', 'Dresses', 'Footwear', 'Accessories'];

const STYLE_SWATCHES: Record<StyleMood, { label: string; colors: string[] }> = {
  'classic-luxury': { label: 'Classic Editorial', colors: ['#35152D', '#FAF7F2', '#C6A15B', '#29202A'] },
  'warm-neutrals': { label: 'Warm Neutrals', colors: ['#B98E62', '#F4EDE1', '#5D4438', '#C6A15B'] },
  'plum-rose': { label: 'Plum & Dusty Rose', colors: ['#35152D', '#C98591', '#F5EFEA', '#593B4F'] },
  monochrome: { label: 'Modern Monochrome', colors: ['#1E1D21', '#5A5860', '#D7D5DA', '#FFFFFF'] },
};

export function CapsuleWardrobePlanner() {
  const [lifestyle, setLifestyle] = useState<Lifestyle>('work');
  const [styleMood, setStyleMood] = useState<StyleMood>('classic-luxury');
  const [activeCategories, setActiveCategories] = useState<CapsulePiece['category'][]>(ALL_CATEGORIES);
  const [pieces, setPieces] = useState<CapsulePiece[]>(CAPSULE_TEMPLATES.work);
  const [newPieceName, setNewPieceName] = useState('');
  const [newPieceCat, setNewPieceCat] = useState<CapsulePiece['category']>('Tops');

  const handleLifestyleChange = (next: Lifestyle) => {
    setLifestyle(next);
    setPieces(CAPSULE_TEMPLATES[next]);
  };

  const toggleCategory = (cat: CapsulePiece['category']) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter((c) => c !== cat) : prev) : [...prev, cat]
    );
  };

  const visiblePieces = useMemo(
    () => pieces.filter((p) => activeCategories.includes(p.category)),
    [pieces, activeCategories]
  );

  const stats = useMemo(() => {
    const tops = visiblePieces.filter((p) => p.category === 'Tops');
    const bottoms = visiblePieces.filter((p) => p.category === 'Bottoms');
    const layers = visiblePieces.filter((p) => p.category === 'Outerwear');
    const dresses = visiblePieces.filter((p) => p.category === 'Dresses');
    const baseCombos = tops.length * Math.max(1, bottoms.length) * Math.max(1, layers.length + 1);
    const dressCombos = dresses.length * Math.max(1, layers.length + 1);
    return {
      totalItems: visiblePieces.length,
      ownedCount: visiblePieces.filter((p) => p.owned).length,
      possibleOutfits: baseCombos + dressCombos,
      sampleCombos: tops.slice(0, 3).map((top, idx) => {
        const bottom = bottoms[idx % Math.max(1, bottoms.length)];
        const layer = layers[idx % Math.max(1, layers.length)];
        return [top.name, bottom?.name, layer?.name].filter(Boolean).join(' + ');
      }),
    };
  }, [visiblePieces]);

  const handleAddPiece = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPieceName.trim()) return;
    setPieces((prev) => [
      ...prev,
      { id: `${Date.now()}`, category: newPieceCat, name: newPieceName.trim(), owned: false },
    ]);
    if (!activeCategories.includes(newPieceCat)) {
      setActiveCategories((prev) => [...prev, newPieceCat]);
    }
    setNewPieceName('');
  };

  const handleExport = () => {
    const lines = [
      `RajFashionBox — Capsule Wardrobe Plan (${lifestyle.toUpperCase()} / ${STYLE_SWATCHES[styleMood].label})`,
      `Total Pieces: ${stats.totalItems} | Already Owned: ${stats.ownedCount} | Est. Outfit Permutations: ${stats.possibleOutfits}`,
      '',
      ...visiblePieces.map((p) => `[${p.owned ? 'x' : ' '}] (${p.category}) ${p.name}`),
    ];
    downloadTextFile(`capsule-wardrobe-${lifestyle}.txt`, lines.join('\n'));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cap-life" className="block text-xs font-semibold mb-1.5">Lifestyle Focus</label>
          <select
            id="cap-life"
            value={lifestyle}
            onChange={(e) => handleLifestyleChange(e.target.value as Lifestyle)}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
          >
            <option value="work">Work &amp; Tailored Office</option>
            <option value="everyday">Everyday Refined Casual</option>
            <option value="creative">Creative Studio &amp; Smart Casual</option>
            <option value="travel">Minimalist Carry-On Travel</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5">Palette Direction</label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(STYLE_SWATCHES) as StyleMood[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setStyleMood(key)}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                  styleMood === key
                    ? 'border-[#35152D] dark:border-[#C6A15B] bg-[#35152D]/6 dark:bg-[#C6A15B]/12'
                    : 'border-[#29202A]/12 dark:border-white/12 bg-[#FAF7F2] dark:bg-[#17111A]'
                }`}
              >
                <span className="truncate">{STYLE_SWATCHES[key].label}</span>
                <span className="flex -space-x-1 shrink-0">
                  {STYLE_SWATCHES[key].colors.map((hex) => (
                    <span key={hex} className="w-3.5 h-3.5 rounded-full border border-white/80" style={{ backgroundColor: hex }} />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Toggles */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#29202A]/65 dark:text-[#FAF7F2]/65 mr-1">Include Categories:</span>
        {ALL_CATEGORIES.map((cat) => {
          const active = activeCategories.includes(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#35152D] text-[#FAF7F2] border-[#35152D] dark:bg-[#C6A15B] dark:text-[#17111A] dark:border-[#C6A15B]'
                  : 'border-[#29202A]/15 dark:border-white/15 text-[#29202A]/65 dark:text-[#FAF7F2]/65'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 text-center">
        <div>
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Capsule Pieces</p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#35152D] dark:text-[#FAF7F2]">{stats.totalItems}</p>
        </div>
        <div>
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Already Owned</p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#C6A15B]">{stats.ownedCount}</p>
        </div>
        <div>
          <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">Est. Outfit Combos</p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#C98591]">{stats.possibleOutfits}+</p>
        </div>
      </div>

      {/* Add Custom Piece */}
      <form onSubmit={handleAddPiece} className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={newPieceName}
          onChange={(e) => setNewPieceName(e.target.value)}
          placeholder="Add a custom garment to your capsule..."
          className="flex-1 h-10 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
        />
        <select
          value={newPieceCat}
          onChange={(e) => setNewPieceCat(e.target.value as CapsulePiece['category'])}
          aria-label="Custom piece category"
          className="h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15"
        >
          {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Piece
        </button>
      </form>

      {/* Editable Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {visiblePieces.map((piece) => (
          <div
            key={piece.id}
            className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() =>
                setPieces((prev) => prev.map((p) => (p.id === piece.id ? { ...p, owned: !p.owned } : p)))
              }
              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                piece.owned
                  ? 'bg-[#35152D] border-[#35152D] text-white dark:bg-[#C6A15B] dark:border-[#C6A15B] dark:text-[#17111A]'
                  : 'border-[#29202A]/25 dark:border-white/25'
              }`}
              aria-label={`Mark ${piece.name} as ${piece.owned ? 'not owned' : 'owned'}`}
            >
              {piece.owned && <Check className="w-3.5 h-3.5" />}
            </button>

            <input
              type="text"
              value={piece.name}
              onChange={(e) =>
                setPieces((prev) => prev.map((p) => (p.id === piece.id ? { ...p, name: e.target.value } : p)))
              }
              className="flex-1 min-w-0 bg-transparent text-sm font-medium focus:outline-none"
            />

            <span className="text-[11px] font-semibold text-[#C98591] dark:text-[#C6A15B] shrink-0">
              {piece.category}
            </span>

            <button
              type="button"
              onClick={() => setPieces((prev) => prev.filter((p) => p.id !== piece.id))}
              aria-label={`Remove ${piece.name}`}
              className="p-1 text-[#29202A]/45 dark:text-[#FAF7F2]/45 hover:text-red-600 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Curated Sample Outfits */}
      {stats.sampleCombos.length > 0 && (
        <div className="p-4 rounded-xl bg-[#35152D]/[0.04] dark:bg-[#C6A15B]/[0.07] border border-[#35152D]/10 dark:border-[#C6A15B]/20 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#35152D] dark:text-[#C6A15B]">
            Sample Mix-and-Match Outfit Pairings
          </p>
          <ul className="space-y-1.5 text-sm text-[#29202A]/82 dark:text-[#FAF7F2]/82">
            {stats.sampleCombos.map((combo, i) => (
              <li key={i}>
                <strong className="font-mono text-xs mr-2">0{i + 1}.</strong>
                {combo}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export Capsule Checklist
        </button>
        <button
          type="button"
          onClick={() => {
            setPieces(CAPSULE_TEMPLATES[lifestyle]);
            setActiveCategories(ALL_CATEGORIES);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Template
        </button>
      </div>
    </div>
  );
}
