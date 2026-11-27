import { describe, it, expect } from 'vitest';
import { UNIVERSITIES } from '../data';
import { SCHOLARSHIPS } from '../data/scholarships';
import { CHECKLIST, PHASES } from '../data/checklist';
import { DEFAULT_COST_SETTINGS, defaultLiving, estimateCost, formatInr } from './cost';
import { parseList, shareUrl } from './store';

const byId = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;
const FX = DEFAULT_COST_SETTINGS.fx;

describe('cost estimate', () => {
  it('uses the survey average plus the region rent difference for Japan', () => {
    expect(defaultLiving(byId('tokyo'))).toBe(105000 + 57000 - 41000);
    expect(defaultLiving(byId('tohoku'))).toBe(105000 + 26000 - 41000);
    expect(defaultLiving(byId('tokyo'))).toBeGreaterThan(defaultLiving(byId('tohoku')));
  });

  it('adds tuition for every year, the one-time fee, living and the one-off allowance', () => {
    const c = estimateCost(byId('tokyo'))!;
    expect(c.years).toBe(2);
    expect(c.total).toBe(535800 * 2 + 282000 + 121000 * 24 + 300000);
    expect(c.totalInr).toBeCloseTo(c.total * FX.JPY, 5);
    expect(c.perYearInr).toBeCloseTo(c.totalInr / 2, 5);
  });

  it('works in euro for Ireland and leaves out a one-time fee that was not found', () => {
    const c = estimateCost(byId('ucd'))!;
    expect(c.years).toBe(1);
    expect(c.missingOneTimeFee).toBe(true);
    expect(c.total).toBe(29500 + 1500 * 12 + 2000);
    expect(c.totalInr).toBeCloseTo(c.total * FX.EUR, 5);
    // A known application fee is counted.
    expect(estimateCost(byId('tcd'))!.oneTimeFee).toBe(55);
  });

  it('lets the reader change years, living cost and exchange rates', () => {
    const c = estimateCost(byId('ucd'), { fx: { EUR: 100, JPY: 1 }, living: { ireland: 1000 }, years: { ireland: 2 } })!;
    expect(c.total).toBe(29500 * 2 + 1000 * 24 + 2000);
    expect(c.totalInr).toBe(c.total * 100);
  });

  it('gives no estimate when the tuition is unknown', () => {
    const noFees = { ...byId('ucd'), fees: { ...byId('ucd').fees, firstYear: null } };
    expect(estimateCost(noFees)).toBeNull();
  });

  it('prints rupees in lakh and crore', () => {
    expect(formatInr(2850000)).toBe('₹28.5 lakh');
    expect(formatInr(12000000)).toBe('₹1.20 crore');
  });
});

describe('share links', () => {
  const known = new Set(UNIVERSITIES.map((u) => u.id));
  it('keeps only known universities, once each, in order', () => {
    expect(parseList('?list=tokyo,ucd,nope,tokyo', known)).toEqual(['tokyo', 'ucd']);
    expect(parseList('?country=ireland', known)).toEqual([]);
    expect(parseList('', known)).toEqual([]);
  });
  it('carries only the university ids', () => {
    expect(shareUrl(['tokyo', 'ucd'], 'https://x.test/app')).toBe('https://x.test/app?list=tokyo,ucd');
    expect(shareUrl([], 'https://x.test/app')).toBe('https://x.test/app');
  });
});

describe('scholarships and checklist data', () => {
  it('gives every scholarship a source, a window and real university ids', () => {
    const ids = new Set(UNIVERSITIES.map((u) => u.id));
    expect(new Set(SCHOLARSHIPS.map((s) => s.id)).size).toBe(SCHOLARSHIPS.length);
    for (const s of SCHOLARSHIPS) {
      expect(s.source.url, s.id).toMatch(/^https:\/\//);
      expect(s.source.checked, s.id).toMatch(/^\d{4}-\d{2}$/);
      expect(s.window.length, s.id).toBeGreaterThan(10);
      if (s.appliesTo !== 'all') {
        for (const id of s.appliesTo) {
          expect(ids.has(id), `${s.id} → ${id}`).toBe(true);
          expect(byId(id).country, `${s.id} → ${id}`).toBe(s.country);
        }
      }
    }
  });

  it('has a checklist for each country, with unique ids and known phases', () => {
    expect(new Set(CHECKLIST.map((s) => s.id)).size).toBe(CHECKLIST.length);
    for (const country of ['japan', 'ireland'] as const) {
      const steps = CHECKLIST.filter((s) => s.country === country);
      expect(steps.length).toBeGreaterThan(5);
      for (const s of steps) {
        expect(PHASES[country], s.id).toContain(s.phase);
        if (s.link) expect(s.link.url, s.id).toMatch(/^https:\/\//);
      }
      for (const phase of PHASES[country]) expect(steps.some((s) => s.phase === phase), `${country}: ${phase}`).toBe(true);
    }
  });
});
