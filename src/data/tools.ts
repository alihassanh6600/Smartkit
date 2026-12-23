import {
  Calculator,
  CalendarDays,
  Percent,
  Tag,
  HeartPulse,
  Receipt,
  Type,
  FileText,
  Hash,
  CaseSensitive,
  ListX,
  ArrowLeftRight,
  Ruler,
  Scale,
  Thermometer,
  Sparkles,
  QrCode,
  Dices,
  KeyRound,
  Timer,
  Hourglass,
  Clock,
  type LucideIcon,
} from 'lucide-react';

export type CategorySlug =
  | 'calculators'
  | 'text-tools'
  | 'converters'
  | 'generators'
  | 'productivity';

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  icon: LucideIcon;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortName: string;
  category: CategorySlug;
  categoryLabel: string;
  description: string;
  longDescription: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  icon: LucideIcon;
  isPopular?: boolean;
  isFeatured?: boolean;
  isRecent?: boolean;
  addedDate: string;
  howToUse: string[];
  relatedSlugs: string[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'calculators',
    name: 'Calculators',
    description: 'Accurate math, finance, health, and date calculators for everyday decisions.',
    seoTitle: 'Free Online Calculators – SmartKit',
    seoDescription:
      'Use free browser-based calculators for age, percentages, discounts, BMI, and GST. Instant, accurate results with no sign-up required.',
    icon: Calculator,
  },
  {
    slug: 'text-tools',
    name: 'Text Tools',
    description: 'Count words and characters, switch letter case, and clean duplicate lines fast.',
    seoTitle: 'Free Online Text Tools – SmartKit',
    seoDescription:
      'Analyze and transform text directly in your browser with word counters, character counters, case converters, and duplicate line removers.',
    icon: Type,
  },
  {
    slug: 'converters',
    name: 'Converters',
    description: 'Instant metric and imperial conversions for length, weight, and temperature.',
    seoTitle: 'Free Unit Converters – SmartKit',
    seoDescription:
      'Convert length, weight, and temperature between metric and imperial units with high precision using SmartKit converters.',
    icon: ArrowLeftRight,
  },
  {
    slug: 'generators',
    name: 'Generators',
    description: 'Create QR codes, strong passwords, and custom random numbers locally.',
    seoTitle: 'Free Online Generators – SmartKit',
    seoDescription:
      'Generate crisp QR codes, cryptographically strong passwords, and unbiased random numbers directly inside your browser.',
    icon: Sparkles,
  },
  {
    slug: 'productivity',
    name: 'Productivity',
    description: 'Precision stopwatch and countdown timer tools built for focused sessions.',
    seoTitle: 'Free Productivity & Timer Tools – SmartKit',
    seoDescription:
      'Track laps with a millisecond stopwatch or run focused countdown timers with audio alerts directly in SmartKit.',
    icon: Clock,
  },
];

export const TOOLS: ToolDefinition[] = [
  // Calculators
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortName: 'Age Calculator',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Calculate exact age in years, months, days, and time until your next birthday.',
    longDescription:
      'Find your exact chronological age down to the day, total weeks lived, total days lived, and a live countdown to your next birthday using any reference date.',
    seoTitle: 'Age Calculator – Exact Age in Years, Months & Days | SmartKit',
    seoDescription:
      'Calculate your exact age from your date of birth in years, months, weeks, and days, plus see when your next birthday falls.',
    keywords: ['age', 'birthday', 'date of birth', 'dob', 'years', 'months', 'days', 'chronological'],
    icon: CalendarDays,
    isPopular: true,
    addedDate: '2026-12-10',
    howToUse: [
      'Select your date of birth using the calendar input.',
      'Optionally adjust the "Calculate age as of" date (defaults to today).',
      'View your exact age breakdown, total days lived, and next birthday countdown.',
      'Copy the summary with one click or reset the fields to run another calculation.',
    ],
    relatedSlugs: ['percentage-calculator', 'countdown-timer', 'discount-calculator'],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortName: 'Percentages',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Solve percentage of a value, percent ratios, and percentage change instantly.',
    longDescription:
      'Handle the three most common percentage formulas in one clean workspace: find X% of Y, determine what percent X is of Y, and calculate percentage increase or decrease between two numbers.',
    seoTitle: 'Percentage Calculator – Ratios & Percent Change | SmartKit',
    seoDescription:
      'Calculate percentages of any number, find percentage ratios, and measure percentage increase or decrease with instant step-by-step results.',
    keywords: ['percent', 'percentage', 'increase', 'decrease', 'ratio', 'math', 'fraction'],
    icon: Percent,
    isPopular: true,
    isFeatured: true,
    addedDate: '2026-12-11',
    howToUse: [
      'Choose the calculation tab that matches your question.',
      'Enter the two known numbers; invalid or dividing-by-zero inputs are flagged clearly.',
      'Read the computed result and formula breakdown immediately.',
      'Copy any result or reset the inputs to start fresh.',
    ],
    relatedSlugs: ['discount-calculator', 'gst-calculator', 'bmi-calculator'],
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    shortName: 'Discount',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Find final sale price, total savings, and optional stacked discounts or tax.',
    longDescription:
      'Quickly see how much you actually pay on sale items. Support percentage discounts, fixed-amount coupons, stacked extra discounts, and optional sales tax.',
    seoTitle: 'Discount Calculator – Sale Price & Savings | SmartKit',
    seoDescription:
      'Compute final sale prices, exact money saved, stacked discounts, and optional tax with the SmartKit Discount Calculator.',
    keywords: ['discount', 'sale', 'savings', 'coupon', 'price', 'percent off', 'shopping', 'retail'],
    icon: Tag,
    isRecent: true,
    addedDate: '2026-12-15',
    howToUse: [
      'Enter the original price of the item or order.',
      'Specify a percentage or fixed-amount discount, and optionally add a second stacked discount.',
      'Add sales tax if you want the final checkout total.',
      'Copy the full pricing summary for quick comparison.',
    ],
    relatedSlugs: ['gst-calculator', 'percentage-calculator', 'age-calculator'],
  },
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    shortName: 'BMI Calculator',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Compute Body Mass Index in metric or imperial units with healthy range guide.',
    longDescription:
      'Calculate your Body Mass Index (BMI) using either kilograms and centimeters or pounds and feet/inches, complete with WHO classification and an estimated healthy weight range for your height.',
    seoTitle: 'BMI Calculator – Metric & Imperial Body Mass Index | SmartKit',
    seoDescription:
      'Calculate your Body Mass Index (BMI) accurately in metric or imperial units and see standard WHO categories and healthy weight ranges.',
    keywords: ['bmi', 'body mass index', 'weight', 'height', 'health', 'fitness', 'metric', 'imperial'],
    icon: HeartPulse,
    isPopular: true,
    addedDate: '2026-12-12',
    howToUse: [
      'Switch between Metric (kg, cm) and Imperial (lb, ft/in) units.',
      'Enter your height and weight values.',
      'Review your BMI figure, category classification, visual scale, and reference weight range.',
      'Remember that BMI is a screening indicator and does not account for muscle mass or medical context.',
    ],
    relatedSlugs: ['weight-converter', 'length-converter', 'age-calculator'],
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    shortName: 'GST Calculator',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Add or remove GST/VAT tax with instant net price, tax amount, and gross total.',
    longDescription:
      'Calculate Goods and Services Tax (or VAT/sales tax) in either exclusive mode (add tax to net price) or inclusive mode (extract tax from total price) with common preset rates or any custom rate.',
    seoTitle: 'GST Calculator – Exclusive & Inclusive Tax Breakdown | SmartKit',
    seoDescription:
      'Add or extract GST/VAT from any amount instantly. Supports preset and custom tax rates with clear CGST/SGST equal split breakdown.',
    keywords: ['gst', 'vat', 'tax', 'invoice', 'inclusive', 'exclusive', 'cgst', 'sgst', 'finance'],
    icon: Receipt,
    isRecent: true,
    addedDate: '2026-12-16',
    howToUse: [
      'Select GST Exclusive (add tax) or GST Inclusive (extract tax from gross total).',
      'Enter the base or total amount and pick a preset rate (5%, 10%, 12%, 15%, 18%, 20%, 28%) or a custom rate.',
      'Check the net amount, tax amount, equal half-split (CGST/SGST), and final gross amount.',
      'Copy the invoice breakdown to paste into quotes or spreadsheets.',
    ],
    relatedSlugs: ['discount-calculator', 'percentage-calculator', 'age-calculator'],
  },

  // Text Tools
  {
    slug: 'word-counter',
    name: 'Word Counter',
    shortName: 'Word Counter',
    category: 'text-tools',
    categoryLabel: 'Text Tools',
    description: 'Count words, sentences, paragraphs, reading time, and top keyword density.',
    longDescription:
      'Measure writing length in real time with accurate word counts, sentence and paragraph tallies, estimated reading and speaking duration, and a frequency breakdown of your most used words.',
    seoTitle: 'Word Counter – Live Word, Sentence & Reading Time | SmartKit',
    seoDescription:
      'Count words, characters, sentences, paragraphs, reading time, and top keywords in real time directly in your browser.',
    keywords: ['word count', 'words', 'essay', 'reading time', 'text', 'writing', 'keyword density'],
    icon: FileText,
    isPopular: true,
    isFeatured: true,
    addedDate: '2026-12-10',
    howToUse: [
      'Type or paste your text into the editor area.',
      'Read live statistics for words, characters, sentences, paragraphs, and reading time.',
      'Inspect the top repeated words panel to refine clarity and avoid repetition.',
      'Download your text as a .txt file, copy it, or clear the editor anytime.',
    ],
    relatedSlugs: ['character-counter', 'case-converter', 'remove-duplicate-lines'],
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    shortName: 'Character Counter',
    category: 'text-tools',
    categoryLabel: 'Text Tools',
    description: 'Track exact characters with or without spaces plus social and SEO length limits.',
    longDescription:
      'Perfect for crafting meta titles, meta descriptions, social media posts, SMS messages, and headline copy. Compare your live character count against standard platform limits in real time.',
    seoTitle: 'Character Counter – Live Length & Social Limit Check | SmartKit',
    seoDescription:
      'Count characters with and without spaces, bytes, and lines while checking limits for SEO titles, meta descriptions, X/Twitter, and SMS.',
    keywords: ['character count', 'characters', 'length', 'sms', 'seo', 'meta description', 'twitter', 'letters'],
    icon: Hash,
    addedDate: '2026-12-11',
    howToUse: [
      'Enter or paste your copy into the text input.',
      'Check exact totals for characters (with/without spaces), letters, digits, punctuation, lines, and UTF-8 bytes.',
      'Review the platform limit progress bars to stay within recommended lengths.',
      'Copy or download the finalized text when ready.',
    ],
    relatedSlugs: ['word-counter', 'case-converter', 'remove-duplicate-lines'],
  },
  {
    slug: 'case-converter',
    name: 'Uppercase / Lowercase Converter',
    shortName: 'Case Converter',
    category: 'text-tools',
    categoryLabel: 'Text Tools',
    description: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, and camelCase.',
    longDescription:
      'Transform formatting in a single click without retyping. Supports UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Words, Alternating Case, Inverse Case, snake_case, kebab-case, and camelCase.',
    seoTitle: 'Uppercase / Lowercase Converter – Instant Text Case | SmartKit',
    seoDescription:
      'Convert any text to uppercase, lowercase, title case, sentence case, camelCase, snake_case, or kebab-case instantly.',
    keywords: ['uppercase', 'lowercase', 'title case', 'sentence case', 'camelcase', 'snake case', 'convert text'],
    icon: CaseSensitive,
    isRecent: true,
    addedDate: '2026-12-14',
    howToUse: [
      'Paste or type the text you want to convert.',
      'Click any case conversion button to transform the text immediately.',
      'Use Undo to revert to the previous version, Copy to grab the output, or Download as .txt.',
    ],
    relatedSlugs: ['word-counter', 'character-counter', 'remove-duplicate-lines'],
  },
  {
    slug: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    shortName: 'Deduplicate Lines',
    category: 'text-tools',
    categoryLabel: 'Text Tools',
    description: 'Deduplicate lists, trim whitespace, remove blank lines, and optionally sort output.',
    longDescription:
      'Clean up emails, keywords, CSV columns, or plain text lists in seconds. Control case sensitivity, whitespace trimming, empty line removal, and alphabetical sorting while seeing exactly how many duplicates were removed.',
    seoTitle: 'Remove Duplicate Lines – Clean & Sort Text Lists | SmartKit',
    seoDescription:
      'Remove duplicate lines from lists instantly with options for case sensitivity, trimming whitespace, dropping blank lines, and sorting.',
    keywords: ['duplicate', 'deduplicate', 'lines', 'list', 'unique', 'clean', 'sort', 'text'],
    icon: ListX,
    isRecent: true,
    addedDate: '2026-12-16',
    howToUse: [
      'Paste a list with one item per line into the input box.',
      'Toggle options such as Ignore case, Trim whitespace, Remove empty lines, or Sort A–Z.',
      'Click Copy Result or Download .txt to export the cleaned unique list.',
    ],
    relatedSlugs: ['case-converter', 'word-counter', 'character-counter'],
  },

  // Converters
  {
    slug: 'length-converter',
    name: 'Length Converter',
    shortName: 'Length Converter',
    category: 'converters',
    categoryLabel: 'Converters',
    description: 'Convert meters, kilometers, miles, feet, inches, yards, and more accurately.',
    longDescription:
      'Convert between metric and imperial length units—from millimeters and micrometers to miles and nautical miles—with instant swap controls and a complete side-by-side conversion reference table.',
    seoTitle: 'Length Converter – Metric & Imperial Distance Units | SmartKit',
    seoDescription:
      'Convert between meters, kilometers, centimeters, millimeters, inches, feet, yards, miles, and nautical miles with instant accuracy.',
    keywords: ['length', 'distance', 'meters', 'feet', 'inches', 'miles', 'kilometers', 'cm', 'mm'],
    icon: Ruler,
    addedDate: '2026-12-11',
    howToUse: [
      'Enter the numeric measurement you want to convert.',
      'Pick the source unit and target unit, or click Swap to reverse the direction.',
      'Browse the instant conversion table below to view equivalent values across all supported units.',
    ],
    relatedSlugs: ['weight-converter', 'temperature-converter', 'bmi-calculator'],
  },
  {
    slug: 'weight-converter',
    name: 'Weight Converter',
    shortName: 'Weight Converter',
    category: 'converters',
    categoryLabel: 'Converters',
    description: 'Convert kilograms, grams, pounds, ounces, stone, and metric tons effortlessly.',
    longDescription:
      'Handle everyday, culinary, fitness, and freight weight conversions across metric and imperial mass units with exact conversion factors and a live multi-unit breakdown.',
    seoTitle: 'Weight Converter – Kilograms, Pounds, Ounces & Stone | SmartKit',
    seoDescription:
      'Convert weight and mass units including kilograms, grams, milligrams, pounds, ounces, stone, and metric tons instantly.',
    keywords: ['weight', 'mass', 'kg', 'kilograms', 'pounds', 'lbs', 'ounces', 'grams', 'stone'],
    icon: Scale,
    addedDate: '2026-12-12',
    howToUse: [
      'Type the weight value you need converted (non-negative numbers).',
      'Choose your input and output mass units, or click Swap to flip them.',
      'Copy the converted value or inspect every equivalent unit in the reference grid.',
    ],
    relatedSlugs: ['length-converter', 'temperature-converter', 'bmi-calculator'],
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    shortName: 'Temperature',
    category: 'converters',
    categoryLabel: 'Converters',
    description: 'Convert accurately between Celsius (°C), Fahrenheit (°F), and Kelvin (K).',
    longDescription:
      'Switch smoothly between Celsius, Fahrenheit, and Kelvin with exact formulas shown on screen and validation to prevent physically impossible values below absolute zero.',
    seoTitle: 'Temperature Converter – Celsius, Fahrenheit & Kelvin | SmartKit',
    seoDescription:
      'Convert temperatures accurately between Celsius, Fahrenheit, and Kelvin with formulas and common everyday reference points.',
    keywords: ['temperature', 'celsius', 'fahrenheit', 'kelvin', 'weather', 'heat', 'convert'],
    icon: Thermometer,
    addedDate: '2026-12-13',
    howToUse: [
      'Enter a temperature value and choose the starting scale (°C, °F, or K).',
      'View the converted equivalents in all three scales simultaneously.',
      'Try quick reference presets like Freezing Point, Room Temp, or Boiling Point.',
    ],
    relatedSlugs: ['length-converter', 'weight-converter', 'bmi-calculator'],
  },

  // Generators
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    shortName: 'QR Generator',
    category: 'generators',
    categoryLabel: 'Generators',
    description: 'Create crisp custom QR codes for URLs, text, Wi-Fi, or emails and export PNG/SVG.',
    longDescription:
      'Generate high-resolution QR codes entirely in your browser without sending your data to external servers. Customize size, error correction level, foreground/background colors, and download as PNG or vector SVG.',
    seoTitle: 'QR Code Generator – Free PNG & SVG Download | SmartKit',
    seoDescription:
      'Generate custom QR codes for links, text, email, phone numbers, or Wi-Fi credentials privately in your browser. Download PNG or SVG free.',
    keywords: ['qr', 'qr code', 'barcode', 'generator', 'png', 'svg', 'wifi', 'url', 'scan'],
    icon: QrCode,
    isPopular: true,
    isFeatured: true,
    addedDate: '2026-12-13',
    howToUse: [
      'Choose a content type (URL/Text, Wi-Fi, Email, or Phone) and enter your details.',
      'Adjust QR size, error correction level, and high-contrast colors if desired.',
      'Download the crisp PNG image or scalable SVG vector directly to your device.',
    ],
    relatedSlugs: ['password-generator', 'random-number-generator', 'character-counter'],
  },
  {
    slug: 'random-number-generator',
    name: 'Random Number Generator',
    shortName: 'Random Numbers',
    category: 'generators',
    categoryLabel: 'Generators',
    description: 'Generate cryptographically random integers or decimals with optional unique sets.',
    longDescription:
      'Generate one or many unbiased random numbers inside any custom range using the Web Crypto API. Supports unique-only draws (no duplicates), optional sorting, integer or decimal precision, and quick copy/download.',
    seoTitle: 'Random Number Generator – Secure Range Picker | SmartKit',
    seoDescription:
      'Generate random integers or decimal numbers between any minimum and maximum with options for unique results, sorting, and bulk export.',
    keywords: ['random', 'number', 'rng', 'dice', 'lottery', 'picker', 'range', 'unique'],
    icon: Dices,
    addedDate: '2026-12-14',
    howToUse: [
      'Set your minimum and maximum values, and choose how many numbers to generate.',
      'Enable "Unique values only" for raffles or draws without repeats, or switch to decimal mode.',
      'Click Generate Numbers, then copy or download the output list.',
    ],
    relatedSlugs: ['password-generator', 'qr-code-generator', 'stopwatch'],
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    shortName: 'Password Gen',
    category: 'generators',
    categoryLabel: 'Generators',
    description: 'Build strong, random passwords locally with entropy strength indicator and presets.',
    longDescription:
      'Generate secure passwords right on your device using Web Crypto (`crypto.getRandomValues`). Customize length (6–128 chars), character sets, ambiguous character exclusion, and view estimated entropy strength.',
    seoTitle: 'Password Generator – Strong & Private Random Passwords | SmartKit',
    seoDescription:
      'Create strong, random passwords directly in your browser using Web Crypto. Adjust length, symbols, numbers, and check password strength.',
    keywords: ['password', 'generator', 'security', 'strong', 'random', 'entropy', 'passphrase'],
    icon: KeyRound,
    isPopular: true,
    isFeatured: true,
    addedDate: '2026-12-15',
    howToUse: [
      'Select your desired password length and enable character sets (uppercase, lowercase, numbers, symbols).',
      'Optionally exclude similar-looking characters (like l, 1, O, 0) for easier manual typing.',
      'Generate a single password or batch of 5, inspect the strength estimate, and copy securely.',
    ],
    relatedSlugs: ['random-number-generator', 'qr-code-generator', 'character-counter'],
  },

  // Productivity
  {
    slug: 'stopwatch',
    name: 'Stopwatch',
    shortName: 'Stopwatch',
    category: 'productivity',
    categoryLabel: 'Productivity',
    description: 'Accurate millisecond stopwatch with lap splits, keyboard shortcuts, and CSV export.',
    longDescription:
      'Track elapsed time with drift-free `performance.now()` precision, record unlimited lap splits with fastest and slowest markers, toggle keyboard shortcuts (Space to start/pause, L for lap, R to reset), and export laps to CSV.',
    seoTitle: 'Online Stopwatch – Precision Lap Timer & CSV Export | SmartKit',
    seoDescription:
      'Track time accurately with a millisecond online stopwatch featuring lap splits, keyboard shortcuts, and CSV download.',
    keywords: ['stopwatch', 'timer', 'laps', 'splits', 'chronometer', 'clock', 'time'],
    icon: Timer,
    isRecent: true,
    addedDate: '2026-12-17',
    howToUse: [
      'Click Start (or press Space) to begin timing.',
      'Click Lap (or press L) to log split intervals while the stopwatch runs.',
      'Pause, resume, export your lap log as CSV, or reset to zero anytime.',
    ],
    relatedSlugs: ['countdown-timer', 'age-calculator', 'random-number-generator'],
  },
  {
    slug: 'countdown-timer',
    name: 'Countdown Timer',
    shortName: 'Countdown Timer',
    category: 'productivity',
    categoryLabel: 'Productivity',
    description: 'Flexible countdown timer with quick presets, progress ring, and optional chime alert.',
    longDescription:
      'Set hours, minutes, and seconds for workouts, cooking, study blocks, or presentations. Includes one-click focus presets, a smooth progress indicator, live browser tab title updates, and a gentle synthesized Web Audio completion chime.',
    seoTitle: 'Online Countdown Timer – Presets & Sound Alert | SmartKit',
    seoDescription:
      'Set a custom countdown timer with quick presets, visual progress ring, browser tab tracking, and a gentle completion alarm sound.',
    keywords: ['countdown', 'timer', 'alarm', 'pomodoro', 'focus', 'minutes', 'clock'],
    icon: Hourglass,
    isRecent: true,
    addedDate: '2026-12-17',
    howToUse: [
      'Set hours, minutes, and seconds manually or choose a quick preset duration.',
      'Toggle the sound chime preference and press Start to begin counting down.',
      'Pause, add +1 minute on the fly, or reset whenever needed.',
    ],
    relatedSlugs: ['stopwatch', 'age-calculator', 'word-counter'],
  },
];

export const TOOL_COUNT = TOOLS.length;

export function getToolBySlug(slug: string | undefined): ToolDefinition | undefined {
  if (!slug) return undefined;
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string | undefined): CategoryDefinition | undefined {
  if (!slug) return undefined;
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsByCategory(categorySlug: CategorySlug): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === categorySlug);
}

export function searchTools(query: string): ToolDefinition[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return TOOLS;
  return TOOLS.filter((tool) => {
    const haystack = [
      tool.name,
      tool.shortName,
      tool.description,
      tool.categoryLabel,
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}
