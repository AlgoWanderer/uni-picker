import type { Course, Region, UniType, University } from '../data/types';

export interface Filters {
  course: Course | 'any';
  types: UniType[]; // empty = all
  regions: Region[]; // empty = all
  /** Upper limit on first-year fees in yen; null = no limit. */
  maxFirstYear: number | null;
  englishOnly: boolean;
}

export const NO_FILTERS: Filters = { course: 'any', types: [], regions: [], maxFirstYear: null, englishOnly: false };

export function applyFilters(unis: University[], f: Filters): University[] {
  return unis.filter(
    (u) =>
      (f.course === 'any' || u.courses.includes(f.course)) &&
      (f.types.length === 0 || f.types.includes(u.type)) &&
      (f.regions.length === 0 || f.regions.includes(u.region)) &&
      // A university whose fees are unknown is kept: hiding it would imply it is too expensive.
      (f.maxFirstYear === null || u.fees.firstYear === null || u.fees.firstYear <= f.maxFirstYear) &&
      (!f.englishOnly || u.englishPrograms === true),
  );
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\s.'’-]+/g, '');

/** How well a university matches a query: lower is better, null is no match. */
function matchScore(u: University, q: string): number | null {
  const own = [u.name, u.nameJa].map(normalize);
  const nicknames = u.aliases.map(normalize);
  // "The University of Tokyo" should match "tokyo" as if the name started with it.
  if (own.some((n) => n.startsWith(q) || n.replace(/^(the)?universityof/, '').startsWith(q))) return 0;
  if (nicknames.some((n) => n.startsWith(q))) return 1;
  if ([...own, ...nicknames].some((n) => n.includes(q))) return 2;
  if (normalize(u.city).includes(q)) return 3;
  return null;
}

/**
 * Universities matching a typed name: English or Japanese name, a nickname ("Todai",
 * "Tokyo Tech") or the city. A university's own name beats a nickname, which beats the city.
 */
export function searchUniversities(unis: University[], query: string): University[] {
  const q = normalize(query);
  if (!q) return unis;
  return unis
    .map((u) => ({ u, score: matchScore(u, q) }))
    .filter((x): x is { u: University; score: number } => x.score !== null)
    .sort((a, b) => a.score - b.score || a.u.name.localeCompare(b.u.name))
    .map((x) => x.u);
}

export const formatYen = (n: number | null) => (n === null ? 'Not found' : `¥${n.toLocaleString('en-US')}`);
