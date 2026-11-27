// Turns a GPA into a fit level (Strong fit / Good fit / Borderline / Reach) for each university. Deliberately simple and visible:
// Japanese master's admissions weigh research plans, supervisor contact, entrance exams and
// English scores at least as much as grades, so this is a rough estimate of grade fit only.
import type { University } from '../data/types';
import { COUNTRIES } from '../data/countries';

export type Scale = '10' | '4' | 'percent';
export type Tag = 'Strong' | 'Good' | 'Borderline' | 'Reach';

/** What the reader sees for each level. */
export const TAG_LABEL: Record<Tag, string> = { Strong: 'Strong fit', Good: 'Good fit', Borderline: 'Borderline', Reach: 'Reach' };

/** How far above a tier's `yes` grade (on the 10-point scale) counts as a strong fit rather than a good one. */
export const STRONG_MARGIN = 1;

export const SCALES: { id: Scale; label: string; max: number; step: number }[] = [
  { id: '10', label: 'CGPA out of 10', max: 10, step: 0.01 },
  { id: '4', label: 'GPA out of 4', max: 4, step: 0.01 },
  { id: 'percent', label: 'Percentage', max: 100, step: 0.1 },
];

/**
 * Converts any scale to a 10-point equivalent. These are straight-line conversions: a rough
 * guide, not an official equivalence. Universities may convert grades their own way.
 */
export function toTenPoint(value: number, scale: Scale): number | null {
  const max = SCALES.find((s) => s.id === scale)!.max;
  if (!Number.isFinite(value) || value < 0 || value > max) return null;
  if (scale === '4') return value * 2.5;
  if (scale === 'percent') return value / 10;
  return value;
}

/**
 * Typical grade ranges by selectivity tier, on the 10-point scale, for each country (see
 * src/data/countries.ts). Our own estimate: at or above `yes` the grades look competitive; between
 * `maybe` and `yes` they are borderline.
 */
export const bandOf = (uni: University) => COUNTRIES[uni.country].bands[uni.tier];

export interface Match {
  tag: Tag;
  reason: string;
}

const fmt = (n: number) => n.toFixed(1).replace(/\.0$/, '');

/** The tag for one university, with a one-line reason. */
export function matchUniversity(uni: University, tenPoint: number): Match {
  const band = bandOf(uni);
  if (tenPoint >= band.yes + STRONG_MARGIN) {
    return { tag: 'Strong', reason: `Your grades (${fmt(tenPoint)}/10) are comfortably above the typical range for this tier (${fmt(band.yes)}+).` };
  }
  if (tenPoint >= band.yes) {
    return { tag: 'Good', reason: `Your grades (${fmt(tenPoint)}/10) are at or above the typical range for this tier (${fmt(band.yes)}+).` };
  }
  if (tenPoint >= band.maybe) {
    return {
      tag: 'Borderline',
      reason: `Your grades (${fmt(tenPoint)}/10) are borderline for this tier (${fmt(band.maybe)}–${fmt(band.yes)}). ${COUNTRIES[uni.country].borderlineHint}`,
    };
  }
  return {
    tag: 'Reach',
    reason: `Your grades (${fmt(tenPoint)}/10) are below the typical range for this tier (${fmt(band.maybe)}+), so on grades alone this is a reach. Other strengths can still carry an application.`,
  };
}

const TAG_ORDER: Record<Tag, number> = { Strong: 0, Good: 1, Borderline: 2, Reach: 3 };

/**
 * Ranks universities for a GPA: best fits first. Within a tag, the more selective
 * universities come first, since those are the most valuable matches.
 */
export function rankForGpa(unis: University[], tenPoint: number) {
  return unis
    .map((uni) => ({ uni, match: matchUniversity(uni, tenPoint) }))
    .sort((a, b) => TAG_ORDER[a.match.tag] - TAG_ORDER[b.match.tag] || a.uni.tier - b.uni.tier || a.uni.name.localeCompare(b.uni.name));
}
