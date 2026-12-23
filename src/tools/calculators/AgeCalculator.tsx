import { useState, useMemo } from 'react';
import { CopyButton, ResetButton, ValidationMessage, inputClassName, labelClassName } from '../../components/ToolActions';

function toLocalDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateInput(value: string): Date | null {
  if (!value) return null;
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  if (
    date.getFullYear() !== parts[0] ||
    date.getMonth() !== parts[1] - 1 ||
    date.getDate() !== parts[2]
  ) {
    return null;
  }
  return date;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function AgeCalculator() {
  const todayStr = useMemo(() => toLocalDateInput(new Date()), []);
  const [birthDate, setBirthDate] = useState('1995-06-15');
  const [asOfDate, setAsOfDate] = useState(todayStr);

  const calculation = useMemo(() => {
    const dob = parseDateInput(birthDate);
    const ref = parseDateInput(asOfDate);

    if (!birthDate) {
      return { error: null, data: null };
    }
    if (!dob) {
      return { error: 'The date of birth entered is invalid.', data: null };
    }
    if (!ref) {
      return { error: 'Please select a valid reference date.', data: null };
    }
    if (dob.getTime() > ref.getTime()) {
      return { error: 'Date of birth cannot be after the reference date.', data: null };
    }

    let years = ref.getFullYear() - dob.getFullYear();
    let months = ref.getMonth() - dob.getMonth();
    let days = ref.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthLastDay = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
      days += prevMonthLastDay;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const msPerDay = 1000 * 60 * 60 * 24;
    const totalDays = Math.floor((ref.getTime() - dob.getTime()) / msPerDay);
    const totalWeeks = Math.floor(totalDays / 7);
    const remainingWeekDays = totalDays % 7;
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;

    // Next birthday calculation (Feb 29 resolves consistently to Mar 1 in non-leap years)
    const resolveBirthdayInYear = (year: number) => {
      const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      if (dob.getMonth() === 1 && dob.getDate() === 29 && !isLeapYear) {
        return new Date(year, 2, 1);
      }
      return new Date(year, dob.getMonth(), dob.getDate());
    };
    const birthdayThisYear = resolveBirthdayInYear(ref.getFullYear());
    const isBirthdayToday =
      birthdayThisYear.getMonth() === ref.getMonth() &&
      birthdayThisYear.getDate() === ref.getDate();
    let nextBirthday = birthdayThisYear;
    if (nextBirthday.getTime() <= ref.getTime()) {
      nextBirthday = resolveBirthdayInYear(ref.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.round((nextBirthday.getTime() - ref.getTime()) / msPerDay);

    return {
      error: null,
      data: {
        years,
        months,
        days,
        totalDays,
        totalWeeks,
        remainingWeekDays,
        totalMonths,
        totalHours,
        bornWeekday: WEEKDAYS[dob.getDay()],
        nextBirthdayWeekday: WEEKDAYS[nextBirthday.getDay()],
        nextBirthdayFormatted: nextBirthday.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        daysUntilBirthday,
        isBirthdayToday,
      },
    };
  }, [birthDate, asOfDate]);

  const summaryText = calculation.data
    ? `Age: ${calculation.data.years} years, ${calculation.data.months} months, ${calculation.data.days} days (as of ${asOfDate}). Total days: ${calculation.data.totalDays.toLocaleString()}. Next birthday: ${calculation.data.nextBirthdayFormatted} (${calculation.data.daysUntilBirthday} days away).`
    : '';

  function handleReset() {
    setBirthDate('');
    setAsOfDate(toLocalDateInput(new Date()));
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="dob-input" className={labelClassName}>
            Date of birth
          </label>
          <input
            id="dob-input"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            max={asOfDate || undefined}
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="as-of-input" className={labelClassName}>
            Calculate age as of
          </label>
          <input
            id="as-of-input"
            type="date"
            value={asOfDate}
            onChange={(e) => setAsOfDate(e.target.value)}
            className={inputClassName}
          />
        </div>
      </div>

      <ValidationMessage message={calculation.error} />

      {calculation.data && (
        <>
          <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 sm:p-8">
            <p className="text-xs font-medium text-blue-400 mb-3">Exact age</p>
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3 tabular-nums">
              <div>
                <span className="text-4xl sm:text-5xl font-bold text-white font-mono">
                  {calculation.data.years}
                </span>
                <span className="ml-2 text-sm text-slate-400">
                  {calculation.data.years === 1 ? 'year' : 'years'}
                </span>
              </div>
              <div>
                <span className="text-4xl sm:text-5xl font-bold text-white font-mono">
                  {calculation.data.months}
                </span>
                <span className="ml-2 text-sm text-slate-400">
                  {calculation.data.months === 1 ? 'month' : 'months'}
                </span>
              </div>
              <div>
                <span className="text-4xl sm:text-5xl font-bold text-white font-mono">
                  {calculation.data.days}
                </span>
                <span className="ml-2 text-sm text-slate-400">
                  {calculation.data.days === 1 ? 'day' : 'days'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
              <span>Born on a {calculation.data.bornWeekday}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span>
                {calculation.data.isBirthdayToday
                  ? 'Happy birthday today!'
                  : `Next birthday in ${calculation.data.daysUntilBirthday.toLocaleString()} days (${calculation.data.nextBirthdayWeekday}, ${calculation.data.nextBirthdayFormatted})`}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            <div className="rounded-xl bg-[#070c1b] border border-slate-800/80 p-4">
              <p className="text-xs text-slate-400">Total months</p>
              <p className="mt-1 text-xl font-semibold text-white font-mono">
                {calculation.data.totalMonths.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl bg-[#070c1b] border border-slate-800/80 p-4">
              <p className="text-xs text-slate-400">Total weeks</p>
              <p className="mt-1 text-xl font-semibold text-white font-mono">
                {calculation.data.totalWeeks.toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                +{calculation.data.remainingWeekDays} days
              </p>
            </div>
            <div className="rounded-xl bg-[#070c1b] border border-slate-800/80 p-4">
              <p className="text-xs text-slate-400">Total days</p>
              <p className="mt-1 text-xl font-semibold text-white font-mono">
                {calculation.data.totalDays.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl bg-[#070c1b] border border-slate-800/80 p-4">
              <p className="text-xs text-slate-400">Approx. hours</p>
              <p className="mt-1 text-xl font-semibold text-white font-mono">
                {calculation.data.totalHours.toLocaleString()}
              </p>
            </div>
          </div>
        </>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyButton text={summaryText} label="Copy Summary" variant="primary" />
        <ResetButton onClick={handleReset} />
      </div>
    </div>
  );
}
