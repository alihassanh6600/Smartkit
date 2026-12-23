import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export const toolComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  'age-calculator': lazy(() =>
    import('./calculators/AgeCalculator').then((m) => ({ default: m.AgeCalculator }))
  ),
  'percentage-calculator': lazy(() =>
    import('./calculators/PercentageCalculator').then((m) => ({ default: m.PercentageCalculator }))
  ),
  'discount-calculator': lazy(() =>
    import('./calculators/DiscountCalculator').then((m) => ({ default: m.DiscountCalculator }))
  ),
  'bmi-calculator': lazy(() =>
    import('./calculators/BmiCalculator').then((m) => ({ default: m.BmiCalculator }))
  ),
  'gst-calculator': lazy(() =>
    import('./calculators/GstCalculator').then((m) => ({ default: m.GstCalculator }))
  ),
  'word-counter': lazy(() =>
    import('./text/WordCounter').then((m) => ({ default: m.WordCounter }))
  ),
  'character-counter': lazy(() =>
    import('./text/CharacterCounter').then((m) => ({ default: m.CharacterCounter }))
  ),
  'case-converter': lazy(() =>
    import('./text/CaseConverter').then((m) => ({ default: m.CaseConverter }))
  ),
  'remove-duplicate-lines': lazy(() =>
    import('./text/RemoveDuplicateLines').then((m) => ({ default: m.RemoveDuplicateLines }))
  ),
  'length-converter': lazy(() =>
    import('./converters/LengthConverter').then((m) => ({ default: m.LengthConverter }))
  ),
  'weight-converter': lazy(() =>
    import('./converters/WeightConverter').then((m) => ({ default: m.WeightConverter }))
  ),
  'temperature-converter': lazy(() =>
    import('./converters/TemperatureConverter').then((m) => ({ default: m.TemperatureConverter }))
  ),
  'qr-code-generator': lazy(() =>
    import('./generators/QrCodeGenerator').then((m) => ({ default: m.QrCodeGenerator }))
  ),
  'random-number-generator': lazy(() =>
    import('./generators/RandomNumberGenerator').then((m) => ({ default: m.RandomNumberGenerator }))
  ),
  'password-generator': lazy(() =>
    import('./generators/PasswordGenerator').then((m) => ({ default: m.PasswordGenerator }))
  ),
  stopwatch: lazy(() =>
    import('./productivity/Stopwatch').then((m) => ({ default: m.Stopwatch }))
  ),
  'countdown-timer': lazy(() =>
    import('./productivity/CountdownTimer').then((m) => ({ default: m.CountdownTimer }))
  ),
};
