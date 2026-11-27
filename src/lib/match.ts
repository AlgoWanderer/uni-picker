// Turns a GPA into a Yes / Maybe / No tag for each university. Deliberately simple and visible:
// Japanese master's admissions weigh research plans, supervisor contact, entrance exams and
// English scores at least as much as grades, so this is a rough estimate of grade fit only.
import type { Tier, University } from '../data/types';

export type Scale = '10' | '4' | 'percent';
export type Tag = 'Yes' | 'Maybe' | 'No';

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
 * Typical grade ranges by selectivity tier, on the 10-point scale. Our own estimate:
 * at or above `yes` the grades look competitive; between `maybe` and `yes` they are borderline.
 */
export const BANDS: Record<Tier, { yes: number; maybe: number; label: string }> = {
  1: { yes: 8.5, maybe: 7.5, label: 'Most selective' },
  2: { yes: 8.0, maybe: 7.0, label: 'Very selective' },
  3: { yes: 7.5, maybe: 6.5, label: 'Selective' },
  4: { yes: 7.0, maybe: 6.0, label: 'Moderately selective' },
};

export interface Match {
  tag: Tag;
  reason: string;
}

const fmt = (n: number) => n.toFixed(1).replace(/\.0$/, '');

/** The tag for one university, with a one-line reason. */
export function matchUniversity(uni: University, tenPoint: number): Match {
  const band = BANDS[uni.tier];
  if (tenPoint >= band.yes) {
    return { tag: 'Yes', reason: `Your grades (${fmt(tenPoint)}/10) are at or above the typical range for this tier (${fmt(band.yes)}+).` };
  }
  if (tenPoint >= band.maybe) {
    return {
      tag: 'Maybe',
      reason: `Your grades (${fmt(tenPoint)}/10) are borderline for this tier (${fmt(band.maybe)}–${fmt(band.yes)}). A strong research plan and a supervisor who wants you matter more here.`,
    };
  }
  return {
    tag: 'No',
    reason: `Your grades (${fmt(tenPoint)}/10) are below the typical range for this tier (${fmt(band.maybe)}+). Not impossible, but you would need other strengths to stand out.`,
  };
}

const TAG_ORDER: Record<Tag, number> = { Yes: 0, Maybe: 1, No: 2 };

/**
 * Ranks universities for a GPA: best fits first. Within a tag, the more selective
 * universities come first, since those are the most valuable matches.
 */
export function rankForGpa(unis: University[], tenPoint: number) {
  return unis
    .map((uni) => ({ uni, match: matchUniversity(uni, tenPoint) }))
    .sort((a, b) => TAG_ORDER[a.match.tag] - TAG_ORDER[b.match.tag] || a.uni.tier - b.uni.tier || a.uni.name.localeCompare(b.uni.name));
}
