import { useState, useMemo } from 'react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

type UnitSystem = 'metric' | 'imperial';

interface BmiResult {
  bmi: number;
  category: string;
  colorClass: string;
  markerPercent: number;
  healthyRangeLabel: string;
}

function classifyBmi(bmi: number): { category: string; colorClass: string } {
  if (bmi < 18.5) return { category: 'Underweight', colorClass: 'text-sky-400' };
  if (bmi < 25) return { category: 'Normal weight', colorClass: 'text-emerald-400' };
  if (bmi < 30) return { category: 'Overweight', colorClass: 'text-amber-400' };
  return { category: 'Obesity', colorClass: 'text-rose-400' };
}

export function BmiCalculator() {
  const [system, setSystem] = useState<UnitSystem>('metric');
  const [weightKg, setWeightKg] = useState('70');
  const [heightCm, setHeightCm] = useState('175');
  const [weightLb, setWeightLb] = useState('154');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');

  const calc = useMemo<{ error: string | null; data: BmiResult | null }>(() => {
    let meters = 0;
    let kg = 0;

    if (system === 'metric') {
      const w = Number(weightKg);
      const h = Number(heightCm);
      if (!weightKg || !heightCm) return { error: null, data: null };
      if (Number.isNaN(w) || w <= 0 || w > 500) {
        return { error: 'Enter a valid weight between 1 and 500 kg.', data: null };
      }
      if (Number.isNaN(h) || h < 50 || h > 280) {
        return { error: 'Enter a valid height between 50 and 280 cm.', data: null };
      }
      kg = w;
      meters = h / 100;
    } else {
      const w = Number(weightLb);
      const ft = Number(heightFt);
      const inches = Number(heightIn || 0);
      if (!weightLb || !heightFt) return { error: null, data: null };
      if (Number.isNaN(w) || w <= 0 || w > 1100) {
        return { error: 'Enter a valid weight between 1 and 1,100 lb.', data: null };
      }
      const totalInches = ft * 12 + inches;
      if (Number.isNaN(totalInches) || totalInches < 20 || totalInches > 110) {
        return { error: 'Enter a valid height between 20 and 110 inches total.', data: null };
      }
      kg = w * 0.45359237;
      meters = totalInches * 0.0254;
    }

    const bmi = kg / (meters * meters);
    const { category, colorClass } = classifyBmi(bmi);

    // Map BMI 14..40 onto 0..100%
    const markerPercent = Math.min(100, Math.max(0, ((bmi - 14) / 26) * 100));

    const minKg = 18.5 * meters * meters;
    const maxKg = 24.9 * meters * meters;
    const healthyRangeLabel =
      system === 'metric'
        ? `${minKg.toFixed(1)} kg – ${maxKg.toFixed(1)} kg`
        : `${(minKg / 0.45359237).toFixed(1)} lb – ${(maxKg / 0.45359237).toFixed(1)} lb`;

    return {
      error: null,
      data: {
        bmi,
        category,
        colorClass,
        markerPercent,
        healthyRangeLabel,
      },
    };
  }, [system, weightKg, heightCm, weightLb, heightFt, heightIn]);

  const copySummary = calc.data
    ? `BMI: ${calc.data.bmi.toFixed(1)} (${calc.data.category}) | Healthy weight range for this height: ${calc.data.healthyRangeLabel}`
    : '';

  function handleReset() {
    setSystem('metric');
    setWeightKg('');
    setHeightCm('');
    setWeightLb('');
    setHeightFt('');
    setHeightIn('');
  }

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Unit system"
        className="flex gap-1.5 p-1 rounded-xl bg-[#070c1b] border border-slate-800/90 w-fit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={system === 'metric'}
          onClick={() => setSystem('metric')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            system === 'metric' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          Metric (kg / cm)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={system === 'imperial'}
          onClick={() => setSystem('imperial')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            system === 'imperial' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          Imperial (lb / ft, in)
        </button>
      </div>

      {system === 'metric' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="bmi-weight-kg" className={labelClassName}>
              Weight (kg)
            </label>
            <input
              id="bmi-weight-kg"
              type="number"
              step="0.1"
              min="1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="bmi-height-cm" className={labelClassName}>
              Height (cm)
            </label>
            <input
              id="bmi-height-cm"
              type="number"
              step="0.1"
              min="50"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className={inputClassName}
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="bmi-weight-lb" className={labelClassName}>
              Weight (lb)
            </label>
            <input
              id="bmi-weight-lb"
              type="number"
              step="0.1"
              min="1"
              value={weightLb}
              onChange={(e) => setWeightLb(e.target.value)}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="bmi-height-ft" className={labelClassName}>
              Height (feet)
            </label>
            <input
              id="bmi-height-ft"
              type="number"
              step="1"
              min="1"
              max="9"
              value={heightFt}
              onChange={(e) => setHeightFt(e.target.value)}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="bmi-height-in" className={labelClassName}>
              Height (inches)
            </label>
            <input
              id="bmi-height-in"
              type="number"
              step="0.5"
              min="0"
              max="11.9"
              value={heightIn}
              onChange={(e) => setHeightIn(e.target.value)}
              className={inputClassName}
            />
          </div>
        </div>
      )}

      <ValidationMessage message={calc.error} />

      {calc.data && (
        <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8 space-y-6 tabular-nums">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-400 mb-1.5">Your BMI</p>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold text-white font-mono">
                  {calc.data.bmi.toFixed(1)}
                </span>
                <span className={`text-base font-semibold ${calc.data.colorClass}`}>
                  {calc.data.category}
                </span>
              </div>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-slate-400">Healthy weight range for your height</p>
              <p className="mt-1 text-base font-mono font-semibold text-slate-100">
                {calc.data.healthyRangeLabel}
              </p>
            </div>
          </div>

          {/* Visual scale bar */}
          <div className="pt-2">
            <div className="relative h-3 rounded-full overflow-hidden flex">
              <div className="h-full bg-sky-500/80" style={{ width: '17.3%' }} />
              <div className="h-full bg-emerald-500/85" style={{ width: '25%' }} />
              <div className="h-full bg-amber-500/85" style={{ width: '19.2%' }} />
              <div className="h-full bg-rose-500/85" style={{ width: '38.5%' }} />
            </div>
            <div className="relative h-4">
              <div
                className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
                style={{ left: `${calc.data.markerPercent}%` }}
              >
                <span className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[7px] border-b-white mt-0.5" />
              </div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>14</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>40+</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-800/80">
            Note: BMI is a general screening tool for adults and does not directly measure body fat, muscle mass, or overall health.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={copySummary} label="Copy Summary" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
