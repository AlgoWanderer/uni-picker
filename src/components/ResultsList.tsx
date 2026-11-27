import { formatMoney, type University } from '../data';
import { bandOf, type Match, type Tag } from '../lib/match';
import Logo from './Logo';
import StarButton from './StarButton';
import TagChip from './TagChip';

export interface Row {
  uni: University;
  match: Match | null;
  /** Departments that matched the search or the chosen course. */
  departments?: string[];
}

const SUMMARY: Record<Tag, string> = { Strong: 'strong fits', Good: 'good fits', Borderline: 'borderline', Reach: 'reaches' };

/** Every university that passes the filters, with its tag when a GPA was entered. */
export default function ResultsList({ rows, onSelect, selectedId, query = '', starred, onToggleStar, note }: { rows: Row[]; onSelect: (u: University) => void; selectedId?: string; query?: string; starred: Set<string>; onToggleStar: (id: string) => void; note?: string }) {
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
            {(['Strong', 'Good', 'Borderline', 'Reach'] as Tag[])
              .filter((t) => counts[t])
              .map((t) => `${counts[t]} ${SUMMARY[t]}`)
              .join(' · ')}
          </p>
        )}
      </div>
      {note && <p className="mb-3 text-xs text-stone-500">{note}</p>}
      {rows.length === 0 ? (
        <p className="rounded-md border border-dashed border-stone-300 p-6 text-center text-sm text-stone-500 dark:border-stone-700">
          {query.trim() ? `No university matches “${query.trim()}” with these filters. Try another word or remove a filter.` : 'No university matches these filters. Try removing one.'}
        </p>
      ) : (
        <ul className="divide-y divide-stone-200 overflow-hidden rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
          {rows.map(({ uni, match, departments = [] }) => (
            <li key={uni.id} className="flex items-start">
              <button
                onClick={() => onSelect(uni)}
                aria-current={uni.id === selectedId}
                className="flex min-w-0 flex-1 items-start gap-3 px-4 py-3 text-left hover:bg-stone-50 aria-[current=true]:bg-stone-100 dark:hover:bg-stone-800 dark:aria-[current=true]:bg-stone-800"
              >
                <Logo uni={uni} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-medium">{uni.name}</span>
                    {uni.localName && <span className="text-xs text-stone-500">{uni.localName}</span>}
                  </span>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    {uni.city} · {formatMoney(uni.fees.firstYear, uni.country)} first year{uni.qs ? ` · QS #${uni.qs.rank.replace('=', '')}` : ''}
                  </span>
                  {departments.length > 0 ? (
                    <span className="mt-1 block text-xs text-stone-700 dark:text-stone-300">
                      <span className="text-stone-400">Departments: </span>
                      {departments.slice(0, 4).join(' · ')}
                      {departments.length > 4 && <span className="text-stone-400"> +{departments.length - 4} more</span>}
                    </span>
                  ) : (
                    <span className="mt-0.5 block text-xs text-stone-400">{bandOf(uni).label}</span>
                  )}
                </span>
                {match && <TagChip tag={match.tag} />}
              </button>
              <StarButton on={starred.has(uni.id)} name={uni.name} onToggle={() => onToggleStar(uni.id)} className="mr-2 mt-2.5" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
