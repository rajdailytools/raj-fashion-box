// Documented, standard reference conversion charts for clothing, footwear, bras, and rings.
// All charts clearly note that individual brands vary by cut, fabric stretch, and regional grading.

export interface DressSizeRow {
  intl: string;
  us: string;
  uk: string;
  eu: string;
  au: string;
  it: string;
  bustCm: [number, number];
  waistCm: [number, number];
  hipCm: [number, number];
}

export const DRESS_SIZE_CHART: DressSizeRow[] = [
  { intl: 'XXS', us: '0', uk: '4', eu: '32', au: '4', it: '36', bustCm: [76, 80], waistCm: [58, 62], hipCm: [84, 88] },
  { intl: 'XS', us: '2', uk: '6', eu: '34', au: '6', it: '38', bustCm: [80, 84], waistCm: [62, 66], hipCm: [88, 92] },
  { intl: 'S', us: '4', uk: '8', eu: '36', au: '8', it: '40', bustCm: [84, 88], waistCm: [66, 70], hipCm: [92, 96] },
  { intl: 'S/M', us: '6', uk: '10', eu: '38', au: '10', it: '42', bustCm: [88, 92], waistCm: [70, 74], hipCm: [96, 100] },
  { intl: 'M', us: '8', uk: '12', eu: '40', au: '12', it: '44', bustCm: [92, 96], waistCm: [74, 78], hipCm: [100, 104] },
  { intl: 'M/L', us: '10', uk: '14', eu: '42', au: '14', it: '46', bustCm: [96, 101], waistCm: [78, 83], hipCm: [104, 109] },
  { intl: 'L', us: '12', uk: '16', eu: '44', au: '16', it: '48', bustCm: [101, 106], waistCm: [83, 88], hipCm: [109, 114] },
  { intl: 'XL', us: '14', uk: '18', eu: '46', au: '18', it: '50', bustCm: [106, 112], waistCm: [88, 94], hipCm: [114, 120] },
  { intl: 'XXL', us: '16', uk: '20', eu: '48', au: '20', it: '52', bustCm: [112, 118], waistCm: [94, 100], hipCm: [120, 126] },
  { intl: '3XL', us: '18', uk: '22', eu: '50', au: '22', it: '54', bustCm: [118, 125], waistCm: [100, 107], hipCm: [126, 133] },
];

export interface ClothingConversionRow {
  intl: string;
  us: string;
  uk: string;
  eu: string;
  it: string;
  jp: string;
  au: string;
  chestOrBustCm: string;
}

export const WOMENS_CLOTHING_CONVERSIONS: ClothingConversionRow[] = [
  { intl: 'XXS', us: '0', uk: '4', eu: '32', it: '36', jp: '3', au: '4', chestOrBustCm: '76–80 cm' },
  { intl: 'XS', us: '2', uk: '6', eu: '34', it: '38', jp: '5', au: '6', chestOrBustCm: '80–84 cm' },
  { intl: 'S', us: '4', uk: '8', eu: '36', it: '40', jp: '7', au: '8', chestOrBustCm: '84–88 cm' },
  { intl: 'S/M', us: '6', uk: '10', eu: '38', it: '42', jp: '9', au: '10', chestOrBustCm: '88–92 cm' },
  { intl: 'M', us: '8', uk: '12', eu: '40', it: '44', jp: '11', au: '12', chestOrBustCm: '92–96 cm' },
  { intl: 'M/L', us: '10', uk: '14', eu: '42', it: '46', jp: '13', au: '14', chestOrBustCm: '96–101 cm' },
  { intl: 'L', us: '12', uk: '16', eu: '44', it: '48', jp: '15', au: '16', chestOrBustCm: '101–106 cm' },
  { intl: 'XL', us: '14', uk: '18', eu: '46', it: '50', jp: '17', au: '18', chestOrBustCm: '106–112 cm' },
  { intl: 'XXL', us: '16', uk: '20', eu: '48', it: '52', jp: '19', au: '20', chestOrBustCm: '112–118 cm' },
];

export const MENS_CLOTHING_CONVERSIONS: ClothingConversionRow[] = [
  { intl: 'XS', us: '34', uk: '34', eu: '44', it: '44', jp: 'XS (S-)', au: '34', chestOrBustCm: '86–91 cm' },
  { intl: 'S', us: '36', uk: '36', eu: '46', it: '46', jp: 'S', au: '36', chestOrBustCm: '91–96 cm' },
  { intl: 'M', us: '38', uk: '38', eu: '48', it: '48', jp: 'M', au: '38', chestOrBustCm: '96–101 cm' },
  { intl: 'M/L', us: '40', uk: '40', eu: '50', it: '50', jp: 'L', au: '40', chestOrBustCm: '101–106 cm' },
  { intl: 'L', us: '42', uk: '42', eu: '52', it: '52', jp: 'LL / XL', au: '42', chestOrBustCm: '106–112 cm' },
  { intl: 'XL', us: '44', uk: '44', eu: '54', it: '54', jp: '3L', au: '44', chestOrBustCm: '112–117 cm' },
  { intl: 'XXL', us: '46', uk: '46', eu: '56', it: '56', jp: '4L', au: '46', chestOrBustCm: '117–122 cm' },
  { intl: '3XL', us: '48', uk: '48', eu: '58', it: '58', jp: '5L', au: '48', chestOrBustCm: '122–127 cm' },
];

export const KIDS_CLOTHING_CONVERSIONS: ClothingConversionRow[] = [
  { intl: '2Y', us: '2T', uk: '1.5–2Y', eu: '92', it: '2A', jp: '90', au: '2', chestOrBustCm: 'Height 86–92 cm' },
  { intl: '3Y', us: '3T', uk: '2–3Y', eu: '98', it: '3A', jp: '100', au: '3', chestOrBustCm: 'Height 92–98 cm' },
  { intl: '4Y', us: '4T', uk: '3–4Y', eu: '104', it: '4A', jp: '105', au: '4', chestOrBustCm: 'Height 98–104 cm' },
  { intl: '5Y', us: '5', uk: '4–5Y', eu: '110', it: '5A', jp: '110', au: '5', chestOrBustCm: 'Height 104–110 cm' },
  { intl: '6Y', us: '6', uk: '5–6Y', eu: '116', it: '6A', jp: '120', au: '6', chestOrBustCm: 'Height 110–116 cm' },
  { intl: '8Y', us: '8 (S)', uk: '7–8Y', eu: '128', it: '8A', jp: '130', au: '8', chestOrBustCm: 'Height 122–128 cm' },
  { intl: '10Y', us: '10 (M)', uk: '9–10Y', eu: '140', it: '10A', jp: '140', au: '10', chestOrBustCm: 'Height 134–140 cm' },
  { intl: '12Y', us: '12 (L)', uk: '11–12Y', eu: '152', it: '12A', jp: '150', au: '12', chestOrBustCm: 'Height 146–152 cm' },
];

export interface ShoeSizeRow {
  cm: number;
  us: string;
  uk: string;
  eu: string;
  jp: string;
}

export const WOMENS_SHOE_CHART: ShoeSizeRow[] = [
  { cm: 22.0, us: '5', uk: '2.5', eu: '35.5', jp: '22.0' },
  { cm: 22.5, us: '5.5', uk: '3', eu: '36', jp: '22.5' },
  { cm: 23.0, us: '6', uk: '3.5', eu: '36.5', jp: '23.0' },
  { cm: 23.5, us: '6.5', uk: '4', eu: '37.5', jp: '23.5' },
  { cm: 24.0, us: '7', uk: '4.5', eu: '38', jp: '24.0' },
  { cm: 24.5, us: '7.5', uk: '5', eu: '38.5', jp: '24.5' },
  { cm: 25.0, us: '8', uk: '5.5', eu: '39', jp: '25.0' },
  { cm: 25.5, us: '8.5', uk: '6', eu: '40', jp: '25.5' },
  { cm: 26.0, us: '9', uk: '6.5', eu: '40.5', jp: '26.0' },
  { cm: 26.5, us: '9.5', uk: '7', eu: '41', jp: '26.5' },
  { cm: 27.0, us: '10', uk: '7.5', eu: '42', jp: '27.0' },
  { cm: 27.5, us: '10.5', uk: '8', eu: '42.5', jp: '27.5' },
  { cm: 28.0, us: '11', uk: '8.5', eu: '43', jp: '28.0' },
];

export const MENS_SHOE_CHART: ShoeSizeRow[] = [
  { cm: 24.0, us: '6', uk: '5.5', eu: '38.5', jp: '24.0' },
  { cm: 24.5, us: '6.5', uk: '6', eu: '39', jp: '24.5' },
  { cm: 25.0, us: '7', uk: '6', eu: '40', jp: '25.0' },
  { cm: 25.5, us: '7.5', uk: '6.5', eu: '40.5', jp: '25.5' },
  { cm: 26.0, us: '8', uk: '7', eu: '41', jp: '26.0' },
  { cm: 26.5, us: '8.5', uk: '7.5', eu: '42', jp: '26.5' },
  { cm: 27.0, us: '9', uk: '8', eu: '42.5', jp: '27.0' },
  { cm: 27.5, us: '9.5', uk: '8.5', eu: '43', jp: '27.5' },
  { cm: 28.0, us: '10', uk: '9', eu: '44', jp: '28.0' },
  { cm: 28.5, us: '10.5', uk: '9.5', eu: '44.5', jp: '28.5' },
  { cm: 29.0, us: '11', uk: '10', eu: '45', jp: '29.0' },
  { cm: 29.5, us: '11.5', uk: '10.5', eu: '45.5', jp: '29.5' },
  { cm: 30.0, us: '12', uk: '11', eu: '46', jp: '30.0' },
  { cm: 31.0, us: '13', uk: '12', eu: '47.5', jp: '31.0' },
];

export const KIDS_SHOE_CHART: ShoeSizeRow[] = [
  { cm: 13.0, us: '6C', uk: '5.5', eu: '22', jp: '13.0' },
  { cm: 14.0, us: '7C', uk: '6.5', eu: '23.5', jp: '14.0' },
  { cm: 15.0, us: '8C', uk: '7.5', eu: '25', jp: '15.0' },
  { cm: 16.0, us: '9.5C', uk: '9', eu: '26.5', jp: '16.0' },
  { cm: 17.0, us: '10.5C', uk: '10', eu: '27.5', jp: '17.0' },
  { cm: 18.0, us: '12C', uk: '11.5', eu: '29.5', jp: '18.0' },
  { cm: 19.0, us: '13C', uk: '12.5', eu: '31', jp: '19.0' },
  { cm: 20.0, us: '1Y', uk: '13.5', eu: '32', jp: '20.0' },
  { cm: 21.0, us: '2Y', uk: '1.5', eu: '33.5', jp: '21.0' },
  { cm: 22.0, us: '3Y', uk: '2.5', eu: '35', jp: '22.0' },
  { cm: 23.0, us: '4.5Y', uk: '4', eu: '36.5', jp: '23.0' },
];

export interface RingSizeRow {
  diameterMm: number;
  circumferenceMm: number;
  us: string;
  uk: string;
  euIso: string;
  jp: string;
  inSize: string;
}

export const RING_SIZE_CHART: RingSizeRow[] = [
  { diameterMm: 14.1, circumferenceMm: 44.2, us: '3', uk: 'F', euIso: '44', jp: '4', inSize: '4' },
  { diameterMm: 14.5, circumferenceMm: 45.5, us: '3.5', uk: 'G', euIso: '45.5', jp: '5', inSize: '5' },
  { diameterMm: 14.9, circumferenceMm: 46.8, us: '4', uk: 'H', euIso: '47', jp: '7', inSize: '7' },
  { diameterMm: 15.3, circumferenceMm: 48.0, us: '4.5', uk: 'I', euIso: '48', jp: '8', inSize: '8' },
  { diameterMm: 15.7, circumferenceMm: 49.3, us: '5', uk: 'J½', euIso: '49', jp: '9', inSize: '9' },
  { diameterMm: 16.1, circumferenceMm: 50.6, us: '5.5', uk: 'K½', euIso: '50.5', jp: '10', inSize: '10' },
  { diameterMm: 16.5, circumferenceMm: 51.9, us: '6', uk: 'L½', euIso: '52', jp: '12', inSize: '12' },
  { diameterMm: 16.9, circumferenceMm: 53.1, us: '6.5', uk: 'M½', euIso: '53', jp: '13', inSize: '13' },
  { diameterMm: 17.3, circumferenceMm: 54.4, us: '7', uk: 'N½', euIso: '54.5', jp: '14', inSize: '14' },
  { diameterMm: 17.7, circumferenceMm: 55.7, us: '7.5', uk: 'O½', euIso: '55.5', jp: '15', inSize: '15' },
  { diameterMm: 18.1, circumferenceMm: 57.0, us: '8', uk: 'P½', euIso: '57', jp: '16', inSize: '16' },
  { diameterMm: 18.5, circumferenceMm: 58.3, us: '8.5', uk: 'Q½', euIso: '58.5', jp: '17', inSize: '17' },
  { diameterMm: 18.9, circumferenceMm: 59.5, us: '9', uk: 'R½', euIso: '59.5', jp: '18', inSize: '18' },
  { diameterMm: 19.4, circumferenceMm: 60.8, us: '9.5', uk: 'S½', euIso: '61', jp: '19', inSize: '19' },
  { diameterMm: 19.8, circumferenceMm: 62.1, us: '10', uk: 'T½', euIso: '62', jp: '20', inSize: '20' },
  { diameterMm: 20.2, circumferenceMm: 63.4, us: '10.5', uk: 'U½', euIso: '63.5', jp: '22', inSize: '22' },
  { diameterMm: 20.6, circumferenceMm: 64.6, us: '11', uk: 'V½', euIso: '64.5', jp: '23', inSize: '23' },
  { diameterMm: 21.0, circumferenceMm: 65.9, us: '11.5', uk: 'W½', euIso: '66', jp: '24', inSize: '24' },
  { diameterMm: 21.4, circumferenceMm: 67.2, us: '12', uk: 'Y', euIso: '67', jp: '25', inSize: '25' },
  { diameterMm: 22.2, circumferenceMm: 69.7, us: '13', uk: 'Z+1', euIso: '70', jp: '27', inSize: '27' },
];

export const US_CUP_PROGRESSION = ['AA', 'A', 'B', 'C', 'D', 'DD (E)', 'DDD (F)', 'G', 'H', 'I', 'J'];
export const UK_CUP_PROGRESSION = ['AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'FF', 'G', 'GG'];
export const EU_CUP_PROGRESSION = ['AA', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

export function calculateBraSize(
  underbustIn: number,
  bustIn: number,
  method: 'modern' | 'traditional'
) {
  let bandUs: number;
  if (method === 'modern') {
    bandUs = Math.round(underbustIn / 2) * 2;
  } else {
    const rounded = Math.round(underbustIn);
    bandUs = rounded % 2 === 0 ? rounded + 4 : rounded + 5;
  }
  bandUs = Math.max(28, Math.min(52, bandUs));

  const diff = Math.max(0, Math.round(bustIn - bandUs));
  const cupIndex = Math.max(0, Math.min(US_CUP_PROGRESSION.length - 1, diff));

  const euBand = Math.round(((bandUs - 28) * 2.54 + 60) / 5) * 5;
  const frBand = euBand + 15;

  const sisterUpBand = bandUs + 2;
  const sisterUpCup = cupIndex > 0 ? US_CUP_PROGRESSION[cupIndex - 1] : null;
  const sisterDownBand = bandUs - 2;
  const sisterDownCup = cupIndex < US_CUP_PROGRESSION.length - 1 ? US_CUP_PROGRESSION[cupIndex + 1] : null;

  return {
    us: `${bandUs}${US_CUP_PROGRESSION[cupIndex]}`,
    uk: `${bandUs}${UK_CUP_PROGRESSION[cupIndex]}`,
    eu: `${euBand}${EU_CUP_PROGRESSION[cupIndex]}`,
    fr: `${frBand}${EU_CUP_PROGRESSION[cupIndex]}`,
    bandUs,
    cupDiffIn: Number((bustIn - bandUs).toFixed(1)),
    sisterSizes: [
      sisterDownBand >= 28 && sisterDownCup ? `${sisterDownBand}${sisterDownCup}` : null,
      sisterUpBand <= 52 && sisterUpCup ? `${sisterUpBand}${sisterUpCup}` : null,
    ].filter(Boolean) as string[],
  };
}
