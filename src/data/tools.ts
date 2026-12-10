import { FaqItem } from '../components/FaqAccordion';

export interface ToolExample {
  title: string;
  input: string;
  output: string;
}

export interface ToolSeoSection {
  heading: string;
  paragraphs: string[];
}

export interface FashionToolMeta {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  categoryId: string;
  badgeLabel: string;
  icon: string;
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  keywords: string[];
  seoTitle: string;
  metaDescription: string;
  howToUse: string[];
  examples: ToolExample[];
  seoSections: ToolSeoSection[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const FASHION_TOOLS: FashionToolMeta[] = [
  {
    id: 'outfit-color-combination-generator',
    slug: 'outfit-color-combination-generator',
    name: 'Outfit Color Combination Generator',
    shortDesc: 'Select a base garment shade and generate harmonious outfit palettes with HEX, RGB, and piece-by-piece styling suggestions.',
    longDesc: 'Choose any base clothing colour to compute complementary, analogous, triadic, split-complementary, monochromatic, and luxury neutral outfit combinations using colour wheel geometry.',
    categoryId: 'fashion-colour-tools',
    badgeLabel: 'COLOUR',
    icon: 'Palette',
    featured: true,
    popular: true,
    recentlyAdded: false,
    keywords: ['outfit color combinations', 'clothing color wheel', 'hex color outfit', 'fashion color harmony'],
    seoTitle: 'Outfit Color Combination Generator — RajFashionBox',
    metaDescription: 'Generate harmonious clothing colour combinations from any base garment shade with HEX and RGB swatches and outfit styling roles.',
    howToUse: [
      'Pick a base garment colour using the colour picker, type a HEX code, or select one of the curated luxury fashion shades.',
      'Select a colour theory harmony rule such as Complementary, Analogous, Triadic, Monochromatic, or Luxury Neutral.',
      'Inspect the generated swatches, suggested garment placements (outerwear, top, trousers, accessories), and copy HEX or RGB values with one click.',
    ],
    examples: [
      {
        title: 'Midnight Plum Blazer Evening Look',
        input: 'Base: #35152D · Harmony: Luxury Neutral',
        output: 'Midnight Plum blazer paired with Warm Ivory silk top (#F1EBE1), Champagne Gold jewellery (#C6A15B), and Espresso heels (#392F28).',
      },
      {
        title: 'Classic Navy Smart Casual',
        input: 'Base: #1D2D44 · Harmony: Complementary',
        output: 'Navy trousers balanced with warm Cognac/Amber knitwear accent, crisp ivory shirt, and brushed champagne belt hardware.',
      },
    ],
    seoSections: [
      {
        heading: 'How Colour Theory Applies to Everyday Dressing',
        paragraphs: [
          'Harmonious outfits rely on deliberate relationships around the 360-degree HSL colour wheel. Complementary pairings sit 180 degrees apart to create high-impact visual balance, while analogous palettes stay within 30 degrees for a calm, elongated silhouette.',
          'To keep bold harmonies wearable in real garments, our generator automatically anchors high-saturation hues with low-saturation ivory or charcoal grounding tones—mirroring the classic 60-30-10 wardrobe styling proportion.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does the Outfit Color Combination Generator calculate matching shades?',
        answer: 'It converts your chosen HEX colour into HSL (Hue, Saturation, Lightness) coordinates, rotates the hue according to standard colour-wheel geometry, and adjusts saturation and lightness so each swatch translates realistically to clothing fabrics.',
      },
      {
        question: 'Can I copy the colour codes for moodboards or digital wardrobe notes?',
        answer: 'Yes. Click any HEX or RGB code button to copy it directly to your clipboard, or export the entire palette summary as a clean text sheet.',
      },
    ],
    relatedSlugs: ['fashion-color-matching-tool', 'personal-color-palette-finder', 'fashion-outfit-planner'],
  },
  {
    id: 'personal-color-palette-finder',
    slug: 'personal-color-palette-finder',
    name: 'Personal Color Palette Finder',
    shortDesc: 'Explore subjective seasonal clothing palettes based on your preferred skin undertone, hair depth, and eye shade.',
    longDesc: 'Select optional skin undertone, hair shade, eye colour, and jewellery preference to discover curated wearable colour families with copyable swatches.',
    categoryId: 'fashion-colour-tools',
    badgeLabel: 'COLOUR',
    icon: 'SwatchBook',
    featured: true,
    popular: false,
    recentlyAdded: true,
    keywords: ['personal color palette', 'seasonal color analysis', 'undertone clothing colors'],
    seoTitle: 'Personal Color Palette Finder — RajFashionBox',
    metaDescription: 'Explore flattering seasonal clothing palettes using optional undertone, hair, and eye inputs with copyable HEX swatches.',
    howToUse: [
      'Choose your perceived skin undertone (Warm, Cool, Neutral, Olive, or Unsure).',
      'Select approximate hair depth/tone, eye shade, and preferred metal finish.',
      'Review your suggested seasonal palette, core neutrals, accent colours, and copy any swatch code for future shopping reference.',
    ],
    examples: [
      {
        title: 'Cool Undertone + Deep Espresso Hair',
        input: 'Undertone: Cool · Hair: Deep Brown/Black · Eyes: Dark Brown',
        output: 'Deep Winter direction featuring Midnight Plum, Crisp Ivory, Emerald, Ruby, and Silver/Platinum accents.',
      },
      {
        title: 'Warm Undertone + Medium Golden Brown Hair',
        input: 'Undertone: Warm · Hair: Chestnut/Golden · Eyes: Hazel',
        output: 'Soft Autumn direction featuring Camel, Champagne Gold, Warm Olive, Terracotta, and Cream neutrals.',
      },
    ],
    seoSections: [
      {
        heading: 'A Practical, Non-Dogmatic Approach to Personal Colour',
        paragraphs: [
          'Personal colour draping is inherently subjective and varies significantly with ambient lighting, fabric texture, makeup, and personal taste. Rather than claiming a scientific diagnosis, this finder organizes classic colour-temperature and contrast principles into a helpful starting palette.',
          'Treat the resulting swatches as inspiration when testing fabrics near your face in natural daylight. You can always wear colours outside your suggested season by adjusting neckline depth or pairing them with your favourite core neutrals.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is personal colour analysis scientifically definitive?',
        answer: 'No. Seasonal colour palettes are aesthetic styling frameworks rather than objective scientific measurements. Lighting, fabric sheen, and individual preference play major roles.',
      },
      {
        question: 'Are my selections saved or sent anywhere?',
        answer: 'Everything runs locally inside your browser session and nothing is transmitted to external servers.',
      },
    ],
    relatedSlugs: ['outfit-color-combination-generator', 'fashion-color-matching-tool', 'fashion-style-quiz'],
  },
  {
    id: 'dress-size-calculator',
    slug: 'dress-size-calculator',
    name: 'Dress Size Calculator',
    shortDesc: 'Enter bust, waist, and hip measurements in cm or inches to find approximate US, UK, EU, IT, and AU dress sizes.',
    longDesc: 'Compare your bust, natural waist, and full hip measurements against standard international dress sizing tables to estimate your closest dress size across regions.',
    categoryId: 'clothing-size-tools',
    badgeLabel: 'SIZING',
    icon: 'Ruler',
    featured: true,
    popular: true,
    recentlyAdded: false,
    keywords: ['dress size calculator', 'bust waist hip size', 'international dress size chart'],
    seoTitle: 'Dress Size Calculator (US, UK, EU, AU, IT) — RajFashionBox',
    metaDescription: 'Estimate your approximate dress size from bust, waist, and hip measurements across US, UK, EU, IT, AU, and International charts.',
    howToUse: [
      'Switch between Centimetres (cm) and Inches (in) depending on your measuring tape.',
      'Enter your bust, natural waist, and fullest hip measurements along with your preferred regional chart.',
      'Inspect your closest overall size match, see how each individual measurement aligns, and check fit guidance if you fall between sizes.',
    ],
    examples: [
      {
        title: 'Standard Medium Proportion',
        input: 'Bust: 93 cm · Waist: 75 cm · Hips: 101 cm · Region: US',
        output: 'Approximate Dress Size: US 8 (UK 12 / EU 40 / IT 44 / International M).',
      },
      {
        title: 'Between-Sizes Guidance',
        input: 'Bust: 86 cm · Waist: 68 cm · Hips: 99 cm · Region: UK',
        output: 'Fitted bodice styles match UK 8; tailored sheath dresses should accommodate hip measurement around UK 10.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Brand Dress Sizing Varies',
        paragraphs: [
          'Ready-to-wear labels draft garments using different fit models, ease allowances, and fabric stretch profiles. A tailored woven silk dress requires noticeably more ease than a ribbed jersey knit.',
          'When your bust, waist, and hip measurements span two sizes, tailor to the largest critical area for structured styles (such as hips for pencil silhouettes or bust for fitted bodices) and alter minor excess as needed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this calculator guarantee an exact fit across all brands?',
        answer: 'No. Every fashion house maintains its own grading table and vanity-sizing conventions. Always cross-check our approximate estimate with the specific retailer garment chart.',
      },
      {
        question: 'Should I measure tightly or loosely for a dress size?',
        answer: 'Hold a soft cloth measuring tape parallel to the floor so it rests smoothly against your body without digging in or drooping.',
      },
    ],
    relatedSlugs: ['clothing-size-converter', 'body-measurement-calculator', 'bra-size-calculator'],
  },
  {
    id: 'body-measurement-calculator',
    slug: 'body-measurement-calculator',
    name: 'Body Measurement Calculator',
    shortDesc: 'Record, convert, and track private body measurements locally in cm or inches with history logs and CSV/JSON export.',
    longDesc: 'Maintain a private, local-only measurement journal for tailoring and online shopping. Store dated entries in your browser, toggle seamlessly between centimetres and inches, and export anytime.',
    categoryId: 'clothing-size-tools',
    badgeLabel: 'SIZING',
    icon: 'UserCheck',
    featured: false,
    popular: true,
    recentlyAdded: false,
    keywords: ['body measurement tracker', 'tailoring measurements log', 'cm to inches clothing measurements'],
    seoTitle: 'Body Measurement Calculator & Local Tracker — RajFashionBox',
    metaDescription: 'Privately save, convert between cm and inches, and export your clothing body measurements locally in your browser.',
    howToUse: [
      'Choose Centimetres (cm) or Inches (in) and enter a label such as "Autumn Tailoring" or "2026 Baseline".',
      'Fill in any combination of measurements (bust/chest, waist, hip, shoulder, sleeve, inseam, neck, height).',
      'Save locally to view your timestamped history, compare changes over time, export to CSV/JSON, or clear all stored entries at any moment.',
    ],
    examples: [
      {
        title: 'Tailoring Reference Log',
        input: 'Label: Suit Fitting · Chest: 100 cm · Waist: 84 cm · Inseam: 81 cm',
        output: 'Instant dual-unit readout (39.4" Chest / 33.1" Waist / 31.9" Inseam) saved strictly in local browser storage.',
      },
    ],
    seoSections: [
      {
        heading: 'Privacy-First Personal Measurement Records',
        paragraphs: [
          'Body measurements are personal data. RajFashionBox never transmits your entries to a remote server or third-party analytics tool—your records stay exclusively in your browser localStorage until you export or delete them.',
          'Keeping an up-to-date measurement sheet eliminates guesswork when comparing international online store charts or commissioning custom alterations.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where are my saved body measurements stored?',
        answer: 'They are saved strictly in your browser localStorage on your own device. You can delete individual records or clear all data in one click.',
      },
      {
        question: 'Can I switch units after saving measurements?',
        answer: 'Yes. All stored entries convert cleanly between centimetres and inches without losing precision.',
      },
    ],
    relatedSlugs: ['dress-size-calculator', 'sewing-measurement-converter', 'clothing-fabric-calculator'],
  },
  {
    id: 'clothing-size-converter',
    slug: 'clothing-size-converter',
    name: 'Clothing Size Converter',
    shortDesc: 'Convert women’s, men’s, and children’s clothing sizes across US, UK, EU, IT, JP, AU, and International systems.',
    longDesc: 'Instantly translate garment labels between US, UK, European, Italian, Japanese, Australian, and International letter sizes with clear separation between women’s, men’s, and children’s charts.',
    categoryId: 'clothing-size-tools',
    badgeLabel: 'SIZING',
    icon: 'ArrowLeftRight',
    featured: true,
    popular: true,
    recentlyAdded: false,
    keywords: ['clothing size converter', 'US to UK EU size', 'international clothing size chart'],
    seoTitle: 'International Clothing Size Converter (US, UK, EU, JP, AU) — RajFashionBox',
    metaDescription: 'Convert women’s, men’s, and children’s clothing sizes across US, UK, EU, IT, JP, and AU sizing systems with full reference tables.',
    howToUse: [
      'Select the garment category: Women’s, Men’s, or Children’s sizing.',
      'Choose your starting regional sizing system (e.g., US, UK, EU, IT, JP, AU, or International) and pick your size.',
      'Read the equivalent regional sizes immediately and reference the complete conversion matrix below.',
    ],
    examples: [
      {
        title: 'Women’s Coat Conversion',
        input: 'Women’s · Source: US 6',
        output: 'UK 10 · EU 38 · IT 42 · AU 10 · JP 9 · International S/M.',
      },
      {
        title: 'Men’s Blazer Conversion',
        input: 'Men’s · Source: US/UK 40',
        output: 'EU 50 · IT 50 · AU 40 · JP L · International M/L.',
      },
    ],
    seoSections: [
      {
        heading: 'Understanding International Clothing Size Offsets',
        paragraphs: [
          'Women’s numerical sizing typically offsets by +4 from US to UK/AU (US 6 ≈ UK 10) and +32 from US to standard EU (US 6 ≈ EU 38), whereas Italian women’s sizes generally run 4 numbers higher than EU.',
          'Men’s tailored chest sizing in the US and UK is based on chest circumference in inches (e.g., 40), while European and Italian tailoring adds 10 (e.g., 50). Always treat conversions as close approximations and check garment measurements for fitted pieces.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why do EU and Italian women’s sizes differ by 4?',
        answer: 'Italian tailoring uses its own traditional numerical progression where IT 42 corresponds roughly to EU 38 (French/German 38) and US 6.',
      },
      {
        question: 'Are children’s EU sizes based on age or height?',
        answer: 'European children’s sizes (such as 98, 104, 116, 128) correspond directly to the child’s height in centimetres rather than age alone.',
      },
    ],
    relatedSlugs: ['dress-size-calculator', 'shoe-size-converter', 'body-measurement-calculator'],
  },
  {
    id: 'shoe-size-converter',
    slug: 'shoe-size-converter',
    name: 'Shoe Size Converter',
    shortDesc: 'Convert adult women’s, adult men’s, and children’s shoe sizes across US, UK, EU, JP, and exact foot length in cm.',
    longDesc: 'Translate footwear sizes across US, UK, EU, and Japanese Mondopoint (cm) charts—or enter your measured foot length in centimetres or inches to find your closest international shoe size.',
    categoryId: 'fashion-accessories-tools',
    badgeLabel: 'FOOTWEAR',
    icon: 'Footprints',
    featured: true,
    popular: true,
    recentlyAdded: false,
    keywords: ['shoe size converter', 'foot length cm to EU US UK', 'international shoe size chart'],
    seoTitle: 'International Shoe Size Converter (US, UK, EU, CM) — RajFashionBox',
    metaDescription: 'Convert women’s, men’s, and children’s shoe sizes across US, UK, EU, JP, and centimetre foot-length measurements.',
    howToUse: [
      'Select Women’s, Men’s, or Children’s footwear charts.',
      'Either enter your measured heel-to-toe foot length (in cm or inches) OR pick a known shoe size in US, UK, EU, or JP.',
      'Review the approximate cross-regional conversions and full size reference chart.',
    ],
    examples: [
      {
        title: 'Foot Length to International Women’s Size',
        input: 'Women’s · Foot Length: 24.5 cm',
        output: 'US 7.5 · UK 5 · EU 38.5 · JP 24.5.',
      },
      {
        title: 'Men’s EU to US/UK Sneaker Conversion',
        input: 'Men’s · Source: EU 43',
        output: 'US 9.5 · UK 8.5 · JP 27.5 · Approx. Foot Length 27.5 cm.',
      },
    ],
    seoSections: [
      {
        heading: 'Measuring Foot Length for Accurate Online Shoe Sizing',
        paragraphs: [
          'Because athletic brands, luxury leather loafers, and dress boots use different shoe lasts and toe-box shapes, centimetre foot length (Mondopoint/JP) is the most reliable cross-brand anchor.',
          'Measure your feet late in the afternoon while standing evenly on paper with the socks you intend to wear. Mark the back of your heel and the tip of your longest toe, then measure the larger foot.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does the same EU size map to different US numbers for men and women?',
        answer: 'US men’s and women’s shoe scales are offset by roughly 1.5 sizes for the same foot length, whereas EU sizing uses a single unified Paris-point scale across adults.',
      },
      {
        question: 'Should I size up for narrow or pointed-toe shoes?',
        answer: 'Many wearers go up half a size in pointed heels, structured Italian dress shoes, or running sneakers to allow comfortable toe clearance.',
      },
    ],
    relatedSlugs: ['clothing-size-converter', 'ring-size-converter', 'dress-size-calculator'],
  },
  {
    id: 'bra-size-calculator',
    slug: 'bra-size-calculator',
    name: 'Bra Size Calculator',
    shortDesc: 'Estimate approximate US, UK, EU, and FR bra sizes plus sister sizes privately using clearly documented band-and-bust methods.',
    longDesc: 'Calculate an approximate bra size from snug underbust and full bust measurements using either the Modern (+0) or Traditional (+4) method, without storing sensitive measurements.',
    categoryId: 'clothing-size-tools',
    badgeLabel: 'SIZING',
    icon: 'Heart',
    featured: false,
    popular: true,
    recentlyAdded: false,
    keywords: ['bra size calculator', 'sister size calculator', 'underbust bust bra chart'],
    seoTitle: 'Bra Size Calculator (US, UK, EU, FR & Sister Sizes) — RajFashionBox',
    metaDescription: 'Privately estimate approximate US, UK, EU, and FR bra sizes and sister sizes using documented band and bust sizing methods.',
    howToUse: [
      'Select Centimetres (cm) or Inches (in) and choose your preferred calculation method (Modern +0 or Traditional +4).',
      'Enter your snug ribcage underbust measurement and your fullest bust measurement.',
      'Review the estimated US, UK, EU, and FR sizes along with equivalent sister sizes. Nothing entered is saved to storage.',
    ],
    examples: [
      {
        title: 'Modern (+0) Sizing Calculation',
        input: 'Underbust: 32 in · Full Bust: 36 in · Method: Modern (+0)',
        output: 'Band 32, Difference 4" → Approx. US 32D / UK 32D / EU 70D / FR 85D (Sister Sizes: 30DD, 34C).',
      },
    ],
    seoSections: [
      {
        heading: 'Modern (+0) vs Traditional (+4) Bra Sizing Methods',
        paragraphs: [
          'Modern lingerie fitters generally match the band number closely to your snug underbust measurement in inches (the +0 method) because contemporary elastic bands stretch significantly and provide most of the support.',
          'Older mass-market charts occasionally add 4 or 5 inches to the underbust (the +4 method). Because cup construction, wire width, and band elasticity vary dramatically by brand and country, treat any calculated result as a practical fitting-room starting point.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does RajFashionBox save or log my bra measurements?',
        answer: 'No. This calculator intentionally performs all math transiently in memory and never saves measurements to localStorage or sends them anywhere.',
      },
      {
        question: 'What are sister sizes?',
        answer: 'Sister sizes hold approximately the same cup volume across adjacent band sizes—going down one band size and up one cup letter (or up one band size and down one cup letter).',
      },
    ],
    relatedSlugs: ['dress-size-calculator', 'body-measurement-calculator', 'clothing-size-converter'],
  },
  {
    id: 'ring-size-converter',
    slug: 'ring-size-converter',
    name: 'Ring Size Converter',
    shortDesc: 'Convert inner ring diameter (mm), inner circumference (mm), or known sizes across US/CA, UK/AU, EU/ISO, JP, and IN.',
    longDesc: 'Accurately translate ring measurements from inside diameter or finger circumference in millimetres into international US, UK, EU/ISO, Japanese, and Indian ring sizing standards.',
    categoryId: 'fashion-accessories-tools',
    badgeLabel: 'JEWELLERY',
    icon: 'Gem',
    featured: false,
    popular: false,
    recentlyAdded: true,
    keywords: ['ring size converter', 'mm to US UK EU ring size', 'ring diameter circumference chart'],
    seoTitle: 'International Ring Size Converter (mm, US, UK, EU, JP, IN) — RajFashionBox',
    metaDescription: 'Convert ring inner diameter, circumference in mm, or regional ring sizes across US, UK, EU/ISO, JP, and India charts.',
    howToUse: [
      'Choose whether to convert from Inside Diameter (mm), Inner Circumference (mm), or a Known Regional Size.',
      'Enter your measurement or select your size to view the nearest international equivalents immediately.',
      'Compare against the complete millimetre-to-international table below.',
    ],
    examples: [
      {
        title: 'Existing Ring Diameter Measurement',
        input: 'Inside Diameter: 17.3 mm',
        output: 'Circumference ~54.4 mm · US 7 · UK N½ · EU/ISO 54.5 · JP/IN 14.',
      },
    ],
    seoSections: [
      {
        heading: 'Factors That Affect Ring Fit Accuracy',
        paragraphs: [
          'Ring sizing is sensitive to fractions of a millimetre—a 0.4 mm change in diameter equals roughly half a US size. Finger circumference also fluctuates slightly with warm weather, hydration, and time of day.',
          'Wider bands (over 5 mm) feel noticeably snugger than delicate thin bands and often require moving up a quarter to half size. For high-value jewellery, always confirm with a physical jeweller’s ring mandrel or sizer.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is measuring an existing ring or wrapping paper around my finger more accurate?',
        answer: 'Measuring the inside diameter of a well-fitting ring with digital calipers or a crisp millimetre ruler is usually more consistent than paper strips, which can stretch or slip.',
      },
      {
        question: 'What is the EU/ISO ring size number?',
        answer: 'The ISO 8653 European ring size standard corresponds directly to the inner circumference of the ring in millimetres.',
      },
    ],
    relatedSlugs: ['shoe-size-converter', 'clothing-size-converter', 'outfit-cost-calculator'],
  },
  {
    id: 'fashion-outfit-planner',
    slug: 'fashion-outfit-planner',
    name: 'Fashion Outfit Planner',
    shortDesc: 'Build and customize complete outfits by occasion, manual weather preference, garment style, and colour palette, then save or export.',
    longDesc: 'Select your occasion, expected weather preference, garment type, and preferred colours to generate structured, fully editable outfit combinations that you can save locally or export.',
    categoryId: 'outfit-planning-tools',
    badgeLabel: 'OUTFITS',
    icon: 'CalendarDays',
    featured: true,
    popular: false,
    recentlyAdded: true,
    keywords: ['fashion outfit planner', 'daily outfit builder', 'occasion outfit generator'],
    seoTitle: 'Fashion Outfit Planner — Build & Save Custom Outfits | RajFashionBox',
    metaDescription: 'Plan editable outfits by occasion, weather preference, clothing style, and colour palette. Save locally or export your lookbook.',
    howToUse: [
      'Choose your occasion (Work, Casual, Evening Dinner, Wedding Guest, Travel, or Creative Studio) and manual weather preference.',
      'Select your preferred clothing silhouette and anchor colours, then click Generate Outfit Suggestion.',
      'Edit any garment slot (top, bottom, outer layer, footwear, accessory, styling notes), save the outfit to your local planner, or export it as a checklist.',
    ],
    examples: [
      {
        title: 'Cool Autumn Evening Dinner',
        input: 'Occasion: Evening · Weather: Cool · Palette: Midnight Plum & Champagne',
        output: 'Tailored Midnight Plum blazer, Champagne silk camisole, High-waist charcoal trousers, Pointed leather ankle boots, Sculptural gold earrings.',
      },
    ],
    seoSections: [
      {
        heading: 'Structured Outfit Planning Without Decision Fatigue',
        paragraphs: [
          'Breaking an outfit into five clear architectural slots—foundation top, bottom or dress, outer layer, footwear, and finishing accessory—makes it simple to swap pieces while preserving balance.',
          'Note that weather choices in this planner reflect your own manual forecast selection rather than a live weather feed, giving you full control when packing ahead for trips or upcoming events.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does the Fashion Outfit Planner pull live weather data?',
        answer: 'No. You select your expected weather preference manually (Warm, Mild, Cool, Cold, or Rainy) so you can plan outfits in advance for any destination.',
      },
      {
        question: 'Can I customize and save multiple outfits?',
        answer: 'Yes. Every generated garment line is editable, and saved outfits persist locally in your browser with one-click text or JSON export.',
      },
    ],
    relatedSlugs: ['capsule-wardrobe-planner', 'wardrobe-organizer', 'outfit-color-combination-generator'],
  },
  {
    id: 'wardrobe-organizer',
    slug: 'wardrobe-organizer',
    name: 'Wardrobe Organizer',
    shortDesc: 'Catalog your garments locally by category, colour, season, and occasion with instant search, filtering, editing, and CSV/JSON export.',
    longDesc: 'Organize your personal closet directly in your browser. Add clothing items with colour swatches, filter by season or occasion, edit records anytime, and export your wardrobe inventory.',
    categoryId: 'wardrobe-management',
    badgeLabel: 'WARDROBE',
    icon: 'FolderKanban',
    featured: false,
    popular: true,
    recentlyAdded: false,
    keywords: ['wardrobe organizer', 'digital closet inventory', 'clothing tracker browser'],
    seoTitle: 'Wardrobe Organizer — Local Digital Closet Inventory | RajFashionBox',
    metaDescription: 'Catalog clothing items by category, colour, season, and occasion locally in your browser. Search, filter, edit, and export your wardrobe.',
    howToUse: [
      'Add clothing items with a garment name, category (Tops, Bottoms, Outerwear, Dresses, Footwear, Accessories), colour swatch, season, and occasion.',
      'Use the search bar and category/season/occasion filters to locate garments instantly.',
      'Edit or remove items anytime, inspect your category breakdown, and export your full wardrobe catalog to CSV or JSON.',
    ],
    examples: [
      {
        title: 'Seasonal Closet Audit',
        input: 'Filter: Season = Autumn/Winter · Category = Outerwear',
        output: 'Displays all saved coats and blazers with colour tags so you avoid buying duplicate silhouettes.',
      },
    ],
    seoSections: [
      {
        heading: 'Benefits of a Structured Digital Wardrobe Inventory',
        paragraphs: [
          'Most people wear roughly 20–30% of their closet regularly simply because tucked-away pieces are easy to forget. Maintaining a lightweight catalog lets you inspect what you already own before shopping.',
          'Because your wardrobe inventory is saved locally in your browser, you can organize it privately without creating an account and export a clean CSV spreadsheet whenever you want a backup.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is my wardrobe list stored privately?',
        answer: 'Yes. All items remain in your browser localStorage on your device. Use Export CSV or Export JSON whenever you want a portable backup.',
      },
      {
        question: 'Can I load sample items first to test how filtering works?',
        answer: 'Yes. The organizer includes a starter curated set you can edit, replace, or clear completely.',
      },
    ],
    relatedSlugs: ['capsule-wardrobe-planner', 'fashion-outfit-planner', 'fashion-budget-planner'],
  },
  {
    id: 'capsule-wardrobe-planner',
    slug: 'capsule-wardrobe-planner',
    name: 'Capsule Wardrobe Planner',
    shortDesc: 'Design a customizable capsule wardrobe tailored to your lifestyle and aesthetic, with editable item lists and outfit matrices.',
    longDesc: 'Select your lifestyle focus, preferred style direction, and active garment categories to generate a streamlined capsule checklist and calculate mix-and-match outfit combinations.',
    categoryId: 'wardrobe-management',
    badgeLabel: 'CAPSULE',
    icon: 'Briefcase',
    featured: false,
    popular: false,
    recentlyAdded: true,
    keywords: ['capsule wardrobe planner', 'minimalist wardrobe checklist', 'outfit combination calculator'],
    seoTitle: 'Capsule Wardrobe Planner — Build Your Custom Capsule | RajFashionBox',
    metaDescription: 'Build an editable capsule wardrobe checklist based on lifestyle, style direction, and clothing categories with mix-and-match outfit pairings.',
    howToUse: [
      'Choose your primary lifestyle (Work & Tailored, Everyday Casual, Creative Smart Casual, or Carry-On Travel) and preferred colour aesthetic.',
      'Toggle which clothing categories to include (Tops, Bottoms, Layers, Dresses, Footwear, Accessories).',
      'Edit or add custom pieces, view total calculated outfit permutations and curated look suggestions, and export your capsule checklist.',
    ],
    examples: [
      {
        title: '18-Piece Work & Weekend Capsule',
        input: '5 Tops × 3 Bottoms × 2 Layers + 2 Dresses + 3 Footwear + 3 Accessories',
        output: 'Up to 32+ core mix-and-match combinations with editable checklist and downloadable packing/wardrobe sheet.',
      },
    ],
    seoSections: [
      {
        heading: 'How a Cohesive Capsule Wardrobe Multiplies Outfits',
        paragraphs: [
          'A capsule wardrobe succeeds when nearly every top pairs smoothly with every bottom and outer layer. Limiting your core palette to 2–3 grounding neutrals and 1–2 intentional accent shades maximizes interchangeability.',
          'Rather than enforcing a rigid item count, use our editable planner to adapt piece counts to your real climate, laundry cadence, and dress code.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many pieces should a capsule wardrobe include?',
        answer: 'Seasonal capsules typically range from 20 to 35 pieces including footwear and outerwear, while travel capsules often sit between 10 and 15 pieces.',
      },
      {
        question: 'Can I edit or rename suggested capsule pieces?',
        answer: 'Yes. Every item can be toggled, renamed, removed, or supplemented with your own garments and exported as a checklist.',
      },
    ],
    relatedSlugs: ['wardrobe-organizer', 'fashion-outfit-planner', 'fashion-style-quiz'],
  },
  {
    id: 'outfit-cost-calculator',
    slug: 'outfit-cost-calculator',
    name: 'Outfit Cost Calculator',
    shortDesc: 'Tally clothing, footwear, accessory, and tailoring costs, compare planned vs actual expenses, and estimate cost-per-wear.',
    longDesc: 'Add garments, shoes, and accessories to calculate total outfit investment, measure budget variance between planned and actual prices, and estimate real cost-per-wear.',
    categoryId: 'fashion-budget-calculators',
    badgeLabel: 'BUDGET',
    icon: 'Calculator',
    featured: false,
    popular: false,
    recentlyAdded: true,
    keywords: ['outfit cost calculator', 'cost per wear calculator', 'outfit budget tracker'],
    seoTitle: 'Outfit Cost & Cost-Per-Wear Calculator — RajFashionBox',
    metaDescription: 'Calculate total outfit cost across clothing, footwear, and accessories. Compare planned vs actual prices and estimate cost-per-wear.',
    howToUse: [
      'Choose your display currency and add each piece in your outfit (Clothing, Footwear, Accessories, or Tailoring).',
      'Enter both the planned budget price and actual purchase price, plus expected wears per year.',
      'Review total outfit cost, over/under budget variance, category percentages, cost-per-wear, and export the breakdown.',
    ],
    examples: [
      {
        title: 'Wedding Guest Ensemble Breakdown',
        input: 'Dress ($160), Heels ($95), Clutch ($55), Alterations ($30) vs Planned $360',
        output: 'Total Actual: $340 · Under Budget by $20 (5.6% saved) · At 4 wears = $85.00/wear.',
      },
    ],
    seoSections: [
      {
        heading: 'Evaluating True Value With Cost-Per-Wear',
        paragraphs: [
          'Sticker price alone rarely reflects wardrobe value. A well-tailored wool blazer worn 40 times over three years costs far less per wear than an impulse piece worn once.',
          'Tracking planned versus actual outfit expenses side by side helps you allocate more budget to high-mileage staples like footwear and outerwear while curbing accessory overspend.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How is Cost-Per-Wear calculated?',
        answer: 'Cost-Per-Wear divides the actual total cost of an item or full outfit by the number of times you realistically expect to wear it.',
      },
      {
        question: 'Can I export my outfit budget breakdown?',
        answer: 'Yes. You can copy a formatted text summary or download a CSV spreadsheet with every item and variance.',
      },
    ],
    relatedSlugs: ['fashion-budget-planner', 'clothing-discount-calculator', 'fashion-outfit-planner'],
  },
  {
    id: 'clothing-fabric-calculator',
    slug: 'clothing-fabric-calculator',
    name: 'Clothing Fabric Calculator',
    shortDesc: 'Estimate approximate fabric yardage and metres by garment type, dimensions, bolt width, seam allowance, and pattern wastage.',
    longDesc: 'Calculate estimated fabric requirements in metres and yards for dresses, shirts, trousers, skirts, blazers, and totes based on your garment length, width, fabric bolt width, and seam allowances.',
    categoryId: 'sewing-and-fabric-tools',
    badgeLabel: 'FABRIC',
    icon: 'Scissors',
    featured: false,
    popular: false,
    recentlyAdded: true,
    keywords: ['clothing fabric calculator', 'fabric yardage estimator', 'how much fabric for dress'],
    seoTitle: 'Clothing Fabric Calculator (Yards & Metres) — RajFashionBox',
    metaDescription: 'Estimate approximate fabric yardage and metres for dresses, shirts, trousers, and skirts using fabric width, seam allowance, and wastage.',
    howToUse: [
      'Select your garment type (Dress, Shirt/Blouse, Trousers, Skirt, Blazer/Coat, or Tote Bag).',
      'Enter garment length, body circumference/width, fabric bolt width (e.g., 115 cm / 45" or 150 cm / 60"), and seam allowance.',
      'Toggle options for directional print/nap or plaid matching, then review the estimated metres and yards along with transparent calculation notes.',
    ],
    examples: [
      {
        title: 'Midi A-Line Dress on 150 cm Fabric',
        input: 'Length: 115 cm · Hip: 102 cm · Width: 150 cm · Seam: 1.5 cm · Wastage: 10%',
        output: 'Estimated Fabric Needed: ~2.45 metres (2.70 yards) including hem, seam allowances, and layout buffer.',
      },
    ],
    seoSections: [
      {
        heading: 'Important Assumptions Behind Fabric Estimates',
        paragraphs: [
          'Fabric yardage depends heavily on pattern layout efficiency, sleeve fullness, pleats, facings, and whether the textile has a one-way nap (such as velvet or directional floral prints).',
          'This tool provides practical planning estimates for shopping and budgeting—not certified bespoke tailoring specifications. Always consult your physical sewing pattern envelope and pre-wash natural fibres like linen and cotton to account for 3–5% shrinkage.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are these fabric estimates exact professional tailoring specs?',
        answer: 'No. They are transparent mathematical planning estimates based on garment panels, bolt width, seam allowances, and standard wastage buffers. Always check your specific pattern layout before cutting.',
      },
      {
        question: 'Why does narrower 115 cm (45") fabric require more length than 150 cm (60") fabric?',
        answer: 'On wider bolts, front and back panels can often sit side-by-side in a single length; narrower fabrics frequently require stacking panels lengthwise, increasing required yardage.',
      },
    ],
    relatedSlugs: ['sewing-measurement-converter', 'body-measurement-calculator', 'dress-size-calculator'],
  },
  {
    id: 'sewing-measurement-converter',
    slug: 'sewing-measurement-converter',
    name: 'Sewing Measurement Converter',
    shortDesc: 'Convert inches (including 1/8" tailoring fractions), centimetres, millimetres, yards, metres, and feet with selectable precision.',
    longDesc: 'Instantly convert dressmaking and tailoring measurements across inches, fractional inches, centimetres, millimetres, yards, metres, and feet with quick presets for seam allowances and bolt widths.',
    categoryId: 'sewing-and-fabric-tools',
    badgeLabel: 'SEWING',
    icon: 'Compass',
    featured: false,
    popular: false,
    recentlyAdded: false,
    keywords: ['sewing measurement converter', 'inches to cm sewing', 'yards to meters fabric'],
    seoTitle: 'Sewing Measurement Converter (Inches, cm, Yards, Metres) — RajFashionBox',
    metaDescription: 'Convert sewing and fabric measurements between inches, tailoring fractions, cm, mm, yards, and metres with instant copy support.',
    howToUse: [
      'Enter any numeric value and pick its source unit (Inches, Centimetres, Millimetres, Yards, Metres, or Feet).',
      'Adjust decimal precision (1 to 4 decimal places) or click a quick sewing preset such as 5/8" Seam Allowance or 60" Bolt Width.',
      'Copy any converted readout—including the nearest practical 1/8-inch tailoring fraction—with a single click.',
    ],
    examples: [
      {
        title: 'Standard Pattern Seam Allowance',
        input: '0.625 Inches (5/8")',
        output: '1.59 cm · 15.88 mm · 0.0174 yards.',
      },
      {
        title: 'Bolt Fabric Length Conversion',
        input: '2.5 Metres',
        output: '2.73 Yards · 98.43 Inches · 250.00 cm.',
      },
    ],
    seoSections: [
      {
        heading: 'Bridging Imperial and Metric Sewing Patterns',
        paragraphs: [
          'US and vintage patterns typically specify seam allowances in fractional inches (3/8", 1/2", 5/8") and fabric requirements in yards, while European and modern indie patterns use centimetres and metres.',
          'Using exact conversion constants (1 inch = 2.54 cm exactly; 1 yard = 0.9144 m exactly) ensures pattern pieces align smoothly without cumulative drafting drift.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What exact conversion constants does this converter use?',
        answer: 'It uses international SI definitions: 1 inch = 2.54 cm (25.4 mm), 1 foot = 30.48 cm, and 1 yard = 0.9144 metres.',
      },
      {
        question: 'Why does it show nearest 1/8-inch fractions?',
        answer: 'Tailor rulers and cutting mats are marked in eighths and quarters of an inch, making fractional equivalents far easier to mark accurately on fabric than decimals.',
      },
    ],
    relatedSlugs: ['clothing-fabric-calculator', 'body-measurement-calculator', 'dress-size-calculator'],
  },
  {
    id: 'fashion-color-matching-tool',
    slug: 'fashion-color-matching-tool',
    name: 'Fashion Color Matching Tool',
    shortDesc: 'Select up to three garment colours at once to check contrast balance and generate complementary, analogous, and neutral bridge palettes.',
    longDesc: 'Test how two or three clothing pieces interact visually, measure luminance contrast, and unlock curated complementary, analogous, and neutral bridge shades with HEX and RGB codes.',
    categoryId: 'fashion-colour-tools',
    badgeLabel: 'COLOUR',
    icon: 'Palette',
    featured: false,
    popular: true,
    recentlyAdded: false,
    keywords: ['fashion color matching tool', 'match multiple clothing colors', 'complementary analogous clothing palette'],
    seoTitle: 'Fashion Color Matching Tool — Match Multi-Piece Outfits | RajFashionBox',
    metaDescription: 'Match 1 to 3 clothing colours together, inspect contrast harmony, and discover complementary and analogous swatches with HEX and RGB values.',
    howToUse: [
      'Select your primary garment colour and optionally enable a second and third garment shade (e.g., Top + Trousers + Accessories).',
      'Inspect the live colour harmony analysis and contrast rating between your selected garments.',
      'Explore matching Complementary, Analogous, and Neutral Bridge palettes and copy any HEX or RGB code.',
    ],
    examples: [
      {
        title: 'Two-Tone Plum & Dusty Rose Pairing',
        input: 'Piece 1: #35152D (Midnight Plum) · Piece 2: #C98591 (Dusty Rose)',
        output: 'Low-angle Analogous-Tonal harmony with 4.9:1 contrast; recommends Champagne Gold (#C6A15B) or Warm Ivory (#FAF7F2) bridge accents.',
      },
    ],
    seoSections: [
      {
        heading: 'Matching Multiple Garments Without Visual Clutter',
        paragraphs: [
          'When combining two or more coloured pieces, visual polish depends on both hue angle and lightness contrast. Pairing two mid-tone saturated colours often feels competing, whereas pairing one deep muted tone with one soft tinted tone reads effortless.',
          'Our multi-colour matcher computes the angular separation on the colour wheel alongside WCAG-style luminance contrast so you immediately see why two fabrics balance—and which neutral bridge ties them together.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I match just one garment or up to three pieces together?',
        answer: 'Yes. Start with a single piece or toggle on Piece 2 and Piece 3 to test full multi-garment combinations simultaneously.',
      },
      {
        question: 'What is a neutral bridge colour?',
        answer: 'A neutral bridge (such as ivory, camel, charcoal, or espresso) creates visual breathing room between two accent colours so an outfit looks cohesive rather than busy.',
      },
    ],
    relatedSlugs: ['outfit-color-combination-generator', 'personal-color-palette-finder', 'fashion-outfit-planner'],
  },
  {
    id: 'fashion-style-quiz',
    slug: 'fashion-style-quiz',
    name: 'Fashion Style Quiz',
    shortDesc: 'Answer interactive questions about silhouettes, colours, fabrics, and occasions to generate an editable personal style summary.',
    longDesc: 'Explore your wardrobe instincts through a concise 7-question interactive style quiz covering silhouettes, occasions, fabrics, and colour moods—producing a customizable style brief you can edit and export.',
    categoryId: 'personal-styling-tools',
    badgeLabel: 'STYLING',
    icon: 'ClipboardList',
    featured: false,
    popular: false,
    recentlyAdded: true,
    keywords: ['fashion style quiz', 'personal style finder', 'wardrobe aesthetic quiz'],
    seoTitle: 'Fashion Style Quiz — Editable Personal Style Summary | RajFashionBox',
    metaDescription: 'Take our interactive fashion style quiz to explore wardrobe aesthetics, core staples, and an editable personal style brief.',
    howToUse: [
      'Work through 7 concise multiple-choice questions on silhouette, daily occasions, colour comfort, fabrics, shoes, accessories, and wardrobe priorities.',
      'Review your generated style direction, primary & secondary aesthetic influences, and starter staple recommendations.',
      'Edit the style summary directly in the text editor to personalize it, then copy or download your style profile.',
    ],
    examples: [
      {
        title: 'Tailored Minimalist Result',
        input: 'Structured silhouettes · Work/Smart Casual · Neutral & Deep Plum palette · Natural Wool/Silk',
        output: 'Refined Tailored Minimalist suggestion featuring structured blazers, fluid trousers, low-profile leather loafers, and brushed gold hardware.',
      },
    ],
    seoSections: [
      {
        heading: 'Using Style Archetypes as Flexible Guidance',
        paragraphs: [
          'Personal style evolves with your lifestyle, climate, and creative mood. Quiz results are playful, exploratory style suggestions—never definitive personality assessments or rigid dress codes.',
          'Because most wardrobes blend two aesthetics (for example, Classic Tailoring softened with Romantic textures), our summary editor lets you rewrite and save your own custom style statement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is this quiz a scientific personality assessment?',
        answer: 'No. Results are explicitly labelled as exploratory fashion style suggestions meant to help you clarify wardrobe preferences and shopping priorities.',
      },
      {
        question: 'Can I modify the style summary after completing the quiz?',
        answer: 'Yes. You can directly edit the generated style brief, copy it to your notes, or download it as a text file.',
      },
    ],
    relatedSlugs: ['personal-color-palette-finder', 'capsule-wardrobe-planner', 'fashion-outfit-planner'],
  },
  {
    id: 'clothing-discount-calculator',
    slug: 'clothing-discount-calculator',
    name: 'Clothing Discount Calculator',
    shortDesc: 'Calculate final sale prices, stacked promo discounts, optional tax, and total savings across multiple currencies.',
    longDesc: 'Quickly compute exact checkout totals for retail fashion sales, including primary markdowns, additional stackable promo codes, sales tax, quantity, and multi-currency formatting.',
    categoryId: 'fashion-budget-calculators',
    badgeLabel: 'SAVINGS',
    icon: 'Percent',
    featured: false,
    popular: true,
    recentlyAdded: false,
    keywords: ['clothing discount calculator', 'stacked discount percentage', 'fashion sale price calculator'],
    seoTitle: 'Clothing Discount & Stacked Sale Calculator — RajFashionBox',
    metaDescription: 'Calculate final clothing sale prices with stacked additional discounts, tax, quantity, and total savings in multiple currencies.',
    howToUse: [
      'Select your currency format (USD, EUR, GBP, INR, CAD, AUD, or JPY) and enter the original garment price.',
      'Enter the primary discount percentage and, if applicable, an extra promo code percentage (applied sequentially on the discounted price).',
      'Optionally add local sales tax and item quantity to inspect final price, total savings, and effective combined discount.',
    ],
    examples: [
      {
        title: 'Stacked Seasonal Markdown',
        input: 'Original: $240 · Sale: 30% Off · Extra Code: 15% Off · Tax: 0%',
        output: 'Final Price: $142.80 · Total Savings: $97.20 · Effective Combined Discount: 40.5% (not 45%).',
      },
    ],
    seoSections: [
      {
        heading: 'Why Stacked Fashion Discounts Do Not Simply Add Together',
        paragraphs: [
          'When a retailer advertises "30% off plus an extra 20% off sale items", the second discount applies to the already-reduced price rather than the original retail tag. The true combined savings is 44%, not 50%.',
          'Checking the effective discount percentage and final out-the-door price with tax helps you compare competing deals objectively during end-of-season sales.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does the additional discount stack with the primary discount?',
        answer: 'It follows standard retail checkout math: Price × (1 - primary%) × (1 - additional%), then displays both the exact dollar savings and true effective percentage off.',
      },
      {
        question: 'Does the calculator support currencies outside USD?',
        answer: 'Yes. Choose from USD ($), EUR (€), GBP (£), INR (₹), CAD (C$), AUD (A$), and JPY (¥) display formats.',
      },
    ],
    relatedSlugs: ['fashion-budget-planner', 'outfit-cost-calculator', 'wardrobe-organizer'],
  },
  {
    id: 'fashion-budget-planner',
    slug: 'fashion-budget-planner',
    name: 'Fashion Budget Planner',
    shortDesc: 'Plan monthly or seasonal clothing budgets by category, track planned vs actual spending, view remaining balance, and export reports.',
    longDesc: 'Organize your monthly or seasonal fashion spending across wardrobe categories. Track planned allocations against actual purchases, monitor remaining budget in real time, and export detailed reports.',
    categoryId: 'fashion-budget-calculators',
    badgeLabel: 'BUDGET',
    icon: 'PieChart',
    featured: true,
    popular: false,
    recentlyAdded: true,
    keywords: ['fashion budget planner', 'clothing budget calculator', 'wardrobe expense tracker'],
    seoTitle: 'Fashion Budget Planner — Monthly & Seasonal Clothing Budget | RajFashionBox',
    metaDescription: 'Plan monthly or seasonal clothing budgets by category, compare planned vs actual expenses, monitor remaining balance, and export reports.',
    howToUse: [
      'Select your planning period (Monthly or Seasonal), display currency, and total target fashion budget.',
      'Adjust Planned and Actual spending across clothing categories—or add custom categories such as Vintage Finds or Tailoring.',
      'Review remaining budget, allocation breakdown bars, and export your budget report to CSV or JSON.',
    ],
    examples: [
      {
        title: 'Seasonal Autumn Wardrobe Budget',
        input: 'Target Budget: $600 · Actual Spent across 6 categories: $445',
        output: 'Remaining Budget: $155 (74.2% utilized) with clear category-by-category variance and downloadable CSV report.',
      },
    ],
    seoSections: [
      {
        heading: 'Intentional Fashion Budgeting Without Impulse Regret',
        paragraphs: [
          'Assigning dedicated buckets to essentials, outerwear, footwear, accessories, and tailoring prevents a single impulse purchase from crowding out pieces you genuinely need.',
          'Your budget plan stays strictly in your browser localStorage for convenient return visits, and can be reset or exported at the start of every new season.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are my budget numbers stored locally?',
        answer: 'Yes. Your planner updates automatically in your browser localStorage and never leaves your device. You can reset or clear it anytime.',
      },
      {
        question: 'Can I add my own clothing spending categories?',
        answer: 'Yes. Add custom categories, edit planned and actual amounts inline, or remove categories you do not need.',
      },
    ],
    relatedSlugs: ['outfit-cost-calculator', 'clothing-discount-calculator', 'capsule-wardrobe-planner'],
  },
];

export function getToolBySlug(slug: string): FashionToolMeta | undefined {
  return FASHION_TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categoryId: string): FashionToolMeta[] {
  return FASHION_TOOLS.filter((t) => t.categoryId === categoryId);
}
