// Guards the data rules: no number without a source, no duplicates, sane values.
import { describe, it, expect } from 'vitest';
import { UNIVERSITIES, DEPARTMENT_GAPS } from '.';
import type { Source } from './types';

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

  it('only has plausible yen amounts', () => {
    for (const u of UNIVERSITIES) {
      const { admission, firstYear } = u.fees;
      if (admission !== null) expect(admission, u.id).toBeGreaterThanOrEqual(100000);
      if (admission !== null) expect(admission, u.id).toBeLessThanOrEqual(500000);
      if (firstYear !== null) expect(firstYear, u.id).toBeGreaterThanOrEqual(400000);
      if (firstYear !== null) expect(firstYear, u.id).toBeLessThanOrEqual(3000000);
    }
  });

  it('has a sourced list of real departments for every university, or says why not', () => {
    for (const u of UNIVERSITIES) {
      if (!u.departments) {
        expect(DEPARTMENT_GAPS[u.id], `${u.id} has no departments and no reason`).toBeTruthy();
        continue;
      }
      expect(validSource(u.departments.source), `${u.id} departments source`).toBe(true);
      expect(u.departments.schools.flatMap((s) => s.departments).length, u.id).toBeGreaterThan(0);
      expect(u.courses.length, `${u.id}: no department maps to a course`).toBeGreaterThan(0);
    }
  });

  it('puts every university in the region its prefecture belongs to', () => {
    const REGION_OF: Record<string, string> = {
      Hokkaido: 'Hokkaido', Miyagi: 'Tohoku', Fukushima: 'Tohoku',
      Tokyo: 'Kanto', Kanagawa: 'Kanto', Chiba: 'Kanto', Saitama: 'Kanto', Ibaraki: 'Kanto', Gunma: 'Kanto',
      Aichi: 'Chubu', Gifu: 'Chubu', Shizuoka: 'Chubu', Nagano: 'Chubu', Niigata: 'Chubu', Ishikawa: 'Chubu',
      Osaka: 'Kansai', Kyoto: 'Kansai', Hyogo: 'Kansai', Nara: 'Kansai', Shiga: 'Kansai',
      Okayama: 'Chugoku', Hiroshima: 'Chugoku', Yamaguchi: 'Chugoku', Kochi: 'Shikoku', Fukuoka: 'Kyushu', Kumamoto: 'Kyushu',
    };
    for (const u of UNIVERSITIES) {
      expect(REGION_OF[u.prefecture], `${u.id}: unknown prefecture ${u.prefecture}`).toBeDefined();
      expect(u.region, `${u.id} (${u.prefecture})`).toBe(REGION_OF[u.prefecture]);
    }
  });

  it('has real Japanese names and no nickname shared by two universities', () => {
    // Genuinely shared nicknames: 名大 (Nagoya) and 明大 (Meiji) are both "Meidai".
    const SHARED = new Set(['meidai']);
    const seen = new Map<string, string>();
    for (const u of UNIVERSITIES) {
      expect(u.nameJa, u.id).toMatch(/大学$/);
      for (const a of u.aliases) {
        const key = a.toLowerCase();
        if (SHARED.has(key)) continue;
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
