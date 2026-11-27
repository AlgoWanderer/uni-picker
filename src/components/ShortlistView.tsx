import { COUNTRIES, formatMoney, type CountryId, type University } from '../data';
import { SCHOLARSHIPS } from '../data/scholarships';
import { estimateCost, formatInr, type CostSettings } from '../lib/cost';
import { matchUniversity } from '../lib/match';
import { MAX_COMPARE } from '../lib/store';
import CompareTable from './CompareTable';
import CostPanel from './CostPanel';
import Logo from './Logo';
import TagChip from './TagChip';

interface Props {
  unis: University[];
  compare: string[];
  tenPoint: number | null;
  cost: CostSettings;
  name: string;
  /** True when showing a list someone shared, which is not saved yet. */
  shared: boolean;
  onSaveShared: () => void;
  onDismissShared: () => void;
  onToggleShortlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onCost: (s: CostSettings) => void;
  onName: (n: string) => void;
  onShare: () => void;
  onClear: () => void;
  onOpen: (u: University) => void;
  onGoScholarships: () => void;
}

/** Everything about the saved shortlist: costs, side-by-side comparison, scholarships, sharing. */
export default function ShortlistView(p: Props) {
  const countries = [...new Set(p.unis.map((u) => u.country))] as CountryId[];
  const chosen = p.unis.filter((u) => p.compare.includes(u.id));
  const totals = p.unis.map((u) => estimateCost(u, p.cost));
  const ids = new Set(p.unis.map((u) => u.id));
  const scholarships = SCHOLARSHIPS.filter((s) => countries.includes(s.country) && (s.appliesTo === 'all' || s.appliesTo.some((id) => ids.has(id))));

  return (
    <section className="space-y-8" aria-labelledby="sl-title">
      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="sl-title" className="text-2xl font-bold tracking-tight">
              {p.shared ? 'Shared shortlist' : 'Your shortlist'} <span className="text-stone-400">({p.unis.length})</span>
            </h2>
            <p className="mt-1 max-w-2xl text-stone-600 dark:text-stone-400">
              Star universities on the Explore tab to keep them here. Compare up to {MAX_COMPARE}, see what each would cost in total, then share or print a report.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={p.onShare} disabled={p.unis.length === 0} className="rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-40 dark:bg-stone-100 dark:text-stone-900">
              Share or print
            </button>
            {!p.shared && p.unis.length > 0 && (
              <button type="button" onClick={p.onClear} className="rounded-md border border-stone-300 px-4 py-2 text-sm hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800">
                Clear
              </button>
            )}
          </div>
        </div>

        {p.shared && (
          <div className="flex flex-wrap items-center gap-3 rounded-md border border-sky-300 bg-sky-50 px-4 py-2.5 text-sm text-sky-950 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-100">
            <span>Someone shared this list with you. It is not saved yet.</span>
            <button type="button" onClick={p.onSaveShared} className="font-medium underline">
              Save to my shortlist
            </button>
            <button type="button" onClick={p.onDismissShared} className="underline">
              Close
            </button>
          </div>
        )}

        {!p.shared && (
          <div className="max-w-sm">
            <label htmlFor="prep-name" className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">
              Your name, for the printed report (optional)
            </label>
            <input
              id="prep-name"
              value={p.name}
              onChange={(e) => p.onName(e.target.value)}
              maxLength={60}
              placeholder="e.g. Priya Sharma"
              className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900"
            />
          </div>
        )}
      </div>

      {p.unis.length === 0 ? (
        <div className="rounded-lg border border-dashed border-stone-300 p-10 text-center dark:border-stone-700">
          <p className="font-medium">Nothing here yet</p>
          <p className="mt-1 text-sm text-stone-500">Go to Explore and tap the ☆ next to a university to add it.</p>
        </div>
      ) : (
        <>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">Universities and estimated total cost</h3>
            <ul className="divide-y divide-stone-200 overflow-hidden rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
              {p.unis.map((u, i) => {
                const c = totals[i];
                const canPick = p.compare.includes(u.id) || p.compare.length < MAX_COMPARE;
                return (
                  <li key={u.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
                    <label className={`flex items-center gap-2 text-xs ${canPick ? 'cursor-pointer' : 'opacity-40'}`} title={canPick ? 'Include in the comparison' : `You can compare up to ${MAX_COMPARE}`}>
                      <input type="checkbox" checked={p.compare.includes(u.id)} disabled={!canPick} onChange={() => p.onToggleCompare(u.id)} className="h-4 w-4" />
                      Compare
                    </label>
                    <button type="button" onClick={() => p.onOpen(u)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                      <Logo uni={u} size={32} />
                      <span className="min-w-0">
                        <span className="block font-medium">{u.name}</span>
                        <span className="block text-xs text-stone-500">
                          {u.city} · {COUNTRIES[u.country].name} · {formatMoney(u.fees.firstYear, u.country)} a year
                        </span>
                      </span>
                    </button>
                    {p.tenPoint !== null && <TagChip tag={matchUniversity(u, p.tenPoint).tag} />}
                    <span className="w-36 text-right">
                      {c ? (
                        <>
                          <strong className="tabular-nums">{formatInr(c.totalInr)}</strong>
                          <span className="block text-xs text-stone-500">
                            {c.years} {c.years === 1 ? 'year' : 'years'} in total
                          </span>
                        </>
                      ) : (
                        <span className="text-xs text-stone-400">Fees not found</span>
                      )}
                    </span>
                    {!p.shared && (
                      <button type="button" aria-label={`Remove ${u.name}`} onClick={() => p.onToggleShortlist(u.id)} className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800">
                        ✕
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-stone-500">
              Total = tuition for every year + one-time fee + living costs + a one-off allowance for flights, visa and setup. Estimates only: change the assumptions below.
              {totals.some((c) => c?.missingOneTimeFee) && ' Where a one-time fee was not found it is left out, so that total may be slightly low.'}
            </p>
          </div>

          <CostPanel countries={countries} settings={p.cost} onChange={p.onCost} />

          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">Side by side</h3>
            {chosen.length >= 2 ? (
              <CompareTable unis={chosen} tenPoint={p.tenPoint} cost={p.cost} />
            ) : (
              <p className="rounded-md border border-dashed border-stone-300 p-5 text-sm text-stone-500 dark:border-stone-700">Tick “Compare” on at least two universities above to see them side by side.</p>
            )}
          </div>

          {scholarships.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">Scholarships that may apply</h3>
              <ul className="space-y-1.5 text-sm">
                {scholarships.map((s) => (
                  <li key={s.id}>
                    <strong>{s.name}</strong>: {s.amount}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={p.onGoScholarships} className="text-sm underline underline-offset-2">
                See details and sources
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
