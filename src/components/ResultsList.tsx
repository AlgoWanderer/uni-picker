import type { University } from '../data';
import { BANDS, type Match, type Tag } from '../lib/match';
import { formatYen } from '../lib/filter';
import Logo from './Logo';
import TagChip from './TagChip';

export interface Row {
  uni: University;
  match: Match | null;
  /** Departments that matched the search or the chosen course. */
  departments?: string[];
}

const SUMMARY: Record<Tag, string> = { Yes: 'good fits', Maybe: 'worth a try', No: 'long shots' };

/** Every university that passes the filters, with its tag when a GPA was entered. */
export default function ResultsList({ rows, onSelect, selectedId, query = '' }: { rows: Row[]; onSelect: (u: University) => void; selectedId?: string; query?: string }) {
  const counts = rows.reduce<Record<string, number>>((acc, r) => (r.match ? { ...acc, [r.match.tag]: (acc[r.match.tag] ?? 0) + 1 } : acc), {});
  const hasGpa = rows.some((r) => r.match);

  return (
    <section aria-labelledby="results-title">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="results-title" className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          {rows.length} {rows.length === 1 ? 'university' : 'universities'}
          {query.trim() && <span className="normal-case tracking-normal"> matching “{query.trim()}”</span>}
        </h2>
        {hasGpa && (
          <p className="text-sm text-stone-600 dark:text-stone-400">
            {(['Yes', 'Maybe', 'No'] as Tag[])
              .filter((t) => counts[t])
              .map((t) => `${counts[t]} ${SUMMARY[t]}`)
              .join(' · ')}
          </p>
        )}
      </div>
      {rows.length === 0 ? (
        <p className="rounded-md border border-dashed border-stone-300 p-6 text-center text-sm text-stone-500 dark:border-stone-700">
          {query.trim() ? `No university matches “${query.trim()}” with these filters. Try another word or remove a filter.` : 'No university matches these filters. Try removing one.'}
        </p>
      ) : (
        <ul className="divide-y divide-stone-200 overflow-hidden rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
          {rows.map(({ uni, match, departments = [] }) => (
            <li key={uni.id}>
              <button
                onClick={() => onSelect(uni)}
                aria-current={uni.id === selectedId}
                className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-stone-50 aria-[current=true]:bg-stone-100 dark:hover:bg-stone-800 dark:aria-[current=true]:bg-stone-800"
              >
                <Logo uni={uni} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-medium">{uni.name}</span>
                    <span className="text-xs text-stone-500">{uni.nameJa}</span>
                  </span>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    {uni.city} · {formatYen(uni.fees.firstYear)} first year{uni.qs ? ` · QS #${uni.qs.rank.replace('=', '')}` : ''}
                  </span>
                  {departments.length > 0 ? (
                    <span className="mt-1 block text-xs text-stone-700 dark:text-stone-300">
                      <span className="text-stone-400">Departments: </span>
                      {departments.slice(0, 4).join(' · ')}
                      {departments.length > 4 && <span className="text-stone-400"> +{departments.length - 4} more</span>}
                    </span>
                  ) : (
                    <span className="mt-0.5 block text-xs text-stone-400">{BANDS[uni.tier].label}</span>
                  )}
                </span>
                {match && <TagChip tag={match.tag} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
