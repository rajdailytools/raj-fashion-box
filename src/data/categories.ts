export interface Category {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'clothing-size-tools',
    slug: 'clothing-size-tools',
    name: 'Clothing Size Tools',
    shortLabel: 'SIZING',
    description: 'Calculate approximate dress, bra, body, and international clothing sizes across US, UK, EU, and regional charts.',
    icon: 'Ruler',
  },
  {
    id: 'fashion-colour-tools',
    slug: 'fashion-colour-tools',
    name: 'Fashion Colour Tools',
    shortLabel: 'COLOUR',
    description: 'Build harmonious outfit colour palettes, explore undertone colour families, and copy exact HEX and RGB swatch codes.',
    icon: 'Palette',
  },
  {
    id: 'outfit-planning-tools',
    slug: 'outfit-planning-tools',
    name: 'Outfit Planning Tools',
    shortLabel: 'OUTFITS',
    description: 'Plan structured outfits for occasions and seasonal preferences with customizable, exportable wardrobe combinations.',
    icon: 'Shirt',
  },
  {
    id: 'wardrobe-management',
    slug: 'wardrobe-management',
    name: 'Wardrobe Management',
    shortLabel: 'WARDROBE',
    description: 'Catalog garments locally, organize items by season and occasion, and assemble cohesive capsule wardrobes.',
    icon: 'Layers',
  },
  {
    id: 'fashion-budget-calculators',
    slug: 'fashion-budget-calculators',
    name: 'Fashion Budget Calculators',
    shortLabel: 'BUDGET',
    description: 'Track seasonal clothing budgets, calculate stacked discounts, and compare planned versus actual outfit spending.',
    icon: 'Wallet',
  },
  {
    id: 'sewing-and-fabric-tools',
    slug: 'sewing-and-fabric-tools',
    name: 'Sewing and Fabric Tools',
    shortLabel: 'SEWING',
    description: 'Estimate yardage and metreage for garments with seam allowances and convert precision sewing units instantly.',
    icon: 'Scissors',
  },
  {
    id: 'fashion-accessories-tools',
    slug: 'fashion-accessories-tools',
    name: 'Fashion Accessories Tools',
    shortLabel: 'ACCESSORIES',
    description: 'Convert international ring sizes from diameter or circumference and match footwear sizes using accurate foot-length charts.',
    icon: 'Gem',
  },
  {
    id: 'personal-styling-tools',
    slug: 'personal-styling-tools',
    name: 'Personal Styling Tools',
    shortLabel: 'STYLING',
    description: 'Explore personal aesthetic profiles and editable style summaries tailored to your daily lifestyle and preferences.',
    icon: 'Sparkles',
  },
];

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.id === id || cat.slug === id);
}
