// Helpers for the computer-science specializations of a university (see src/data/specializations.ts).
import { CS_SPECS, type CsSpec, type University } from '../data/types';

/** The specializations a university offers, in the site's usual order. Empty when none could be read. */
export function specsOf(u: University): CsSpec[] {
  const found = new Set((u.specializations?.items ?? []).flatMap((i) => i.specs));
  return CS_SPECS.filter((s) => found.has(s));
}

/** The names the university gives to what falls under one specialization. */
export function itemsForSpec(u: University, spec: CsSpec): string[] {
  return (u.specializations?.items ?? []).filter((i) => i.specs.includes(spec)).map((i) => i.name);
}

export const hasSpecData = (u: University) => (u.specializations?.items.length ?? 0) > 0;
