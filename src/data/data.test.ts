// Guards the data rules: no number without a source, no duplicates, sane values.
import { describe, it, expect } from 'vitest';
import { UNIVERSITIES, GAPS, COUNTRIES, universitiesIn } from '.';
import type { Source } from './types';

const JAPAN = universitiesIn('japan');
const IRELAND = universitiesIn('ireland');
const SWEDEN = universitiesIn('sweden');
const GERMANY = universitiesIn('germany');

const validSource = (s: Source) => /^https:\/\//.test(s.url) && /^\d{4}-\d{2}$/.test(s.checked) && s.label.length > 5;

describe('university data', () => {
  it('has unique ids and names', () => {
    const ids = UNIVERSITIES.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(UNIVERSITIES.map((u) => u.name)).size).toBe(ids.length);
  });

  it('gives every fee figure and every ranking a source and a check date', () => {
    for (const u of UNIVERSITIES) {
      expect(validSource(u.fees.source), `${u.id} fees source`).toBe(true);
      expect(u.fees.basis.length, `${u.id} fees basis`).toBeGreaterThan(5);
      if (u.qs) expect(validSource(u.qs.source), `${u.id} QS source`).toBe(true);
    }
  });

  it("only has plausible amounts in each country's currency", () => {
    for (const u of UNIVERSITIES) {
      const { oneTime, firstYear: yearly } = COUNTRIES[u.country].plausible;
      const { admission, firstYear } = u.fees;
      if (admission !== null) expect(admission, u.id).toBeGreaterThanOrEqual(oneTime[0]);
      if (admission !== null) expect(admission, u.id).toBeLessThanOrEqual(oneTime[1]);
      if (firstYear !== null) expect(firstYear, u.id).toBeGreaterThanOrEqual(yearly[0]);
      if (firstYear !== null) expect(firstYear, u.id).toBeLessThanOrEqual(yearly[1]);
    }
  });

  it('has a sourced list of real departments for every university, or says why not', () => {
    for (const u of UNIVERSITIES) {
      if (!u.departments) {
        expect(GAPS[u.id], `${u.id} has no departments and no reason`).toBeTruthy();
        continue;
      }
      expect(validSource(u.departments.source), `${u.id} departments source`).toBe(true);
      expect(u.departments.schools.flatMap((s) => s.departments).length, u.id).toBeGreaterThan(0);
      expect(u.courses.length, `${u.id}: no department maps to a course`).toBeGreaterThan(0);
    }
  });

  it('puts every Japanese university in the region its prefecture belongs to', () => {
    const REGION_OF: Record<string, string> = {
      Hokkaido: 'Hokkaido', Miyagi: 'Tohoku', Fukushima: 'Tohoku',
      Tokyo: 'Kanto', Kanagawa: 'Kanto', Chiba: 'Kanto', Saitama: 'Kanto', Ibaraki: 'Kanto', Gunma: 'Kanto',
      Aichi: 'Chubu', Gifu: 'Chubu', Shizuoka: 'Chubu', Nagano: 'Chubu', Niigata: 'Chubu', Ishikawa: 'Chubu',
      Osaka: 'Kansai', Kyoto: 'Kansai', Hyogo: 'Kansai', Nara: 'Kansai', Shiga: 'Kansai',
      Okayama: 'Chugoku', Hiroshima: 'Chugoku', Yamaguchi: 'Chugoku', Kochi: 'Shikoku', Fukuoka: 'Kyushu', Kumamoto: 'Kyushu',
    };
    for (const u of JAPAN) {
      expect(REGION_OF[u.area], `${u.id}: unknown prefecture ${u.area}`).toBeDefined();
      expect(u.region, `${u.id} (${u.area})`).toBe(REGION_OF[u.area]);
    }
  });

  it('puts every Irish university in the province its county belongs to', () => {
    const PROVINCE_OF: Record<string, string> = { Dublin: 'Leinster', Kildare: 'Leinster', Westmeath: 'Leinster', Cork: 'Munster', Limerick: 'Munster', Waterford: 'Munster', Galway: 'Connacht' };
    for (const u of IRELAND) {
      expect(PROVINCE_OF[u.area], `${u.id}: unknown county ${u.area}`).toBeDefined();
      expect(u.region, `${u.id} (${u.area})`).toBe(PROVINCE_OF[u.area]);
    }
  });

  it('puts every Swedish university in the land its county belongs to', () => {
    const LAND_OF: Record<string, string> = { Stockholm: 'Svealand', Uppsala: 'Svealand', Skåne: 'Götaland', 'Västra Götaland': 'Götaland', Östergötland: 'Götaland', Norrbotten: 'Norrland' };
    for (const u of SWEDEN) {
      expect(LAND_OF[u.area], `${u.id}: unknown county ${u.area}`).toBeDefined();
      expect(u.region, `${u.id} (${u.area})`).toBe(LAND_OF[u.area]);
    }
  });

  it('files every German university under its own state', () => {
    for (const u of GERMANY) expect(u.region, u.id).toBe(u.area);
  });

  it('only uses the regions and types of its own country', () => {
    for (const u of UNIVERSITIES) {
      const c = COUNTRIES[u.country];
      expect(c.regions, `${u.id} region`).toContain(u.region);
      expect(c.types.map((t) => t.id), `${u.id} type`).toContain(u.type);
    }
  });

  it('has real Japanese names and no nickname shared by two universities in a country', () => {
    // Genuinely shared nicknames: 名大 (Nagoya) and 明大 (Meiji) are both "Meidai".
    const SHARED = new Set(['meidai']);
    const seen = new Map<string, string>();
    for (const u of UNIVERSITIES) {
      if (u.country === 'japan') expect(u.localName, u.id).toMatch(/大学$/);
      for (const a of u.aliases) {
        const key = `${u.country}:${a.toLowerCase()}`;
        if (SHARED.has(a.toLowerCase())) continue;
        expect(seen.get(key) ?? u.id, `alias "${a}" is used by ${seen.get(key)} and ${u.id}`).toBe(u.id);
        seen.set(key, u.id);
      }
    }
  });

  it('lists at least one course and a working website for each university', () => {
    for (const u of UNIVERSITIES) {
      expect(u.courses.length, u.id).toBeGreaterThan(0);
      expect(u.website, u.id).toMatch(/^https:\/\//);
      expect(u.website, u.id).toContain(u.domain.split('.')[0]);
    }
  });
});
