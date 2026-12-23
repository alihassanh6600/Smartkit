export interface ToolExample {
  title: string;
  input: string;
  output: string;
  note?: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolGuide {
  overview: string;
  howItWorksTitle: string;
  howItWorks: string[];
  examples: ToolExample[];
  limitations: string[];
  tips: string[];
  faqs: ToolFaq[];
}

export const TOOL_CONTENT: Record<string, ToolGuide> = {
  'age-calculator': {
    overview:
      'The Age Calculator computes your exact chronological age between a date of birth and any chosen reference date. Unlike subtracting years mentally, it accounts for varying month lengths (28, 29, 30, or 31 days) and leap years so you get an accurate breakdown in years, months, days, total weeks, total days, approximate hours, and a countdown to your next birthday.',
    howItWorksTitle: 'How chronological age is calculated',
    howItWorks: [
      'Start by subtracting the birth year, month, and day from the reference date ("Calculate age as of").',
      'If the resulting day count is negative, borrow the exact number of days in the month immediately before the reference date and subtract 1 from months.',
      'If months become negative, borrow 12 months from the year count and subtract 1 from years.',
      'Total days lived are calculated from the calendar difference between midnight local time of both dates, divided by 86,400,000 milliseconds per day.',
    ],
    examples: [
      {
        title: 'Standard age check',
        input: 'Date of birth: June 15, 1995 | As of: December 23, 2026',
        output: '31 years, 6 months, 8 days (11,514 total days)',
        note: 'Next birthday falls on June 15, 2027.',
      },
      {
        title: 'Future eligibility check',
        input: 'Date of birth: March 10, 2010 | As of: March 10, 2028',
        output: '18 years, 0 months, 0 days (exact 18th birthday)',
        note: 'Useful for checking age requirements for exams, licenses, or travel.',
      },
    ],
    limitations: [
      'Calculations use the Gregorian calendar and local device date boundaries rather than exact birth time or time zones.',
      'For February 29 leap-year birthdays, non-leap-year birthday countdowns consistently treat March 1 as the following day after February 28.',
      'Approximate hours lived equal total days × 24 and do not adjust for Daylight Saving Time transitions.',
    ],
    tips: [
      'Change the "Calculate age as of" field to check how old someone will be on a future contract, school cutoff, or event date.',
      'Use Copy Summary to paste the exact breakdown into forms, messages, or records.',
    ],
    faqs: [
      {
        question: 'Does this Age Calculator account for leap years?',
        answer:
          'Yes. Calendar day borrowing and total-day counts respect February 29 in leap years so totals remain accurate over multi-decade spans.',
      },
      {
        question: 'How does it handle February 29 birthdays in non-leap years?',
        answer:
          'In non-leap years, the tool advances the next-birthday marker to March 1 consistently so the countdown never skips or duplicates February 28.',
      },
      {
        question: 'Can I calculate the age between two historical dates?',
        answer:
          'Yes. Set the date of birth to the earlier date and the "Calculate age as of" field to the later date to measure any span between two dates.',
      },
      {
        question: 'Is my birth date stored or sent anywhere?',
        answer:
          'No. All date math runs locally in your browser memory and clears when you click Reset or close the tab.',
      },
    ],
  },

  'percentage-calculator': {
    overview:
      'Percentages appear in shopping discounts, budgets, exam grades, analytics reports, and tax invoices. This Percentage Calculator combines the three everyday formulas—finding a share of a total, expressing one number as a percentage of another, and measuring percentage increase or decrease—in one quick workspace with step-by-step formulas.',
    howItWorksTitle: 'The three core percentage formulas',
    howItWorks: [
      'X% of Y: Result = (X ÷ 100) × Y. Converts a percentage rate into an absolute portion of Y.',
      'X is what % of Y: Result = (X ÷ Y) × 100. Compares a part (X) against a non-zero whole (Y).',
      '% Change (From → To): Result = ((New − Initial) ÷ |Initial|) × 100. Positive values indicate an increase; negative values indicate a decrease.',
    ],
    examples: [
      {
        title: 'Calculating a tip or commission',
        input: 'Mode: X% of Y | X = 15%, Y = 240',
        output: '36',
        note: '(15 ÷ 100) × 240 = 36.',
      },
      {
        title: 'Measuring month-over-month growth',
        input: 'Mode: % Change | Initial = 80, New = 100',
        output: '+25% (increase)',
        note: 'Difference of +20 relative to 80 is +25%.',
      },
    ],
    limitations: [
      'Dividing by zero is mathematically undefined, so Y cannot be 0 in "X is what % of Y" and Initial cannot be 0 in "% Change".',
      'Results are rounded to up to 6 decimal places for readability; unrounded values may differ slightly in multi-step financial models.',
      'Percentage change is asymmetric: rising 25% from 80 to 100 and then falling 25% returns 75, not 80.',
    ],
    tips: [
      'To distinguish "percentage points" from "percent change," remember that moving from 10% to 15% is a +5 percentage point jump, or a +50% relative increase.',
      'For retail prices with stacked coupons and tax, use the dedicated Discount Calculator.',
    ],
    faqs: [
      {
        question: 'Why does going up 20% and down 20% not return to the original number?',
        answer:
          'The second 20% applies to the larger intermediate value. For example, 100 + 20% = 120, and 120 − 20% = 96.',
      },
      {
        question: 'Can I enter negative or decimal numbers?',
        answer:
          'Yes. All three modes accept decimals and negative values (using |Initial| in the denominator for percentage change), except zero where division would occur.',
      },
      {
        question: 'What is the difference between markup and margin?',
        answer:
          'Markup divides profit by cost, while margin divides profit by selling price. Use "X is what % of Y" with profit as X and either cost or selling price as Y.',
      },
    ],
  },

  'discount-calculator': {
    overview:
      'Retail promotions often combine percentage markdowns, flat-amount coupons, extra checkout codes, and sales tax. The Discount Calculator breaks down the true final price, exact dollar savings, and effective percentage off so you can compare deals accurately before buying.',
    howItWorksTitle: 'How final sale price is calculated',
    howItWorks: [
      'First discount: In % mode, savings = Original Price × (Discount ÷ 100). In Flat mode, savings = Discount amount (capped at the original price).',
      'Extra stacked discount: Applied sequentially to the reduced subtotal after the first discount—not added directly to the first percentage.',
      'Sales tax (optional): Computed as Discounted Subtotal × (Tax Rate ÷ 100) and added to get the final total.',
      'Effective discount % = ((Original Price − Discounted Subtotal) ÷ Original Price) × 100.',
    ],
    examples: [
      {
        title: 'Stacked promotional discounts',
        input: 'Original: 120.00 | First discount: 25% | Extra discount: 10% | Tax: 0%',
        output: 'Final total: 81.00 | Total saved: 39.00 (32.5% off)',
        note: '25% off 120 leaves 90; an extra 10% off 90 saves 9 (total 32.5%, not 35%).',
      },
      {
        title: 'Flat coupon with sales tax',
        input: 'Original: 80.00 | Flat discount: 15.00 | Extra: 0% | Tax: 8%',
        output: 'Subtotal: 65.00 | Tax: 5.20 | Final total: 70.20',
        note: 'Tax is calculated on the post-discount subtotal.',
      },
    ],
    limitations: [
      'Tax rules vary by region: some jurisdictions charge sales tax on the pre-coupon price for manufacturer coupons rather than the discounted price.',
      'Does not automatically apply shipping fees, store-specific rounding rules, or Buy-One-Get-One (BOGO) bundles.',
      'Currency symbols are omitted intentionally so the calculator works with any currency worldwide.',
    ],
    tips: [
      'Switch between % and Flat next to the Discount label to compare whether a "$15 off" coupon beats "20% off."',
      'Check the effective discount line—stacked 20% + 20% equals 36% off, not 40% off.',
    ],
    faqs: [
      {
        question: 'Why is 20% off plus an extra 10% off equal to 28%, not 30%?',
        answer:
          'Stacked discounts compound sequentially. The extra 10% applies to the remaining 80% price, saving 8% more of the original price (20% + 8% = 28%).',
      },
      {
        question: 'Can a fixed discount be larger than the original price?',
        answer:
          'No. The tool validates that flat discounts do not exceed the original price so totals stay non-negative.',
      },
      {
        question: 'Does it work with any currency?',
        answer:
          'Yes. All figures are unit-free decimals formatted to two places, so you can enter USD, EUR, GBP, INR, AUD, or any other currency.',
      },
    ],
  },

  'bmi-calculator': {
    overview:
      'Body Mass Index (BMI) is a widely used screening ratio that relates adult body weight to height. This BMI Calculator supports both metric (kg/cm) and imperial (lb/ft, in) measurements, displays the standard World Health Organization (WHO) adult category, visualizes where your result sits on the scale, and shows an estimated healthy weight range for your height.',
    howItWorksTitle: 'BMI formulas and WHO adult thresholds',
    howItWorks: [
      'Metric formula: BMI = weight (kg) ÷ [height (m)]².',
      'Imperial formula: converts weight to kg (lb × 0.45359237) and total inches to meters (inches × 0.0254), matching the standard 703 × lb ÷ in² formula.',
      'Healthy weight range: calculated by multiplying [height (m)]² by 18.5 (lower bound) and 24.9 (upper bound).',
      'Standard WHO adult categories: Underweight (< 18.5), Normal weight (18.5–24.9), Overweight (25.0–29.9), Obesity (≥ 30.0).',
    ],
    examples: [
      {
        title: 'Metric example',
        input: 'Weight: 70 kg | Height: 175 cm (1.75 m)',
        output: 'BMI: 22.9 (Normal weight) | Reference range: 56.7 kg – 76.3 kg',
        note: '70 ÷ (1.75 × 1.75) = 22.86.',
      },
      {
        title: 'Imperial example',
        input: 'Weight: 185 lb | Height: 5 ft 10 in (70 in)',
        output: 'BMI: 26.5 (Overweight) | Reference range: 128.9 lb – 173.5 lb',
        note: 'Uses exact SI conversion factors.',
      },
    ],
    limitations: [
      'BMI is a general screening indicator, not a medical diagnosis, and does not distinguish between muscle mass, bone density, and body fat.',
      'Standard adult WHO cutoffs do not apply to children or teenagers (who use age- and sex-specific percentiles) and may differ for pregnant individuals or certain ethnic populations.',
      'Always consult a qualified healthcare professional before making medical, dietary, or fitness decisions.',
    ],
    tips: [
      'Measure height accurately without shoes and weigh yourself consistently (such as in the morning) for comparable tracking over time.',
      'Pair BMI with waist circumference, fitness level, and clinical health markers for a fuller picture.',
    ],
    faqs: [
      {
        question: 'Is a BMI of 25 considered Normal or Overweight?',
        answer:
          'Under standard WHO adult thresholds, Normal weight ends below 25.0 (18.5–24.9), and Overweight begins at 25.0 up to 29.9.',
      },
      {
        question: 'Can muscular athletes get a high BMI score?',
        answer:
          'Yes. Because muscle is denser than fat, BMI cannot tell the difference between high muscle mass and high body fat.',
      },
      {
        question: 'Should children use this calculator?',
        answer:
          'No. Children and adolescents require growth-chart BMI-for-age percentiles interpreted by a pediatrician.',
      },
      {
        question: 'Are my height and weight saved anywhere?',
        answer:
          'No. Everything is calculated locally in your browser and never transmitted to a server.',
      },
    ],
  },

  'gst-calculator': {
    overview:
      'Whether you are preparing a quote, checking a receipt, or reconciling sales tax across borders, the GST / VAT Calculator works in two directions: adding tax to a net price (exclusive mode) or extracting built-in tax from a gross total (inclusive mode). It supports common global presets (5% to 28%) plus any custom rate from 0% to 100%.',
    howItWorksTitle: 'Exclusive vs. inclusive tax formulas',
    howItWorks: [
      'Add Tax (Exclusive): Tax = Net × (Rate ÷ 100); Gross Total = Net + Tax.',
      'Remove Tax (Inclusive): Net = Gross ÷ (1 + Rate ÷ 100); Tax = Gross − Net.',
      'Optional Equal Half-Split: Displays Tax ÷ 2 for jurisdictions that split indirect tax into two equal parts (for example, central/state components such as CGST and SGST in India). Other countries apply a single combined GST/VAT line.',
    ],
    examples: [
      {
        title: 'Adding 18% GST/VAT (Exclusive)',
        input: 'Net amount: 1,000.00 | Rate: 18%',
        output: 'Tax: 180.00 | Gross total: 1,180.00',
        note: 'Equal half-split (if applicable): 90.00 + 90.00.',
      },
      {
        title: 'Extracting 20% VAT from a tax-inclusive receipt (Inclusive)',
        input: 'Gross amount: 120.00 | Rate: 20%',
        output: 'Net: 100.00 | Tax: 20.00',
        note: 'Common mistake avoided: 20% of 120 is 24, whereas built-in 20% VAT is 120 − (120 ÷ 1.20) = 20.',
      },
    ],
    limitations: [
      'Tax rules, exemptions, reverse-charge requirements, and invoice rounding policies differ by country, state, and province.',
      'This tool performs general mathematical calculations and does not constitute tax, legal, or accounting advice.',
      'Multi-line invoices may round tax per line item or on the combined subtotal—check your local authority’s rules.',
    ],
    tips: [
      'Select Remove Tax (Inclusive) when verifying how much GST or VAT was already embedded in a retail price.',
      'Use Copy Breakdown to paste net, tax, and gross figures directly into emails or spreadsheets.',
    ],
    faqs: [
      {
        question: 'Why is removing 10% tax from 110 equal to 10, not 11?',
        answer:
          'Because 10% was originally added to 100 (100 × 1.10 = 110). Extracting tax requires dividing by 1 + rate (110 ÷ 1.10 = 100), leaving 10 in tax.',
      },
      {
        question: 'Can I use this for VAT or sales tax outside India?',
        answer:
          'Yes. Use the Net, Total Tax, and Gross totals with any rate worldwide (e.g., 5% Canada GST, 10% Australia GST, 15% NZ GST, 20% UK VAT). You can ignore the optional equal half-split if your region charges a single unified tax.',
      },
      {
        question: 'What does the optional half-split represent?',
        answer:
          'Some tax systems divide total GST evenly into two components (such as CGST + SGST in India for intra-state sales). It is provided purely for convenience when applicable.',
      },
    ],
  },

  'word-counter': {
    overview:
      'The Word Counter measures writing length in real time for essays, blog posts, reports, speeches, and marketing copy. Beyond words and characters, it counts sentences and paragraphs, estimates silent reading and spoken presentation time, and highlights your most frequently used non-stop words so you can spot repetition quickly.',
    howItWorksTitle: 'How counts and estimates are computed',
    howItWorks: [
      'Words: splits trimmed text on whitespace runs so multiple spaces or line breaks are not double-counted.',
      'Sentences: splits on terminal punctuation groups (. ! ?) and ignores empty segments.',
      'Paragraphs: splits on newline runs and counts non-blank blocks.',
      'Reading time uses ~225 words per minute (average adult silent reading); speaking time uses ~140 words per minute (comfortable presentation pace).',
      'Top keywords strip punctuation, lowercase tokens, and exclude common stop words (such as "the", "and", "with") and words shorter than 3 characters.',
    ],
    examples: [
      {
        title: 'Checking a presentation script',
        input: '700-word speech draft',
        output: 'Read: ~3 min 7 sec | Speak: ~5 min',
        note: 'Helpful for pacing talks, videos, or podcasts with strict time limits.',
      },
      {
        title: 'Auditing word repetition',
        input: 'Draft repeating the word "fast" 6 times in 150 words',
        output: 'Top keywords flags "fast — 6× (4.0%)"',
        note: 'Makes it easy to vary phrasing during editing.',
      },
    ],
    limitations: [
      'Abbreviations containing periods (e.g., "Dr.", "U.S.", "e.g.") and decimal numbers can inflate automated sentence counts slightly.',
      'Hyphenated words (such as "well-known") are counted as a single word, matching most online editors, though academic style guides may differ.',
      'Keyword density is a writing aid only and uses a fixed English stop-word list.',
    ],
    tips: [
      'Use Download .txt to save a clean backup of your draft before editing it further.',
      'If you need platform-specific character progress bars (like SEO titles or SMS segments), switch to the Character Counter.',
    ],
    faqs: [
      {
        question: 'Are spaces included in the character count?',
        answer:
          'The main Characters tile includes spaces and line breaks. The secondary readout right above the editor shows "No spaces" separately.',
      },
      {
        question: 'How accurate are reading and speaking times?',
        answer:
          'They are solid averages (225 WPM reading, 140 WPM speaking). Technical writing may read slower, and rehearsal pauses can lengthen speaking time.',
      },
      {
        question: 'Is there a word limit or upload?',
        answer:
          'There is no artificial word limit imposed by SmartKit, and your text is never sent to any server—everything runs locally in your browser.',
      },
    ],
  },

  'character-counter': {
    overview:
      'Tight character limits matter for search-engine meta tags, SMS messages, URL slugs, headlines, and social media previews. The Character Counter tracks exact length with and without spaces, letters, digits, punctuation, lines, and UTF-8 byte size while visualizing how your text fits against five common platform limits.',
    howItWorksTitle: 'Characters vs. UTF-8 bytes',
    howItWorks: [
      'With spaces: reports JavaScript string length (UTF-16 code units including spaces and line breaks).',
      'No spaces: removes all whitespace characters before counting.',
      'UTF-8 bytes: measured via the browser’s TextEncoder API. Standard ASCII characters take 1 byte, accented characters often take 2 bytes, CJK characters take 3 bytes, and many emojis take 4 bytes.',
      'Progress bars track your live length against reference guidelines (60 chars for SEO titles, 160 for meta descriptions/SMS, 210 for LinkedIn previews, 280 for X/Twitter).',
    ],
    examples: [
      {
        title: 'Tuning an SEO meta description',
        input: '148-character page summary',
        output: '148 / 160 (12 left) — amber near-limit warning bar',
        note: 'Keeps descriptions concise before search engines truncate them.',
      },
      {
        title: 'Checking UTF-8 database/API byte size',
        input: 'Text containing accented letters or emojis (e.g., "café 🚀")',
        output: 'Character count differs from UTF-8 byte count (extra bytes for non-ASCII characters)',
        note: 'Prevents unexpected truncation in byte-limited fields.',
      },
    ],
    limitations: [
      'Search engines truncate titles and descriptions by rendered pixel width rather than a strict character count, so 60 and 160 characters are practical guidelines.',
      'Emoji sequences and surrogate pairs can count as 2 or more JavaScript UTF-16 code units even though they appear as a single visible glyph.',
      'SMS gateways switch to 70-character segments when non-GSM characters (such as emojis) are included.',
    ],
    tips: [
      'Keep key information near the beginning of titles and social previews so it remains visible even on narrower mobile screens.',
      'Use the Punctuation count above the input box when checking formatting consistency.',
    ],
    faqs: [
      {
        question: 'Why is the UTF-8 byte count higher than the character count?',
        answer:
          'Plain English letters and numbers use 1 byte each in UTF-8, while accented characters, non-Latin scripts, and emojis require 2 to 4 bytes.',
      },
      {
        question: 'Does a line break count as a character?',
        answer:
          'Yes. Each newline character is included in "With spaces" and excluded from "No spaces."',
      },
      {
        question: 'Are social media and SEO limits guaranteed exact?',
        answer:
          'They reflect widely used reference limits. Platforms occasionally adjust display truncation rules or pixel widths.',
      },
    ],
  },

  'case-converter': {
    overview:
      'Fixing accidentally typed caps lock, normalizing headlines, or converting plain text into developer naming styles usually wastes time. The Case Converter transforms text instantly across ten modes—including UPPERCASE, lowercase, Sentence case, Title Case, Capitalize Words, Alternating Case, Inverse Case, camelCase, snake_case, and kebab-case—with one-click Undo, Copy, and Download.',
    howItWorksTitle: 'How the conversion modes work',
    howItWorks: [
      'Sentence case lowercases text, then capitalizes the first letter and letters following sentence-ending punctuation (. ! ?).',
      'Title Case capitalizes major words while keeping common short words (such as a, an, the, and, of, in) lowercase unless they are the first or last word.',
      'Developer cases (camelCase, snake_case, kebab-case) split text on spaces, underscores, hyphens, and camelCase boundaries before joining with the target delimiter.',
      'Undo restores the exact text snapshot captured immediately before your most recent conversion.',
    ],
    examples: [
      {
        title: 'Creating a URL slug or CSS class',
        input: 'SmartKit Quick Start Guide',
        output: 'kebab-case: smartkit-quick-start-guide | snake_case: smartkit_quick_start_guide',
        note: 'Fast way to normalize filenames, slugs, or variable names.',
      },
      {
        title: 'Fixing accidental ALL CAPS',
        input: 'HELLO WORLD. THIS IS A TEST.',
        output: 'Sentence case: Hello world. This is a test.',
        note: 'Click Undo anytime to step back one conversion.',
      },
    ],
    limitations: [
      'Sentence case and Title Case do not automatically preserve proper nouns (like "London", "PDF", or "JavaScript") or brand capitalization—review acronyms after converting.',
      'Undo stores only the single most recent state before the last button click.',
      'Special non-ASCII letter casing follows your browser’s Unicode rules.',
    ],
    tips: [
      'Trailing whitespace no longer prevents the final word from capitalizing properly in Title Case.',
      'Combine with Remove Duplicate Lines if you are cleaning and formatting keyword lists or CSV headers.',
    ],
    faqs: [
      {
        question: 'What is the difference between Title Case and Capitalize Words?',
        answer:
          'Capitalize Words capitalizes every word indiscriminately, while Title Case keeps short minor words (like "of", "the", "and") lowercase unless they appear first or last.',
      },
      {
        question: 'Can I convert camelCase back to snake_case or kebab-case?',
        answer:
          'Yes. The word splitter detects lowercase-to-uppercase transitions automatically, so "myVariableName" converts cleanly to "my_variable_name" or "my-variable-name."',
      },
      {
        question: 'Does the converter preserve line breaks?',
        answer:
          'Text cases preserve line breaks and spacing. camelCase, snake_case, and kebab-case join all words into a single identifier string.',
      },
    ],
  },

  'remove-duplicate-lines': {
    overview:
      'Clean up messy spreadsheets, email lists, tags, log extracts, or keyword exports by stripping repeated entries in seconds. Remove Duplicate Lines lets you control case sensitivity, whitespace trimming, blank-line removal, and optional A–Z sorting while reporting exactly how many original, unique, and removed lines were processed.',
    howItWorksTitle: 'How deduplication works',
    howItWorks: [
      'Splits input text on standard line endings (\\n or \\r\\n) so files copied from Windows, macOS, and Linux all work cleanly.',
      'Applies Trim whitespace (if enabled) before comparison so "mango" and "  mango  " are recognized as duplicates.',
      'Uses a JavaScript Set to keep the first occurrence of each line and discard subsequent matches—lowercasing keys when Ignore case is checked.',
      'When Sort A–Z is enabled, unique lines are sorted using locale-aware comparison.',
    ],
    examples: [
      {
        title: 'Cleaning a mixed-case list with blank lines',
        input: 'apple / banana / Apple /   mango   / (blank) / banana',
        output: 'apple, banana, mango (3 unique · 3 removed)',
        note: 'With Ignore case, Trim whitespace, and Remove blank lines checked.',
      },
      {
        title: 'Case-sensitive code or ID deduplication',
        input: 'ID-ab / ID-AB / ID-ab',
        output: 'ID-ab, ID-AB (2 unique · 1 removed)',
        note: 'Uncheck Ignore case when capitalization carries meaning.',
      },
    ],
    limitations: [
      'Compares whole lines only—near-duplicates with typos (like "apple" vs. "appel") or different word orders are treated as distinct entries.',
      'Removed line counts include blank lines stripped when "Remove blank lines" is checked.',
      'Very large pastes (hundreds of thousands of lines) depend on available browser memory.',
    ],
    tips: [
      'Leave Sort A–Z unchecked if preserving the original first-seen order matters.',
      'Click Download .txt to export the cleaned list directly.',
    ],
    faqs: [
      {
        question: 'Which duplicate line is kept—the first or the last?',
        answer:
          'The tool always keeps the first occurrence and removes later duplicates.',
      },
      {
        question: 'Why does "removed" count include empty rows?',
        answer:
          'When "Remove blank lines" is enabled, empty or whitespace-only rows are dropped from the output and counted in the removed total.',
      },
      {
        question: 'Are my email lists or CSV lines uploaded anywhere?',
        answer:
          'No. Deduplication runs 100% locally in your browser using JavaScript.',
      },
    ],
  },

  'length-converter': {
    overview:
      'Convert seamlessly between metric (millimeters, centimeters, meters, kilometers) and imperial/nautical distance units (inches, feet, yards, miles, nautical miles). Enter any non-negative measurement to see both the primary converted result and a full side-by-side reference grid of every supported unit.',
    howItWorksTitle: 'Exact base-unit conversion factors',
    howItWorks: [
      'Every input is first converted to meters (the SI base unit) using exact international definitions: 1 in = 0.0254 m, 1 ft = 0.3048 m, 1 yd = 0.9144 m, 1 mi = 1,609.344 m, and 1 nmi = 1,852 m.',
      'The meter value is then divided by the target unit’s meter factor to compute the output.',
      'Very large or very small figures switch to scientific notation for readability; normal values show up to 8 significant digits.',
    ],
    examples: [
      {
        title: 'Converting meters to feet',
        input: '10 meters → feet',
        output: '32.808399 ft',
        note: '10 ÷ 0.3048 = 32.80839895...',
      },
      {
        title: 'Road distance conversion',
        input: '5 kilometers → miles',
        output: '3.106856 mi',
        note: 'Common race distance (5K ≈ 3.11 miles).',
      },
    ],
    limitations: [
      'Uses the international foot (0.3048 m) rather than legacy regional survey units such as the deprecated US Survey Foot.',
      'Negative lengths are blocked because physical distance is non-negative.',
      'Extremely small sub-millimeter tolerances should be checked at full precision in specialized CAD/engineering software.',
    ],
    tips: [
      'Click the Swap button between the dropdowns to instantly reverse conversion direction.',
      'Scan the All unit equivalents grid below to compare metric and imperial values at once.',
    ],
    faqs: [
      {
        question: 'What is the difference between a mile and a nautical mile?',
        answer:
          'A statute mile is exactly 1,609.344 meters (5,280 feet). A nautical mile, used in aviation and marine navigation, is exactly 1,852 meters (~1.15078 statute miles).',
      },
      {
        question: 'How exact is 1 inch in centimeters?',
        answer:
          'By international agreement since 1959, 1 inch equals exactly 2.54 centimeters (0.0254 meters).',
      },
      {
        question: 'Can I enter decimal values like 5.75?',
        answer:
          'Yes. Any non-negative decimal or whole number is supported.',
      },
    ],
  },

  'weight-converter': {
    overview:
      'Switch accurately between metric and imperial mass units—milligrams, grams, kilograms, metric tons, ounces, pounds, stone, and US short tons—for cooking, shipping, fitness tracking, and everyday calculations. Includes an instant swap button and a complete multi-unit reference grid.',
    howItWorksTitle: 'Standard mass conversion factors',
    howItWorks: [
      'Inputs are normalized to grams using exact avoirdupois/SI factors: 1 oz = 28.349523125 g, 1 lb = 453.59237 g, 1 st = 6,350.29318 g (14 lb), 1 metric ton = 1,000,000 g, and 1 US short ton = 907,184.74 g (2,000 lb).',
      'Results are then divided by the target unit’s gram value and displayed with smart precision (up to 8 significant digits).',
    ],
    examples: [
      {
        title: 'Bodyweight or luggage conversion',
        input: '5 kilograms → pounds',
        output: '11.023113 lb',
        note: '5,000 ÷ 453.59237 = 11.023113...',
      },
      {
        title: 'Kitchen recipe conversion',
        input: '8 ounces → grams',
        output: '226.79619 g',
        note: 'Helpful when converting US baking recipes to metric kitchen scales.',
      },
    ],
    limitations: [
      'Uses standard avoirdupois ounces/pounds—not troy ounces (used for precious metals like gold and silver, where 1 troy oz ≈ 31.1035 g).',
      'US short tons (2,000 lb) differ from metric tons (1,000 kg / ~2,204.6 lb) and UK long tons (2,240 lb).',
      'Strictly speaking, grams and kilograms measure mass while pounds often refer to force/weight on Earth; this tool uses standard Earth gravity equivalence.',
    ],
    tips: [
      'Select Metric tons vs. US short tons carefully when checking freight or cargo manifests.',
      'Use Copy Conversion to grab a clean summary line for quotes or messages.',
    ],
    faqs: [
      {
        question: 'How many pounds are in one stone?',
        answer:
          'One stone equals exactly 14 pounds (approximately 6.35029 kilograms).',
      },
      {
        question: 'Is a metric ton the same as a US ton?',
        answer:
          'No. A metric ton (tonne) is 1,000 kg (~2,204.62 lb), while a US short ton is 2,000 lb (~907.18 kg).',
      },
      {
        question: 'Does this convert fluid ounces (volume)?',
        answer:
          'No. Ounces here measure mass/weight, not liquid volume (fluid ounces depend on ingredient density).',
      },
    ],
  },

  'temperature-converter': {
    overview:
      'Convert temperatures simultaneously across Celsius (°C), Fahrenheit (°F), and Kelvin (K) with formulas displayed right beneath the results and quick presets for everyday benchmarks like freezing point, room temperature, body temperature, boiling point, and absolute zero.',
    howItWorksTitle: 'Exact temperature conversion formulas',
    howItWorks: [
      'From Celsius to Fahrenheit: °F = (°C × 9/5) + 32.',
      'From Fahrenheit to Celsius: °C = (°F − 32) × 5/9.',
      'Between Celsius and Kelvin: K = °C + 273.15 (note: Kelvin is an absolute scale and does not use a degree symbol).',
    ],
    examples: [
      {
        title: 'Weather forecast conversion',
        input: '25 °C',
        output: '77 °F | 298.15 K',
        note: '(25 × 9/5) + 32 = 77 °F.',
      },
      {
        title: 'Common crossover point',
        input: '-40 °C',
        output: '-40 °F | 233.15 K',
        note: 'Celsius and Fahrenheit meet at −40 degrees.',
      },
    ],
    limitations: [
      'Physical temperatures below absolute zero (−273.15 °C / −459.67 °F / 0 K) are rejected with a clear validation message.',
      'Values are rounded to at most 4 decimal places for clean display.',
      'Converts absolute temperatures rather than temperature *intervals* (a 10 °C *change* equals an 18 °F change, not 50 °F).',
    ],
    tips: [
      'Use the Common reference points buttons to jump straight to benchmarks like 98.6 °F (body temp) or 100 °C (boiling point of water at sea level).',
      'Typing a single minus sign "-" while entering negative temperatures won’t trigger a false error.',
    ],
    faqs: [
      {
        question: 'Why does Kelvin not use a degree (°) symbol?',
        answer:
          'Kelvin is an absolute SI thermodynamic scale starting at absolute zero (0 K). The international standard notation is "K" rather than "°K."',
      },
      {
        question: 'What temperature is the same in Celsius and Fahrenheit?',
        answer:
          '−40 °C equals exactly −40 °F.',
      },
      {
        question: 'Can I convert temperature differences with this tool?',
        answer:
          'No—use Δ°F = Δ°C × 1.8 for differences. This tool converts absolute temperature readings.',
      },
    ],
  },

  'qr-code-generator': {
    overview:
      'Generate crisp, scannable QR codes locally in your browser for website URLs, plain text, Wi-Fi login details, email drafts, or phone numbers. Customize export resolution (180–800 px), error correction level, and foreground/background colors, then download either PNG or scalable vector SVG—with zero external QR APIs seeing your data.',
    howItWorksTitle: 'How error correction and formats work',
    howItWorks: [
      'Payloads are encoded directly inside your browser using the bundled qrcode library: URL/Text encodes raw text, Wi-Fi uses WIFI:T:...;S:...;P:...;;, Email uses mailto:, and Phone uses tel:.',
      'Error correction levels determine how much symbol damage can still be recovered: L (7%), M (15% default), Q (25%), and H (30%). Higher levels create denser grids.',
      'PNG outputs a fixed-pixel raster image suited for documents and screens; SVG outputs infinitely scalable vector paths ideal for print materials.',
    ],
    examples: [
      {
        title: 'Guest Wi-Fi placard',
        input: 'Mode: Wi-Fi | Encryption: WPA | Network & password entered',
        output: 'Printable SVG/PNG QR code that lets guests join without typing credentials',
        note: 'Special characters (\\ ; , : ") are escaped automatically.',
      },
      {
        title: 'Link for business cards or flyers',
        input: 'Mode: URL / Text | https://smartkitw.netlify.app',
        output: 'High-contrast dark-on-light QR code exported as SVG',
        note: 'Choose Error Correction Q or H for printed materials.',
      },
    ],
    limitations: [
      'Very long text payloads produce dense QR codes that require larger print sizes and steady camera focus to scan reliably.',
      'Low-contrast or inverted colors (light foreground on dark background) can fail on older scanner apps—keep a dark foreground on a light background for best compatibility.',
      'Static QR codes cannot be edited or tracked after printing; changing the target URL requires generating a new code.',
    ],
    tips: [
      'Always test-scan generated QR codes with at least one phone camera before ordering prints or publishing.',
      'Use Download SVG whenever a designer or print shop needs crisp resizing.',
    ],
    faqs: [
      {
        question: 'Do QR codes created here expire?',
        answer:
          'No. These are static QR codes whose data is encoded directly inside the image—they work indefinitely as long as the destination URL remains active.',
      },
      {
        question: 'Is it safe to generate a QR code for my home Wi-Fi password?',
        answer:
          'Generation runs locally in your browser without sending your password to any server. Still, remember that anyone who scans the printed QR code can see the network credentials.',
      },
      {
        question: 'Should I download PNG or SVG?',
        answer:
          'Use PNG for slides, websites, and social media. Use SVG for flyers, posters, and commercial printing where sharp edges at any scale matter.',
      },
    ],
  },

  'random-number-generator': {
    overview:
      'Pick unbiased random integers or decimals within any custom range using your browser’s cryptographically strong Web Crypto API (crypto.getRandomValues). Supports single draws, bulk batches up to 1,000 numbers, optional no-duplicate unique draws, ascending sorting, and quick copy or .txt export.',
    howItWorksTitle: 'How secure random generation works',
    howItWorks: [
      'Draws a 32-bit unsigned integer from crypto.getRandomValues and divides by 2³² (4,294,967,296) to map cleanly onto [0, 1).',
      'Scales the value to your minimum and maximum bounds (inclusive for integers; fixed decimal rounding for decimal mode).',
      'When "Unique values only" is enabled, a Set tracks previously drawn values and rejects repeats; integer mode checks upfront that count ≤ (max − min + 1).',
    ],
    examples: [
      {
        title: 'Raffle or giveaway draw',
        input: 'Min: 1 | Max: 100 | Count: 5 | Decimals: 0 | Unique: On',
        output: '5 distinct random integers between 1 and 100',
        note: 'Turn on Sort lowest to highest for easier ticket matching.',
      },
      {
        title: 'Test dataset sampling',
        input: 'Min: 0 | Max: 1 | Count: 10 | Decimals: 4 | Unique: Off',
        output: '10 decimal samples like 0.4821, 0.9134, ...',
        note: 'Useful for simulations, spreadsheets, or classroom statistics.',
      },
    ],
    limitations: [
      'Maximum batch size is 1,000 values per draw to keep browser rendering responsive.',
      'In unique decimal mode, if the range has fewer distinct decimal values than requested (or nearly all are exhausted), the tool displays a clear error instead of returning an incomplete list silently.',
      'This tool is not an audited or certified lottery/gambling compliance system.',
    ],
    tips: [
      'Leave Min at 1 and Max at 6 (Count: 1) to simulate a fair six-sided die roll.',
      'Use Download .txt to export large batches one number per line.',
    ],
    faqs: [
      {
        question: 'Does this use Math.random()?',
        answer:
          'No. It uses window.crypto.getRandomValues, the browser’s cryptographically strong random number generator.',
      },
      {
        question: 'Can I include negative numbers in the range?',
        answer:
          'Yes. Any minimum and maximum are allowed as long as Minimum is less than or equal to Maximum.',
      },
      {
        question: 'Why did unique mode show an error for my range?',
        answer:
          'You asked for more unique values than exist in the selected interval (for example, 10 unique integers between 1 and 5). Widen the range or disable Unique values only.',
      },
    ],
  },

  'password-generator': {
    overview:
      'Strong, unique passwords protect every online account from automated guessing and credential reuse. The Password Generator creates random passwords directly on your device using Web Crypto, lets you choose length (6–64 characters) and character sets, exclude look-alike characters, inspect an entropy estimate, and generate single passwords or batches of five.',
    howItWorksTitle: 'How strength (entropy) is estimated',
    howItWorks: [
      'Builds an active character pool from your selected sets: Uppercase (26), Lowercase (26), Numbers (10), and Symbols (24) — 86 characters when all sets are enabled (81 if excluding ambiguous I, l, 1, O, 0).',
      'Uses rejection sampling with crypto.getRandomValues to avoid modulo bias, ensures at least one character from each selected set (when length allows), and applies a Fisher-Yates shuffle.',
      'Estimates theoretical entropy as length × log₂(pool size), classifying Weak (<40 bits), Fair (40–59), Strong (60–79), and Very Strong (80+).',
    ],
    examples: [
      {
        title: 'Everyday secure account login',
        input: 'Length: 18 | Upper + Lower + Numbers + Symbols (pool: 86)',
        output: '18-character random password (~116 bits entropy — Very Strong)',
        note: 'Store generated passwords in a trusted password manager.',
      },
      {
        title: 'Password typed manually on TV or router',
        input: 'Length: 16 | Exclude ambiguous (I, l, 1, O, 0) enabled',
        output: 'Easier-to-read random password avoiding confusing glyphs',
        note: 'Reduces typos when copying by eye.',
      },
    ],
    limitations: [
      'Entropy measures randomness assuming uniform independent generation—it cannot detect if a user reuses the password across sites or exposes it in a phishing attack.',
      'Some websites restrict password length or disallow certain symbols; uncheck Symbols or adjust length if a site rejects a generated character.',
      'Downloading passwords as plain-text (.txt) creates an unencrypted file on your device—delete it after importing into a password manager.',
    ],
    tips: [
      'Use a unique password of at least 14–16 characters for important email, banking, and cloud accounts.',
      'Enable multi-factor authentication (MFA) alongside strong passwords whenever supported.',
    ],
    faqs: [
      {
        question: 'Are generated passwords sent to or saved by SmartKit?',
        answer:
          'Never. Passwords are created strictly inside your browser memory using crypto.getRandomValues and vanish once you navigate away or reset.',
      },
      {
        question: 'What does "Exclude ambiguous" remove?',
        answer:
          'It excludes five easily confused characters: uppercase I, lowercase l, digit 1, uppercase O, and digit 0.',
      },
      {
        question: 'How long should a strong password be?',
        answer:
          'For most accounts, 16–20 random characters combining letters, numbers, and symbols provides very strong resistance to brute-force attacks.',
      },
    ],
  },

  stopwatch: {
    overview:
      'A high-precision online stopwatch built for workouts, study sprints, cooking, science labs, and speed tests. It uses the browser’s monotonic performance.now() clock for drift-free timing, supports unlimited lap splits with automatic Fastest and Slowest highlighting, includes keyboard shortcuts, and exports lap tables directly to CSV.',
    howItWorksTitle: 'Why performance.now() stays accurate',
    howItWorks: [
      'Instead of counting frames or adding fixed intervals (which gradually drift), the stopwatch records a monotonic high-resolution timestamp via performance.now() when started and calculates elapsed time as accumulated + (now − start).',
      'Display updates run via requestAnimationFrame and format elapsed time to hundredths of a second (centiseconds).',
      'Each Lap entry calculates Split Time as the difference between the current elapsed total and the previous lap’s total.',
    ],
    examples: [
      {
        title: 'Tracking interval runs',
        input: 'Start → click Lap (or press L) at each 400m finish → Pause',
        output: 'Lap list showing each split, total time, plus Fastest and Slowest badges',
        note: 'Great for reviewing pacing consistency.',
      },
      {
        title: 'Logging task durations for a report',
        input: 'Record laps per task → click Download CSV',
        output: 'smartkit-stopwatch-laps.csv ready for Excel or Google Sheets',
        note: 'Rows are ordered sequentially from Lap #1 in the exported CSV.',
      },
    ],
    limitations: [
      'Visual frame refreshes may throttle in background browser tabs to save battery, though elapsed time catches up accurately when you return because it compares timestamps.',
      'Closing or refreshing the tab clears elapsed time and recorded laps because data is kept strictly in browser memory.',
      'Human reaction time (~150–250 ms) governs manual button/key presses, making this suitable for everyday timing rather than certified race officiating.',
    ],
    tips: [
      'Use keyboard shortcuts when hands are on the keyboard: Space to start/pause, L to record a lap while running, and R to reset once paused.',
      'Copy CSV lets you paste lap data directly into a spreadsheet without saving a file.',
    ],
    faqs: [
      {
        question: 'Does switching browser tabs pause the stopwatch?',
        answer:
          'No. Although visual redraws slow down in inactive tabs, the stopwatch calculates elapsed time from real monotonic timestamps so the reading remains accurate when you switch back.',
      },
      {
        question: 'Can I record laps while the stopwatch is paused?',
        answer:
          'The Lap button is active while the stopwatch is running to prevent duplicate zero-length split entries.',
      },
      {
        question: 'Why are laps displayed newest-first on screen but oldest-first in CSV?',
        answer:
          'Showing the newest lap at the top keeps your most recent split visible without scrolling, while exporting oldest-first matches natural chronological spreadsheet order.',
      },
    ],
  },

  'countdown-timer': {
    overview:
      'Stay focused during study blocks, cooking, presentations, or workouts with a flexible Countdown Timer featuring a visual progress ring, six quick presets (1 min to 1 hour), custom hour/minute/second inputs, an instant +1 min extender, live browser tab updates, and an optional gentle Web Audio chime when time reaches zero.',
    howItWorksTitle: 'How the countdown stays on schedule',
    howItWorks: [
      'When started, the timer stores a fixed target end timestamp (Date.now() + remainingSeconds × 1000) and computes remaining seconds from the clock every 200 ms.',
      'The progress ring animates using SVG stroke-dashoffset proportional to remainingSeconds ÷ initialDuration.',
      'When enabled, the completion chime synthesizes a three-note chord (C5–E5–G5) locally with the Web Audio API—no external MP3 downloads required.',
    ],
    examples: [
      {
        title: 'Pomodoro focus session',
        input: 'Click the 25 min quick preset → press Start',
        output: 'Live 25:00 countdown reflected both in the ring and browser tab title',
        note: 'Click +1 min anytime if you need a short extension without restarting.',
      },
      {
        title: 'Custom kitchen timer',
        input: 'Hours: 0 | Minutes: 12 | Seconds: 30',
        output: '00:12:30 countdown with completion chime alert',
        note: 'Make sure system audio is unmuted before stepping away.',
      },
    ],
    limitations: [
      'Some mobile operating systems and strict browser battery-saver modes suspend tabs or block Web Audio chimes after the screen locks or without prior user interaction.',
      'Putting your device to sleep pauses timers until the device wakes; it is not a replacement for native OS alarms for critical wake-up calls.',
      'Maximum single countdown duration is 7 days (604,800 seconds).',
    ],
    tips: [
      'Keep your browser tab unmuted and device volume audible if you rely on the completion chime.',
      'Press Pause to hold your remaining time or click Reset to return cleanly to the default 5-minute setup.',
    ],
    faqs: [
      {
        question: 'Why did the alarm sound not play on my phone?',
        answer:
          'Mobile browsers may mute audio if the device is on silent/vibrate mode, the screen locks, or browser autoplay rules block audio in background tabs.',
      },
      {
        question: 'Can I add time while the timer is already running?',
        answer:
          'Yes. Click "+1 min" at any time to extend the active countdown by 60 seconds without stopping it.',
      },
      {
        question: 'Does the timer work offline once the page loads?',
        answer:
          'Yes. Both countdown logic and the synthesized chime run locally inside your browser without needing external audio files.',
      },
    ],
  },
};
