import React, { useState } from 'react';
import { Check, Copy, Download, Info, RotateCcw } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../../utils/storage';

type Archetype = 'tailored' | 'minimal' | 'editorial' | 'romantic' | 'relaxed';

interface QuizQuestion {
  id: string;
  prompt: string;
  options: { label: string; score: Archetype }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'silhouette',
    prompt: '1. Which silhouette feels most comfortable on a typical day?',
    options: [
      { label: 'Structured blazers, crisp trousers, and sharp collars', score: 'tailored' },
      { label: 'Clean straight lines with zero excess detail', score: 'minimal' },
      { label: 'Dramatic proportions, statement coats, and contrast', score: 'editorial' },
      { label: 'Soft drape, fluid fabrics, and subtle waist definition', score: 'romantic' },
      { label: 'Relaxed fits, effortless knits, and easy movement', score: 'relaxed' },
    ],
  },
  {
    id: 'occasion',
    prompt: '2. Where do you spend most of your dressed-up hours?',
    options: [
      { label: 'Client meetings, offices, or formal environments', score: 'tailored' },
      { label: 'Hybrid days needing seamless day-to-evening versatility', score: 'minimal' },
      { label: 'Creative studios, gallery visits, and social evenings', score: 'editorial' },
      { label: 'Dinners, celebrations, and intimate gatherings', score: 'romantic' },
      { label: 'Errands, travel, cafés, and casual weekend plans', score: 'relaxed' },
    ],
  },
  {
    id: 'colours',
    prompt: '3. Which wardrobe colour mood draws your eye first?',
    options: [
      { label: 'Navy, charcoal, ivory, and deep plum', score: 'tailored' },
      { label: 'Monochrome stone, warm ivory, taupe, and black', score: 'minimal' },
      { label: 'Deep contrast paired with rich jewel or metallic accents', score: 'editorial' },
      { label: 'Dusty rose, champagne, soft cream, and muted mauve', score: 'romantic' },
      { label: 'Indigo denim, olive, camel, and warm earthy neutrals', score: 'relaxed' },
    ],
  },
  {
    id: 'fabrics',
    prompt: '4. Which textile do you reach for instinctively?',
    options: [
      { label: 'Fine suiting wool and crisp cotton poplin', score: 'tailored' },
      { label: 'Smooth matte jersey, structured crepe, and merino', score: 'minimal' },
      { label: 'Sculptural leather, heavyweight twill, and rich velvet', score: 'editorial' },
      { label: 'Fluid silk satin, soft cashmere, and delicate knit', score: 'romantic' },
      { label: 'Washed linen, heavyweight cotton, and brushed flannel', score: 'relaxed' },
    ],
  },
  {
    id: 'footwear',
    prompt: '5. Pick your ideal everyday footwear:',
    options: [
      { label: 'Polished leather penny loafers or low-block pumps', score: 'tailored' },
      { label: 'Sleek unbranded leather sneakers or square-toe flats', score: 'minimal' },
      { label: 'Architectural ankle boots or sculptural slingbacks', score: 'editorial' },
      { label: 'Soft suede ballet flats or delicate heeled mules', score: 'romantic' },
      { label: 'Cushioned Chelsea boots or broken-in trainers', score: 'relaxed' },
    ],
  },
];

const ARCHETYPE_PROFILES: Record<
  Archetype,
  { title: string; summary: string; staples: string[]; palette: string }
> = {
  tailored: {
    title: 'Modern Tailored Classic',
    summary: 'You gravitate toward clean tailoring, crisp proportions, and timeless outerwear that communicates quiet polish without chasing short-lived trends.',
    staples: ['Single-breasted wool blazer', 'Pleated high-waist trousers', 'Crisp silk or poplin shirt', 'Structured leather loafers'],
    palette: 'Midnight Plum, Warm Ivory, Deep Charcoal, and Brushed Champagne Gold',
  },
  minimal: {
    title: 'Refined Minimalist',
    summary: 'You value clarity, restraint, and high-mileage essentials where fit and fabric quality speak louder than ornamentation.',
    staples: ['Column knit midi dress', 'Unstructured wool coat', 'Tonal fine-gauge knits', 'Minimalist leather tote'],
    palette: 'Alabaster, Warm Taupe, Soft Charcoal, and Clean Espresso',
  },
  editorial: {
    title: 'Contemporary Editorial',
    summary: 'You enjoy expressive proportions, intentional colour contrast, and one bold architectural anchor piece per outfit.',
    staples: ['Oversized structured blazer', 'Wide-leg fluid trousers', 'Sculptural metallic jewellery', 'Statement leather clutch'],
    palette: 'Midnight Plum, Champagne Gold, Jet Black, and Deep Emerald',
  },
  romantic: {
    title: 'Soft Modern Romantic',
    summary: 'You favour tactile, fluid fabrics, graceful drape, and muted pastel-neutral harmony that feels effortlessly poised.',
    staples: ['Bias-cut satin skirt or slip', 'Cashmere wrap cardigan', 'Softly draped silk camisole', 'Delicate gold earrings'],
    palette: 'Dusty Rose, Champagne Silk, Warm Ivory, and Muted Plum',
  },
  relaxed: {
    title: 'Elevated Effortless Casual',
    summary: 'Comfort and breathability lead your wardrobe, refined through cohesive colours and well-kept natural fabrics.',
    staples: ['Classic belted trench coat', 'Straight-leg indigo denim', 'Heavyweight cotton crewneck', 'Suede ankle boots'],
    palette: 'Camel, Warm Ivory, Soft Olive, and Indigo Navy',
  },
};

export function FashionStyleQuiz() {
  const [answers, setAnswers] = useState<Record<string, Archetype>>({});
  const [customSummary, setCustomSummary] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [resultKey, setResultKey] = useState<Archetype>('tailored');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const answeredCount = Object.keys(answers).length;

  const handleGenerate = () => {
    if (answeredCount < QUESTIONS.length) {
      setError(`Please answer all ${QUESTIONS.length} questions (${QUESTIONS.length - answeredCount} remaining).`);
      return;
    }
    setError('');
    const tally: Record<Archetype, number> = { tailored: 0, minimal: 0, editorial: 0, romantic: 0, relaxed: 0 };
    Object.values(answers).forEach((val) => {
      tally[val] += 1;
    });
    const winner = (Object.keys(tally) as Archetype[]).sort((a, b) => tally[b] - tally[a])[0];
    setResultKey(winner);
    const prof = ARCHETYPE_PROFILES[winner];
    setCustomSummary(
      `Style Suggestion: ${prof.title}\n\nOverview: ${prof.summary}\n\nSuggested Palette: ${prof.palette}\n\nCore Wardrobe Staples:\n- ${prof.staples.join('\n- ')}\n\nPersonal Notes: (Edit this summary to reflect your climate, dress code, and favourite pieces.)`
    );
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setCustomSummary('');
    setError('');
  };

  const handleCopy = async () => {
    await copyToClipboard(customSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      {!submitted ? (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#29202A]/65 dark:text-[#FAF7F2]/65">
            <span>Interactive Style Preferences</span>
            <span className="font-mono">{answeredCount} / {QUESTIONS.length} answered</span>
          </div>

          {QUESTIONS.map((q) => (
            <fieldset key={q.id} className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-2.5">
              <legend className="text-sm font-bold text-[#29202A] dark:text-[#FAF7F2] px-1">{q.prompt}</legend>
              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt) => {
                  const active = answers[q.id] === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: opt.score }));
                        setError('');
                      }}
                      className={`px-4 py-2.5 rounded-xl text-left text-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#35152D] text-[#FAF7F2] border-[#35152D] dark:bg-[#C6A15B] dark:text-[#17111A] dark:border-[#C6A15B] font-semibold'
                          : 'bg-white dark:bg-[#211826] border-[#29202A]/12 dark:border-white/12 hover:border-[#C6A15B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleGenerate}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
            >
              Generate Editable Style Summary
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Quiz
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
              Exploratory Style Suggestion
            </p>
            <h3 className="text-2xl font-extrabold text-[#35152D] dark:text-[#FAF7F2]">
              {ARCHETYPE_PROFILES[resultKey].title}
            </h3>
            <p className="text-sm text-[#29202A]/78 dark:text-[#FAF7F2]/78 leading-relaxed">
              {ARCHETYPE_PROFILES[resultKey].summary}
            </p>
          </div>

          <div>
            <label htmlFor="style-summary-editor" className="block text-xs font-semibold uppercase tracking-wider text-[#29202A]/65 dark:text-[#FAF7F2]/65 mb-2">
              Your Editable Personal Style Brief
            </label>
            <textarea
              id="style-summary-editor"
              rows={9}
              value={customSummary}
              onChange={(e) => setCustomSummary(e.target.value)}
              className="w-full p-4 rounded-xl text-sm leading-relaxed bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15 focus:outline-none focus:border-[#35152D] dark:focus:border-[#C6A15B]"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy Summary'}
            </button>
            <button type="button" onClick={() => downloadTextFile('my-fashion-style-summary.txt', customSummary)} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
              <Download className="w-4 h-4" />
              Download TXT
            </button>
            <button type="button" onClick={handleReset} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#29202A]/15 dark:border-white/15 cursor-pointer">
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        </div>
      )}

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
        <p>
          <strong>Style Suggestion Notice:</strong> Results are creative wardrobe suggestions based solely on your selected preferences—not definitive personality assessments. Feel free to edit the brief to blend multiple aesthetics.
        </p>
      </div>
    </div>
  );
}
