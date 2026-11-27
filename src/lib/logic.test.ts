import { describe, it, expect } from 'vitest';
import { UNIVERSITIES } from '../data';
import { toTenPoint, matchUniversity, rankForGpa, BANDS } from './match';
import { applyFilters, NO_FILTERS } from './filter';
import { search } from './search';

const searchUniversities = (unis: typeof UNIVERSITIES, q: string) => search(unis, q).map((h) => h.uni);

const byId = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;

describe('GPA conversion', () => {
  it('converts every scale to a 10-point equivalent and rejects impossible values', () => {
    expect(toTenPoint(8.2, '10')).toBe(8.2);
    expect(toTenPoint(3.4, '4')).toBe(8.5);
    expect(toTenPoint(76, 'percent')).toBe(7.6);
    expect(toTenPoint(11, '10')).toBeNull();
    expect(toTenPoint(-1, '4')).toBeNull();
    expect(toTenPoint(Number.NaN, 'percent')).toBeNull();
  });
});

describe('Yes / Maybe / No', () => {
  it('tags by the selectivity band of each university', () => {
    const tokyo = byId('tokyo'); // tier 1: yes 8.5, maybe 7.5
    expect(matchUniversity(tokyo, 8.6).tag).toBe('Yes');
    expect(matchUniversity(tokyo, 8.5).tag).toBe('Yes');
    expect(matchUniversity(tokyo, 8.0).tag).toBe('Maybe');
    expect(matchUniversity(tokyo, 7.4).tag).toBe('No');
    expect(matchUniversity(byId('shibaura'), 7.4).tag).toBe('Yes'); // tier 4: yes 7.0
  });

  it('gives a reason with every tag', () => {
    expect(matchUniversity(byId('kyoto'), 8.0).reason).toMatch(/borderline/);
  });

  it('lists good fits first, most selective first within each tag', () => {
    const ranked = rankForGpa(UNIVERSITIES, 7.2); // gives all three tags
    const tags = ranked.map((r) => r.match.tag);
    expect(new Set(tags)).toEqual(new Set(['Yes', 'Maybe', 'No']));
    expect(tags.indexOf('Maybe')).toBeGreaterThan(tags.lastIndexOf('Yes'));
    expect(tags.indexOf('No')).toBeGreaterThan(tags.lastIndexOf('Maybe'));
    const yes = ranked.filter((r) => r.match.tag === 'Yes').map((r) => r.uni.tier);
    expect(yes).toEqual([...yes].sort());
  });

  it('keeps bands ordered from most to least selective', () => {
    for (const t of [1, 2, 3] as const) expect(BANDS[t].yes).toBeGreaterThan(BANDS[(t + 1) as 2 | 3 | 4].yes);
  });
});

describe('search and filters', () => {
  it('finds universities by name, Japanese name, nickname or city', () => {
    expect(searchUniversities(UNIVERSITIES, 'todai')[0].id).toBe('tokyo');
    expect(searchUniversities(UNIVERSITIES, 'tokyo tech')[0].id).toBe('science-tokyo');
    expect(searchUniversities(UNIVERSITIES, '東北')[0].id).toBe('tohoku');
    expect(searchUniversities(UNIVERSITIES, 'sendai').map((u) => u.id)).toEqual(['tohoku']);
    expect(searchUniversities(UNIVERSITIES, 'zzz')).toEqual([]);
  });

  it("ranks a university's own name above nicknames and cities", () => {
    expect(searchUniversities(UNIVERSITIES, 'tok')[0].id).toBe('tokyo');
    const tokyo = searchUniversities(UNIVERSITIES, 'tokyo').map((u) => u.id);
    expect(tokyo.indexOf('science-tokyo')).toBeGreaterThan(tokyo.indexOf('tokyo'));
  });

  it('filters by course, type, region and budget, keeping unknown fees', () => {
    const aerospace = applyFilters(UNIVERSITIES, { ...NO_FILTERS, course: 'Aerospace' });
    expect(aerospace.every((u) => u.courses.includes('Aerospace'))).toBe(true);
    expect(applyFilters(UNIVERSITIES, { ...NO_FILTERS, types: ['private'] }).every((u) => u.type === 'private')).toBe(true);
    const cheap = applyFilters(UNIVERSITIES, { ...NO_FILTERS, maxFirstYear: 600000 });
    expect(cheap.some((u) => u.type === 'private' && u.fees.firstYear !== null)).toBe(false);
    expect(cheap.map((u) => u.id)).toContain('kyoto');
  });
});
