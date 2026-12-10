import React, { useState } from 'react';
import { Download, Info, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { downloadTextFile, readStorage, STORAGE_KEYS, writeStorage } from '../../utils/storage';

interface SavedOutfit {
  id: string;
  title: string;
  occasion: string;
  weather: string;
  palette: string;
  top: string;
  bottom: string;
  layer: string;
  footwear: string;
  accessory: string;
  notes: string;
}

const OCCASIONS = ['Work & Tailored', 'Everyday Casual', 'Evening Dinner', 'Wedding Guest', 'Travel Day', 'Creative Studio'];
const WEATHERS = ['Warm & Sunny', 'Mild / Breezy', 'Cool Autumn', 'Cold Winter', 'Rainy'];
const CLOTHING_TYPES = ['Tailored Separates', 'Dress / One-Piece', 'Relaxed Smart Casual', 'Layered Knitwear'];
const PALETTES = ['Midnight Plum & Champagne', 'Warm Ivory & Camel', 'Dusty Rose & Charcoal', 'Navy & Crisp White', 'Monochrome Espresso'];

function buildSuggestion(occasion: string, weather: string, clothingType: string, palette: string): Omit<SavedOutfit, 'id'> {
  const isDress = clothingType === 'Dress / One-Piece';
  const isWarm = weather === 'Warm & Sunny';
  const isCold = weather === 'Cold Winter';
  const isRainy = weather === 'Rainy';

  const colorLead = palette.split('&')[0].trim();
  const colorAccent = palette.split('&')[1]?.trim() || 'Champagne Gold';

  const top = isDress
    ? `${colorLead} ${isWarm ? 'sleeveless silk midi dress' : 'tailored knit midi dress'}`
    : occasion === 'Work & Tailored'
    ? `${colorAccent} silk blouse or crisp structured shirt`
    : `${colorAccent} fine-gauge knit top`;

  const bottom = isDress
    ? 'Matching slip lining or structured waist belt'
    : occasion === 'Everyday Casual' || occasion === 'Travel Day'
    ? `${colorLead} high-waist wide-leg trousers or dark denim`
    : `${colorLead} pleated tailored wool trousers`;

  const layer = isWarm
    ? `Lightweight ${colorLead.toLowerCase()} linen drape or optional sheer scarf`
    : isCold
    ? `Long ${colorLead.toLowerCase()} double-breasted wool overcoat`
    : isRainy
    ? `Water-resistant belted trench coat in ${colorAccent.toLowerCase()}`
    : `Structured ${colorLead.toLowerCase()} tailored blazer`;

  const footwear =
    occasion === 'Evening Dinner' || occasion === 'Wedding Guest'
      ? `Pointed ${colorAccent.toLowerCase()} or espresso leather slingback heels`
      : occasion === 'Travel Day'
      ? 'Cushioned minimalist leather loafers or clean low-profile trainers'
      : isRainy || isCold
      ? 'Weather-treated smooth leather ankle boots'
      : 'Low-block suede loafers or sleek mules';

  const accessory = `${colorAccent} minimalist earrings, structured leather tote or clutch, and tonal leather belt`;

  return {
    title: `${occasion} — ${palette}`,
    occasion,
    weather,
    palette,
    top,
    bottom,
    layer,
    footwear,
    accessory,
    notes: `Built for ${occasion.toLowerCase()} under manually selected ${weather.toLowerCase()} preference.`,
  };
}

export function FashionOutfitPlanner() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [weather, setWeather] = useState(WEATHERS[2]);
  const [clothingType, setClothingType] = useState(CLOTHING_TYPES[0]);
  const [palette, setPalette] = useState(PALETTES[0]);

  const [draft, setDraft] = useState<Omit<SavedOutfit, 'id'>>(() =>
    buildSuggestion(OCCASIONS[0], WEATHERS[2], CLOTHING_TYPES[0], PALETTES[0])
  );

  const [savedPlans, setSavedPlans] = useState<SavedOutfit[]>(() =>
    readStorage<SavedOutfit[]>(STORAGE_KEYS.OUTFIT_PLANS, [])
  );

  const handleGenerate = () => {
    setDraft(buildSuggestion(occasion, weather, clothingType, palette));
  };

  const handleSave = () => {
    const newPlan: SavedOutfit = { ...draft, id: `${Date.now()}` };
    const next = [newPlan, ...savedPlans];
    setSavedPlans(next);
    writeStorage(STORAGE_KEYS.OUTFIT_PLANS, next);
  };

  const handleDelete = (id: string) => {
    const next = savedPlans.filter((p) => p.id !== id);
    setSavedPlans(next);
    writeStorage(STORAGE_KEYS.OUTFIT_PLANS, next);
  };

  const handleExportCurrent = () => {
    const text = [
      `RajFashionBox — Outfit Plan: ${draft.title}`,
      `Occasion: ${draft.occasion} | Weather Preference: ${draft.weather} | Palette: ${draft.palette}`,
      '',
      `Top / Dress: ${draft.top}`,
      `Bottom: ${draft.bottom}`,
      `Outer Layer: ${draft.layer}`,
      `Footwear: ${draft.footwear}`,
      `Accessories: ${draft.accessory}`,
      `Styling Notes: ${draft.notes}`,
    ].join('\n');
    downloadTextFile('outfit-plan.txt', text);
  };

  const handleReset = () => {
    setOccasion(OCCASIONS[0]);
    setWeather(WEATHERS[2]);
    setClothingType(CLOTHING_TYPES[0]);
    setPalette(PALETTES[0]);
    setDraft(buildSuggestion(OCCASIONS[0], WEATHERS[2], CLOTHING_TYPES[0], PALETTES[0]));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div>
          <label htmlFor="op-occ" className="block text-xs font-semibold mb-1.5">Occasion</label>
          <select id="op-occ" value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="op-weather" className="block text-xs font-semibold mb-1.5">Weather Preference (Manual)</label>
          <select id="op-weather" value={weather} onChange={(e) => setWeather(e.target.value)} className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            {WEATHERS.map((w) => <option key={w}>{w}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="op-type" className="block text-xs font-semibold mb-1.5">Clothing Silhouette</label>
          <select id="op-type" value={clothingType} onChange={(e) => setClothingType(e.target.value)} className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            {CLOTHING_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="op-pal" className="block text-xs font-semibold mb-1.5">Preferred Colours</label>
          <select id="op-pal" value={palette} onChange={(e) => setPalette(e.target.value)} className="w-full h-10 px-3 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
            {PALETTES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Generate Editable Outfit
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#35152D]/25 dark:border-[#C6A15B]/40 text-[#35152D] dark:text-[#C6A15B] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Save to My Plans
        </button>
        <button
          type="button"
          onClick={handleExportCurrent}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export Plan
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>

      {/* Editable Outfit Card */}
      <div className="p-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-4">
        <div>
          <label htmlFor="draft-title" className="block text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B] mb-1">
            Outfit Name (Editable)
          </label>
          <input
            id="draft-title"
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className="w-full h-10 px-3 rounded-xl font-semibold text-sm bg-white dark:bg-[#211826] border border-[#29202A]/12 dark:border-white/12"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {(
            [
              ['top', 'Top / Main Garment'],
              ['bottom', 'Bottom / Base'],
              ['layer', 'Outerwear / Layer'],
              ['footwear', 'Footwear'],
              ['accessory', 'Accessories'],
              ['notes', 'Personal Styling Notes'],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label htmlFor={`draft-${key}`} className="block text-xs font-semibold mb-1 text-[#29202A]/70 dark:text-[#FAF7F2]/70">
                {label}
              </label>
              <input
                id={`draft-${key}`}
                type="text"
                value={draft[key]}
                onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                className="w-full h-10 px-3 rounded-xl text-sm bg-white dark:bg-[#211826] border border-[#29202A]/12 dark:border-white/12"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Saved Outfits */}
      {savedPlans.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold">Saved Outfit Plans ({savedPlans.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {savedPlans.map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-xl bg-white dark:bg-[#211826] border border-[#29202A]/10 dark:border-white/10 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-sm">{plan.title}</p>
                    <p className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60">
                      {plan.occasion} · {plan.weather}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(plan.id)}
                    aria-label={`Delete ${plan.title}`}
                    className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <ul className="text-xs space-y-1 text-[#29202A]/80 dark:text-[#FAF7F2]/80">
                  <li><strong>Top:</strong> {plan.top}</li>
                  <li><strong>Bottom:</strong> {plan.bottom}</li>
                  <li><strong>Layer:</strong> {plan.layer}</li>
                  <li><strong>Shoes:</strong> {plan.footwear}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          Weather options reflect your manual forecast selection rather than live weather telemetry, allowing you to plan ahead for trips or upcoming events privately in your browser.
        </p>
      </div>
    </div>
  );
}
