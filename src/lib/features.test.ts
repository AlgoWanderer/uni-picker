import { describe, it, expect } from 'vitest';
import { UNIVERSITIES, CS_GAPS, CS_SPECS } from '../data';
import { SPECIALIZATIONS as SPECS_JP_IE } from '../data/specializations';
import { SWEDEN_GERMANY_SPECIALIZATIONS } from '../data/sweden-germany-specializations';
import { applyFilters, NO_FILTERS } from './filter';
import { hasSpecData, itemsForSpec, specsOf } from './specs';
import { parseQuery, search } from './search';
import { SCHOLARSHIPS } from '../data/scholarships';
import { CHECKLIST, PHASES } from '../data/checklist';
import { DEFAULT_COST_SETTINGS, defaultLiving, estimateCost, formatInr } from './cost';
import { parseList, shareUrl } from './store';

const byId = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;
const SPECIALIZATIONS = { ...SPECS_JP_IE, ...SWEDEN_GERMANY_SPECIALIZATIONS };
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
    const c = estimateCost(byId('ucd'), { fx: { EUR: 100, JPY: 1, SEK: 1 }, living: { ireland: 1000 }, years: { ireland: 2 } })!;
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
    for (const country of ['japan', 'ireland', 'sweden', 'germany'] as const) {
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

describe('computer science specializations', () => {
  const UNI_IDS = new Set(UNIVERSITIES.map((u) => u.id));

  it('has a sourced list or a stated reason for every university', () => {
    for (const u of UNIVERSITIES) {
      if (!u.specializations) {
        expect(CS_GAPS[u.id], `${u.id} has no specializations and no reason`).toBeTruthy();
        continue;
      }
      expect(u.specializations.source.url, u.id).toMatch(/^https:\/\//);
      expect(u.specializations.source.checked, u.id).toMatch(/^\d{4}-\d{2}$/);
      expect(u.specializations.items.length, u.id).toBeGreaterThan(0);
      for (const item of u.specializations.items) {
        expect(item.name.length, u.id).toBeGreaterThan(3);
        expect(item.specs.length, `${u.id}: ${item.name}`).toBeGreaterThan(0);
        for (const s of item.specs) expect(CS_SPECS, `${u.id}: ${item.name}`).toContain(s);
      }
    }
  });

  it('only describes universities that exist, and never both a list and a gap', () => {
    for (const id of Object.keys(SPECIALIZATIONS)) expect(UNI_IDS.has(id), id).toBe(true);
    for (const id of Object.keys(CS_GAPS)) {
      expect(UNI_IDS.has(id), id).toBe(true);
      expect(SPECIALIZATIONS[id], id).toBeUndefined();
    }
  });

  it('counts a university with computing specializations as offering Computer Science', () => {
    for (const u of UNIVERSITIES) if (specsOf(u).length > 0) expect(u.courses, u.id).toContain('Computer Science');
    expect(applyFilters(UNIVERSITIES, { ...NO_FILTERS, course: 'Computer Science' }).map((u) => u.id)).toEqual(expect.arrayContaining(['kindai', 'atu', 'setu']));
  });

  it('lists the six fields of the University of Aizu master\'s', () => {
    const aizu = byId('aizu');
    const names = aizu.specializations!.items.map((i) => i.name).join('|');
    for (const f of ['Software Engineering', 'Computer Science', 'Computer Systems', 'Computer Network Systems', 'Applied Information Technologies', 'Project Management and IT Specialist']) expect(names).toContain(f);
    expect(specsOf(aizu)).toEqual(expect.arrayContaining(['Software Engineering', 'Networks & Distributed Systems', 'Systems & Architecture', 'Theory & Algorithms']));
  });

  it('puts specializations in the site\'s order and finds what each university offers', () => {
    const order = (u: (typeof UNIVERSITIES)[number]) => specsOf(u).map((s) => CS_SPECS.indexOf(s));
    for (const u of UNIVERSITIES) expect(order(u), u.id).toEqual([...order(u)].sort((a, b) => a - b));
    expect(itemsForSpec(byId('dcu'), 'Cybersecurity').join(' ')).toMatch(/Cybersecurity/);
  });

  it('filters by specialization, leaving out universities with no data', () => {
    const sec = applyFilters(UNIVERSITIES, { ...NO_FILTERS, spec: 'Cybersecurity' });
    expect(sec.length).toBeGreaterThan(15);
    expect(sec.every((u) => specsOf(u).includes('Cybersecurity'))).toBe(true);
    expect(sec.map((u) => u.id)).not.toContain('ucc');
    expect(sec.map((u) => u.id)).toEqual(expect.arrayContaining(['ul', 'galway', 'aizu']));
    expect(hasSpecData(byId('ucc'))).toBe(false);
  });

  it('understands specialization words in a search', () => {
    expect(parseQuery('cybersecurity').specs).toEqual(['Cybersecurity']);
    expect(parseQuery('machine learning ireland').specs).toEqual(['AI & Machine Learning']);
    const hits = search(UNIVERSITIES, 'cybersecurity');
    const ids = hits.map((h) => h.uni.id);
    expect(ids).toEqual(expect.arrayContaining(['ul', 'tudublin', 'aizu']));
    // A university we could read, with no cybersecurity item, is ruled out.
    expect(ids).not.toContain('kanazawa');
    // The hits say which names matched.
    expect(hits.find((h) => h.uni.id === 'ul')!.departments.join(' ')).toMatch(/Cyber Security/);
  });
});
