import type { Course, Region, UniType, University } from '../data/types';

export interface Filters {
  course: Course | 'any';
  types: UniType[]; // empty = all
  regions: Region[]; // empty = all
  /** Upper limit on first-year fees in the country's currency; null = no limit. */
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

export const formatYen = (n: number | null) => (n === null ? 'Not found' : `¥${n.toLocaleString('en-US')}`);
