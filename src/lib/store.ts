// What the reader keeps between visits (shortlist, comparison, cost settings, checklist ticks),
// saved in this browser only. Nothing leaves the device unless they copy a share link.
import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_COST_SETTINGS, type CostSettings } from './cost';

const KEY = 'uni-picker:v1';
export const MAX_COMPARE = 4;

export interface Saved {
  shortlist: string[];
  compare: string[];
  cost: CostSettings;
  /** Ticked checklist step ids. */
  checked: string[];
  /** Printed on the report: "Prepared for". */
  name: string;
}

const EMPTY: Saved = { shortlist: [], compare: [], cost: DEFAULT_COST_SETTINGS, checked: [], name: '' };

function load(): Saved {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const p = JSON.parse(raw) as Partial<Saved>;
    return {
      shortlist: Array.isArray(p.shortlist) ? p.shortlist.filter((x) => typeof x === 'string') : [],
      compare: Array.isArray(p.compare) ? p.compare.filter((x) => typeof x === 'string') : [],
      cost: { ...DEFAULT_COST_SETTINGS, ...p.cost, fx: { ...DEFAULT_COST_SETTINGS.fx, ...p.cost?.fx } },
      checked: Array.isArray(p.checked) ? p.checked.filter((x) => typeof x === 'string') : [],
      name: typeof p.name === 'string' ? p.name : '',
    };
  } catch {
    return EMPTY;
  }
}

export function useSaved() {
  const [saved, setSaved] = useState<Saved>(load);
  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
      // Private mode or a full disk: the app still works, it just won't remember.
    }
  }, [saved]);

  const update = useCallback((patch: (s: Saved) => Partial<Saved>) => setSaved((s) => ({ ...s, ...patch(s) })), []);

  const toggleShortlist = useCallback(
    (id: string) =>
      update((s) => {
        const on = s.shortlist.includes(id);
        return { shortlist: on ? s.shortlist.filter((x) => x !== id) : [...s.shortlist, id], compare: on ? s.compare.filter((x) => x !== id) : s.compare };
      }),
    [update],
  );
  const toggleCompare = useCallback(
    (id: string) => update((s) => ({ compare: s.compare.includes(id) ? s.compare.filter((x) => x !== id) : s.compare.length < MAX_COMPARE ? [...s.compare, id] : s.compare })),
    [update],
  );
  const toggleChecked = useCallback((id: string) => update((s) => ({ checked: s.checked.includes(id) ? s.checked.filter((x) => x !== id) : [...s.checked, id] })), [update]);

  return { saved, update, toggleShortlist, toggleCompare, toggleChecked };
}

/** The ids in a share link's ?list=, keeping only universities we know. */
export function parseList(search: string, known: Set<string>): string[] {
  const raw = new URLSearchParams(search).get('list');
  if (!raw) return [];
  return [...new Set(raw.split(',').map((s) => s.trim()).filter((id) => known.has(id)))];
}

/** A link that opens the app on this list. Carries only university ids: no grades, no name. */
export function shareUrl(ids: string[], base = `${window.location.origin}${window.location.pathname}`): string {
  return ids.length === 0 ? base : `${base}?list=${ids.join(',')}`;
}
