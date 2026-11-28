// Everything that differs between countries: currency, regions, university types, budgets,
// the GPA bands and the wording. The rest of the app reads from here, so adding a country
// means adding one entry here plus its data files (and the country's costs, FAQ, scholarships and
// checklist).
import type { CountryId, Region, Tier, UniType } from './types';

export interface Band {
  /** On the 10-point scale: at or above this the grades look competitive. */
  yes: number;
  /** At or above this (but below `yes`) the grades are borderline. */
  maybe: number;
  label: string;
}

export interface Country {
  id: CountryId;
  name: string;
  /** "Japanese", "Irish"...: used in headings. */
  adjective: string;
  currency: string;
  regionLabel: string;
  anywhere: string;
  regions: Region[];
  types: { id: UniType; label: string }[];
  budgets: { value: number; label: string }[];
  /** Typical grade ranges by selectivity tier. Our own estimate, not published by universities. */
  bands: Record<Tier, Band>;
  oneTimeFeeLabel: string;
  /** What the programme lists are called: departments or programmes. */
  departmentsLabel: string;
  /** Sanity limits for the fee data tests. */
  plausible: { oneTime: [number, number]; firstYear: [number, number] };
  showEnglishFilter: boolean;
  heading: string;
  intro: string;
  caution: string;
  /** What matters besides grades, shown with a borderline tag. */
  borderlineHint: string;
  searchHint: string;
  footer: string;
}

const TIER_LABELS = { 1: 'Most selective', 2: 'Very selective', 3: 'Selective', 4: 'Moderately selective' } as const;
const bands = (v: Record<Tier, [number, number]>): Record<Tier, Band> => ({
  1: { yes: v[1][0], maybe: v[1][1], label: TIER_LABELS[1] },
  2: { yes: v[2][0], maybe: v[2][1], label: TIER_LABELS[2] },
  3: { yes: v[3][0], maybe: v[3][1], label: TIER_LABELS[3] },
  4: { yes: v[4][0], maybe: v[4][1], label: TIER_LABELS[4] },
});

export const COUNTRIES: Record<CountryId, Country> = {
  japan: {
    id: 'japan',
    name: 'Japan',
    adjective: 'Japanese',
    currency: '¥',
    regionLabel: 'Region',
    anywhere: 'Anywhere in Japan',
    regions: ['Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'],
    types: [
      { id: 'national', label: 'National' },
      { id: 'public', label: 'Public' },
      { id: 'private', label: 'Private' },
    ],
    budgets: [
      { value: 700000, label: 'Up to ¥700,000' },
      { value: 1100000, label: 'Up to ¥1,100,000' },
      { value: 1300000, label: 'Up to ¥1,300,000' },
    ],
    bands: bands({ 1: [8.5, 7.5], 2: [8.0, 7.0], 3: [7.5, 6.5], 4: [7.0, 6.0] }),
    oneTimeFeeLabel: 'Entrance fee (one-time)',
    departmentsLabel: "Master's departments",
    plausible: { oneTime: [100000, 500000], firstYear: [400000, 3000000] },
    showEnglishFilter: true,
    heading: 'Where could you study engineering in Japan?',
    intro: 'Compare {n} Japanese universities for an engineering master\'s: fees with their sources, rankings, courses, and a rough fit level for your grades.',
    borderlineHint: 'A strong research plan and a supervisor who wants you matter more here.',
    caution: 'Admission in Japan is mostly project-based: research plans, supervisors and exams matter as much as grades. The tags are an estimate, not a prediction.',
    searchHint: 'Try "Todai", "aerospace" or "tokyo robotics"',
    footer: 'Fees, rankings and requirements change; always confirm with the university. Rankings: QS World University Rankings 2027. Logos belong to their universities.',
  },
  ireland: {
    id: 'ireland',
    name: 'Ireland',
    adjective: 'Irish',
    currency: '€',
    regionLabel: 'Province',
    anywhere: 'Anywhere in Ireland',
    regions: ['Leinster', 'Munster', 'Connacht', 'Ulster'],
    types: [
      { id: 'university', label: 'University' },
      { id: 'technological', label: 'Technological university' },
    ],
    budgets: [
      { value: 15000, label: 'Up to €15,000' },
      { value: 22000, label: 'Up to €22,000' },
      { value: 30000, label: 'Up to €30,000' },
    ],
    // Irish taught master's normally ask for a 2:1 (about 60-65% on most Indian scales), so the
    // bands sit lower than Japan's; the technological universities also accept a strong 2:2.
    bands: bands({ 1: [7.5, 6.5], 2: [7.0, 6.0], 3: [6.5, 5.5], 4: [6.0, 5.0] }),
    oneTimeFeeLabel: 'Application fee',
    departmentsLabel: "Master's programmes",

    plausible: { oneTime: [0, 300], firstYear: [8000, 40000] },
    showEnglishFilter: false,
    heading: 'Where could you study engineering in Ireland?',
    intro: 'Compare {n} Irish universities for an engineering master\'s: non-EU fees with their sources, rankings, programmes, and a rough fit level for your grades.',
    borderlineHint: 'Your English score, personal statement and relevant background can decide it, and each programme sets its own minimum.',
    caution: 'Irish master\'s admissions lean on grades (usually a 2:1 or equivalent) but each programme sets its own rules, and fees are for non-EU students. The tags are an estimate, not a prediction.',
    searchHint: 'Try "UCD", "civil" or "dublin robotics"',
    footer: 'Fees are for non-EU students on full-time taught programmes and change every year; always confirm with the university. Rankings: QS World University Rankings 2027. Logos belong to their universities.',
  },
  sweden: {
    id: 'sweden',
    name: 'Sweden',
    adjective: 'Swedish',
    currency: 'SEK ',
    regionLabel: 'Part of Sweden',
    anywhere: 'Anywhere in Sweden',
    regions: ['Götaland', 'Svealand', 'Norrland'],
    types: [
      { id: 'university', label: 'University' },
      { id: 'technical', label: 'Technical university' },
    ],
    budgets: [
      { value: 150000, label: 'Up to SEK 150,000' },
      { value: 170000, label: 'Up to SEK 170,000' },
      { value: 190000, label: 'Up to SEK 190,000' },
    ],
    // Swedish master's admission is a ranking of applicants on grades and relevant courses, so the
    // bands sit between Japan's and Ireland's; the most popular programmes fill with strong grades.
    bands: bands({ 1: [8.0, 7.0], 2: [7.5, 6.5], 3: [7.0, 6.0], 4: [6.5, 5.5] }),
    oneTimeFeeLabel: 'Application fee',
    departmentsLabel: "Master's programmes",
    plausible: { oneTime: [0, 2000], firstYear: [80000, 300000] },
    showEnglishFilter: false,
    heading: 'Where could you study engineering in Sweden?',
    intro: 'Compare {n} Swedish universities for an engineering master\'s: non-EU fees with their sources, rankings, programmes, and a rough fit level for your grades.',
    borderlineHint: 'Swedish universities rank applicants on grades and relevant courses (maths, programming), and your motivation letter can matter for popular programmes.',
    caution: 'Swedish master\'s admissions rank applicants on their grades and the courses they took, through one national application round. Fees are for non-EU students. The tags are an estimate, not a prediction.',
    searchHint: 'Try "KTH", "machine learning" or "gothenburg software"',
    footer: 'Fees are for non-EU students on two-year master\'s programmes and change every year; always confirm with the university. Rankings: QS World University Rankings 2027. Logos belong to their universities.',
  },
  germany: {
    id: 'germany',
    name: 'Germany',
    adjective: 'German',
    currency: '€',
    regionLabel: 'State',
    anywhere: 'Anywhere in Germany',
    regions: ['Baden-Württemberg', 'Bavaria', 'Berlin', 'Hesse', 'Lower Saxony', 'North Rhine-Westphalia', 'Saxony'],
    // Every German university listed so far is one of the TU9 technical universities.
    types: [{ id: 'technical', label: 'Technical university (TU9)' }],
    budgets: [
      { value: 1000, label: 'Up to €1,000 (semester fees only)' },
      { value: 4000, label: 'Up to €4,000' },
      { value: 15000, label: 'Up to €15,000' },
    ],
    // German public universities admit on grades converted to the German scale, and the top
    // technical universities are among the most selective in Europe for Indian applicants.
    bands: bands({ 1: [8.5, 7.5], 2: [8.0, 7.0], 3: [7.5, 6.5], 4: [7.0, 6.0] }),
    oneTimeFeeLabel: 'Application fee',
    departmentsLabel: "Master's programmes",
    plausible: { oneTime: [0, 200], firstYear: [100, 15000] },
    showEnglishFilter: true,
    heading: 'Where could you study engineering in Germany?',
    intro: 'Compare {n} German universities for an engineering master\'s: fees and semester contributions with their sources, rankings, programmes, and a rough fit level for your grades.',
    borderlineHint: 'German universities convert your grades to their own scale, and a matching bachelor\'s (credits in the right subjects) can decide it.',
    caution: 'German master\'s admissions look closely at your grades and whether your bachelor\'s matches the programme, and many programmes are taught in German. Most public universities charge no tuition, but some do. The tags are an estimate, not a prediction.',
    searchHint: 'Try "TUM", "automotive" or "munich informatics"',
    footer: 'Fees are for non-EU students; most German public universities charge only a semester contribution, which changes every semester. Always confirm with the university. Rankings: QS World University Rankings 2027. Logos belong to their universities.',
  },
};

export const COUNTRY_LIST: Country[] = [COUNTRIES.japan, COUNTRIES.ireland, COUNTRIES.sweden, COUNTRIES.germany];

/** The amount in the country's currency, or "Not found" when the source did not show it. */
export function formatMoney(n: number | null, country: CountryId): string {
  if (n === null) return 'Not found';
  if (n === 0) return 'None';
  return `${COUNTRIES[country].currency}${n.toLocaleString('en-US')}`;
}
