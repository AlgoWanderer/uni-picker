// Inputs for the cost estimator. Every figure is either from a cited page or marked as our own
// rough estimate, and the reader can change all of them in the app.
import type { CountryId, Region, Source } from './types';
import { official } from './sources';

/** Exchange rates to Indian rupees, from exchangerate-api.com's open rates (EUR and JPY on 27 November 2026, SEK on 28 November 2026). */
export const FX_DEFAULT = {
  EUR: 101.42,
  JPY: 0.5804,
  SEK: 9.06,
  asOf: '27–28 Nov 2026',
  source: { label: 'Open exchange rates (exchangerate-api.com)', url: 'https://open.er-api.com/v6/latest/INR', checked: '2026-11' } satisfies Source,
};

export interface CostBasis {
  /** Years a typical full-time master's takes there. */
  years: number;
  yearsNote: string;
  /** Flights, visa, insurance and setting up, once. Our own estimate in local currency. */
  oneOff: number;
  oneOffNote: string;
  livingSource: Source;
  livingNote: string;
}

export const COST_BASIS: Record<CountryId, CostBasis> = {
  japan: {
    years: 2,
    yearsNote: "Japanese master's degrees take two years. We multiply the first-year tuition by two (national university tuition is the same each year).",
    oneOff: 300000,
    oneOffNote: 'Our rough estimate for flights, visa, insurance and setting up a home. Not from a source.',
    livingSource: official('JASSO 2023 survey of privately financed international students, on Study in Japan', 'https://www.studyinjapan.go.jp/en/life/cost-of-living/'),
    livingNote: 'The survey gives an average of ¥105,000 a month and average rent by region. We start from that and swap in your region\'s rent (¥41,000 is the national average), so Tokyo comes out higher and Tohoku lower. Study costs are not included.',
  },
  ireland: {
    years: 1,
    yearsNote: "Most Irish taught master's take one year. Some take two: change it if yours does.",
    oneOff: 2000,
    oneOffNote: 'Our rough estimate for flights, health insurance, immigration registration and a rental deposit. Not from a source.',
    livingSource: official('National College of Ireland: living costs', 'https://www.ncirl.ie/Students/International/Fees-and-Funding/Cost-of-Living'),
    livingNote: 'No official average exists. NCI advises at least €1,200 a month in Dublin, and study-abroad sites quote €1,000 to €2,000. Our defaults (Dublin €1,500, nearby €1,300, elsewhere €1,200) are rough estimates: change them.',
  },
  sweden: {
    years: 2,
    yearsNote: "Swedish master's degrees take two years (120 credits). We multiply the first-year tuition by two (fees are set per programme and paid each semester).",
    oneOff: 25000,
    oneOffNote: 'Our rough estimate for flights, the SEK 1,500 residence permit fee and setting up a home. Not from a source.',
    livingSource: official('Swedish Migration Agency: residence permit for higher education', 'https://www.migrationsverket.se/en/you-want-to-apply/study/higher-education.html'),
    livingNote: 'For a residence permit you must show at least SEK 10,656 a month (for applications made in 2026). We use that as the default outside Stockholm and SEK 12,000 in Stockholm, where rents are higher (our rough estimate): change them.',
  },
  germany: {
    years: 2,
    yearsNote: "German master's degrees usually take two years (four semesters). We multiply the first-year fees by two.",
    oneOff: 2500,
    oneOffNote: 'Our rough estimate for flights, the visa, the APS certificate, health insurance at the start and a rental deposit. Not from a source.',
    livingSource: official('DAAD India: master studies in Germany', 'https://www.daad.in/en/study-research-in-germany/studying-in-germany/master-studies/'),
    livingNote: 'DAAD India says you need about €1,150 a month (rent, food, health insurance, study material and leisure), from a 2023 Deutsches Studentenwerk survey. We use €1,150 everywhere except Munich, where we use €1,400 because rents are much higher (our rough estimate): change them.',
  },
};

/** JASSO survey: national average monthly total and average rent, by region (yen). */
export const JAPAN_LIVING = { total: 105000, rentNational: 41000, rentTokyo: 57000 };
export const JAPAN_RENT: Record<string, number> = {
  Kanto: 51000,
  Hokkaido: 34000,
  Tohoku: 26000,
  Chubu: 30000,
  Kansai: 40000,
  Chugoku: 26000,
  Shikoku: 27000,
  Kyushu: 29000,
};

/** Irish monthly living estimate by county, euro. Our own rough estimate. */
export const IRELAND_LIVING = { dublin: 1500, nearDublin: 1300, elsewhere: 1200 };
export const IRELAND_REGION_FALLBACK: Region = 'Munster';

/** Swedish monthly living cost, SEK: the Migration Agency minimum, and our rough Stockholm estimate. */
export const SWEDEN_LIVING = { minimum: 10656, stockholm: 12000 };
/** German monthly living cost, euro: DAAD India's figure, and our rough Munich estimate. */
export const GERMANY_LIVING = { average: 1150, munich: 1400 };
