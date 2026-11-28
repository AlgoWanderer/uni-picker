// Checks the Swedish and German data and the parts of the app that differ for them: currency,
// costs, search and filters.
import { describe, it, expect } from 'vitest';
import { formatMoney, universitiesIn } from '../data';
import { FX_DEFAULT } from '../data/costs';
import { SCHOLARSHIPS } from '../data/scholarships';
import { applyFilters, NO_FILTERS } from './filter';
import { matchUniversity } from './match';
import { search } from './search';
import { defaultLiving, estimateCost } from './cost';

const SWEDEN = universitiesIn('sweden');
const GERMANY = universitiesIn('germany');
const byId = (id: string) => [...SWEDEN, ...GERMANY].find((u) => u.id === id)!;
const ids = (list: { id: string }[]) => list.map((u) => u.id).sort();

describe('Sweden', () => {
  it('shows fees in kronor with the SEK 900 application fee', () => {
    expect(formatMoney(byId('kth').fees.firstYear, 'sweden')).toBe('SEK 192,500');
    for (const u of SWEDEN) expect(u.fees.admission, u.id).toBe(900);
  });

  it('estimates two years in kronor, converted at the SEK rate', () => {
    const c = estimateCost(byId('chalmers'))!;
    expect(c.years).toBe(2);
    expect(c.total).toBe(190000 * 2 + 900 + 10656 * 24 + 25000);
    expect(c.totalInr).toBeCloseTo(c.total * FX_DEFAULT.SEK, 5);
    expect(defaultLiving(byId('kth'))).toBeGreaterThan(defaultLiving(byId('ltu')));
  });

  it('finds universities by nickname, city and programme', () => {
    expect(search(SWEDEN, 'kth')[0].uni.id).toBe('kth');
    expect(search(SWEDEN, 'gothenburg').map((h) => h.uni.id)).toEqual(['chalmers']);
    expect(search(SWEDEN, 'spacecraft').map((h) => h.uni.id)).toEqual(['ltu']);
    expect(search(SWEDEN, 'machine learning').map((h) => h.uni.id)).toEqual(expect.arrayContaining(['kth', 'lund', 'liu']));
  });

  it('filters by part of Sweden, type and budget', () => {
    expect(ids(applyFilters(SWEDEN, { ...NO_FILTERS, regions: ['Svealand'] }))).toEqual(['kth', 'uppsala']);
    expect(ids(applyFilters(SWEDEN, { ...NO_FILTERS, types: ['technical'] }))).toEqual(['chalmers', 'kth', 'ltu']);
    expect(ids(applyFilters(SWEDEN, { ...NO_FILTERS, maxFirstYear: 150000 }))).toEqual(['ltu', 'uppsala']);
  });
});

describe('Germany', () => {
  it('counts tuition only where it is charged', () => {
    expect(byId('karlsruhe').fees.firstYear).toBe(2 * (1500 + 184));
    expect(byId('tudresden').fees.firstYear).toBe(2 * 361);
    // The page did not show RWTH's semester contribution, so there is no estimate rather than a guess.
    expect(estimateCost(byId('rwth'))).toBeNull();
  });

  it('estimates two years in euro, with Munich dearer than elsewhere', () => {
    const c = estimateCost(byId('tudresden'))!;
    expect(c.total).toBe(722 * 2 + 75 + 1150 * 24 + 2500);
    expect(defaultLiving(byId('tum'))).toBeGreaterThan(defaultLiving(byId('tudresden')));
  });

  it('finds universities by nickname, city and programme', () => {
    expect(search(GERMANY, 'tum')[0].uni.id).toBe('tum');
    expect(search(GERMANY, 'aachen')[0].uni.id).toBe('rwth');
    expect(search(GERMANY, 'automotive').map((h) => h.uni.id)).toContain('rwth');
    expect(search(GERMANY, 'infotech').map((h) => h.uni.id)).toEqual(['stuttgart']);
  });

  it('separates tuition-free universities with the budget filter', () => {
    expect(ids(applyFilters(GERMANY, { ...NO_FILTERS, maxFirstYear: 1000 }))).toEqual(['hannover', 'rwth', 'tuberlin', 'tudarmstadt', 'tudresden']);
    expect(applyFilters(GERMANY, { ...NO_FILTERS, englishOnly: true }).every((u) => u.englishPrograms === true)).toBe(true);
  });

  it("uses Germany's bands", () => {
    expect(matchUniversity(byId('tum'), 8.5).tag).toBe('Good');
    expect(matchUniversity(byId('tum'), 7.0).tag).toBe('Reach');
  });
});

describe('Swedish and German scholarships', () => {
  it('has scholarships for both countries', () => {
    expect(SCHOLARSHIPS.filter((s) => s.country === 'sweden').length).toBeGreaterThan(3);
    expect(SCHOLARSHIPS.filter((s) => s.country === 'germany').length).toBeGreaterThan(1);
  });
});
