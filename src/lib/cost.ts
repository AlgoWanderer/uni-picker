// Estimates what a master's would cost in total, in the country's currency and in rupees. Every
// input can be changed by the reader; defaults come from src/data/costs.ts.
import type { CountryId, University } from '../data/types';
import { COST_BASIS, FX_DEFAULT, GERMANY_LIVING, IRELAND_LIVING, JAPAN_LIVING, JAPAN_RENT, SWEDEN_LIVING } from '../data/costs';

/** The currency each country's fees are in. */
export const CURRENCY_OF: Record<CountryId, Currency> = { japan: 'JPY', ireland: 'EUR', sweden: 'SEK', germany: 'EUR' };
export type Currency = 'EUR' | 'JPY' | 'SEK';

/** Each currency's rate box: what one unit is called, and how finely it steps. */
export const FX_INPUTS: { code: Currency; unit: string; step: number }[] = [
  { code: 'EUR', unit: '€1', step: 0.01 },
  { code: 'SEK', unit: 'SEK 1', step: 0.01 },
  { code: 'JPY', unit: '¥1', step: 0.0001 },
];

export interface CostSettings {
  fx: Record<Currency, number>;
  /** Monthly living cost per country, in that currency; null/absent = use the default for the city. */
  living: Partial<Record<CountryId, number | null>>;
  /** Years of study per country; absent = the typical length. */
  years: Partial<Record<CountryId, number>>;
}

export const DEFAULT_COST_SETTINGS: CostSettings = { fx: { EUR: FX_DEFAULT.EUR, JPY: FX_DEFAULT.JPY, SEK: FX_DEFAULT.SEK }, living: {}, years: {} };

export const toInr = (amount: number, country: CountryId, fx: CostSettings['fx']) => amount * fx[CURRENCY_OF[country]];

/** The default monthly living cost for the university's city, in the country's currency. */
export function defaultLiving(uni: University): number {
  if (uni.country === 'japan') {
    const rent = uni.area === 'Tokyo' ? JAPAN_LIVING.rentTokyo : (JAPAN_RENT[uni.region] ?? JAPAN_LIVING.rentNational);
    return JAPAN_LIVING.total + rent - JAPAN_LIVING.rentNational;
  }
  if (uni.country === 'sweden') return uni.area === 'Stockholm' ? SWEDEN_LIVING.stockholm : SWEDEN_LIVING.minimum;
  if (uni.country === 'germany') return uni.city === 'Munich' ? GERMANY_LIVING.munich : GERMANY_LIVING.average;
  if (uni.area === 'Dublin') return IRELAND_LIVING.dublin;
  if (uni.area === 'Kildare') return IRELAND_LIVING.nearDublin;
  return IRELAND_LIVING.elsewhere;
}

export interface CostBreakdown {
  years: number;
  livingPerMonth: number;
  /** In the country's currency. */
  tuition: number;
  oneTimeFee: number;
  living: number;
  oneOff: number;
  total: number;
  /** In rupees. */
  totalInr: number;
  /** Rupees per year of study, a more intuitive number to compare. */
  perYearInr: number;
  /** True when the one-time fee was not found, so the total may be slightly low. */
  missingOneTimeFee: boolean;
}

/** null when the university's tuition is unknown. */
export function estimateCost(uni: University, settings: CostSettings = DEFAULT_COST_SETTINGS): CostBreakdown | null {
  if (uni.fees.firstYear === null) return null;
  const basis = COST_BASIS[uni.country];
  const years = settings.years[uni.country] ?? basis.years;
  const livingPerMonth = settings.living[uni.country] ?? defaultLiving(uni);
  const tuition = uni.fees.firstYear * years;
  const oneTimeFee = uni.fees.admission ?? 0;
  const living = livingPerMonth * 12 * years;
  const total = tuition + oneTimeFee + living + basis.oneOff;
  const totalInr = toInr(total, uni.country, settings.fx);
  return { years, livingPerMonth, tuition, oneTimeFee, living, oneOff: basis.oneOff, total, totalInr, perYearInr: totalInr / years, missingOneTimeFee: uni.fees.admission === null };
}

/** Rupees in lakh or crore, the way people here read them: ₹28.6 lakh. */
export function formatInr(n: number): string {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} crore`;
  return `₹${(n / 1e5).toFixed(1)} lakh`;
}
