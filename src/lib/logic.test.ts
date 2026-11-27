import { describe, it, expect } from 'vitest';
import { UNIVERSITIES } from '../data';
import { toTenPoint, matchUniversity, rankForGpa } from './match';
import { COUNTRIES } from '../data';
import { applyFilters, NO_FILTERS } from './filter';
import { search } from './search';

const searchUniversities = (unis: typeof UNIVERSITIES, q: string) => search(unis, q).map((h) => h.uni);

const byId = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;
const JAPAN = UNIVERSITIES.filter((u) => u.country === 'japan');
const IRELAND = UNIVERSITIES.filter((u) => u.country === 'ireland');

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
    const ranked = rankForGpa(JAPAN, 7.2); // gives all three tags
    const tags = ranked.map((r) => r.match.tag);
    expect(new Set(tags)).toEqual(new Set(['Yes', 'Maybe', 'No']));
    expect(tags.indexOf('Maybe')).toBeGreaterThan(tags.lastIndexOf('Yes'));
    expect(tags.indexOf('No')).toBeGreaterThan(tags.lastIndexOf('Maybe'));
    const yes = ranked.filter((r) => r.match.tag === 'Yes').map((r) => r.uni.tier);
    expect(yes).toEqual([...yes].sort());
  });

  it('keeps bands ordered from most to least selective, in every country', () => {
    for (const c of Object.values(COUNTRIES)) {
      for (const t of [1, 2, 3] as const) expect(c.bands[t].yes, `${c.id} tier ${t}`).toBeGreaterThan(c.bands[(t + 1) as 2 | 3 | 4].yes);
      for (const t of [1, 2, 3, 4] as const) expect(c.bands[t].yes, `${c.id} tier ${t}`).toBeGreaterThan(c.bands[t].maybe);
    }
  });

  it("uses each country's own bands", () => {
    // 6.8/10: borderline at the top Irish universities but a clear No at the top Japanese ones.
    expect(matchUniversity(byId('tcd'), 6.8).tag).toBe('Maybe');
    expect(matchUniversity(byId('tokyo'), 6.8).tag).toBe('No');
    expect(matchUniversity(byId('mtu'), 6.8).tag).toBe('Yes');
  });
});

describe('search and filters', () => {
  it('finds universities by name, Japanese name, nickname or city', () => {
    expect(searchUniversities(JAPAN, 'todai')[0].id).toBe('tokyo');
    expect(searchUniversities(JAPAN, 'tokyo tech')[0].id).toBe('science-tokyo');
    expect(searchUniversities(JAPAN, '東北')[0].id).toBe('tohoku');
    expect(searchUniversities(JAPAN, 'sendai').map((u) => u.id)).toEqual(['tohoku']);
    expect(searchUniversities(JAPAN, 'zzz')).toEqual([]);
  });

  it("ranks a university's own name above nicknames and cities", () => {
    expect(searchUniversities(JAPAN, 'tok')[0].id).toBe('tokyo');
    const tokyo = searchUniversities(JAPAN, 'tokyo').map((u) => u.id);
    expect(tokyo.indexOf('science-tokyo')).toBeGreaterThan(tokyo.indexOf('tokyo'));
  });

  it('finds Irish universities by name, nickname, county or course', () => {
    expect(searchUniversities(IRELAND, 'ucd')[0].id).toBe('ucd');
    expect(searchUniversities(IRELAND, 'trinity')[0].id).toBe('tcd');
    expect(searchUniversities(IRELAND, 'galway').map((u) => u.id)).toContain('galway');
    expect(searchUniversities(IRELAND, 'aeronautical').map((u) => u.id)).toContain('ul');
    expect(searchUniversities(IRELAND, 'zzz')).toEqual([]);
  });

  it('filters Irish universities by province, type and budget', () => {
    const munster = applyFilters(IRELAND, { ...NO_FILTERS, regions: ['Munster'] });
    expect(munster.map((u) => u.id).sort()).toEqual(['mtu', 'setu', 'ucc', 'ul']);
    expect(applyFilters(IRELAND, { ...NO_FILTERS, types: ['technological'] }).every((u) => u.type === 'technological')).toBe(true);
    const cheap = applyFilters(IRELAND, { ...NO_FILTERS, maxFirstYear: 15000 });
    expect(cheap.map((u) => u.id).sort()).toEqual(['atu', 'maynooth', 'mtu', 'setu', 'tudublin']);
  });

  it('filters by course, type, region and budget, keeping unknown fees', () => {
    const aerospace = applyFilters(JAPAN, { ...NO_FILTERS, course: 'Aerospace' });
    expect(aerospace.every((u) => u.courses.includes('Aerospace'))).toBe(true);
    expect(applyFilters(JAPAN, { ...NO_FILTERS, types: ['private'] }).every((u) => u.type === 'private')).toBe(true);
    const cheap = applyFilters(JAPAN, { ...NO_FILTERS, maxFirstYear: 600000 });
    expect(cheap.some((u) => u.type === 'private' && u.fees.firstYear !== null)).toBe(false);
    expect(cheap.map((u) => u.id)).toContain('kyoto');
  });
});
