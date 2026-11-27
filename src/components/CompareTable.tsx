import { COUNTRIES, formatMoney, type University } from '../data';
import { SCHOLARSHIPS } from '../data/scholarships';
import { bandOf, matchUniversity } from '../lib/match';
import { estimateCost, formatInr, type CostSettings } from '../lib/cost';
import { specsOf } from '../lib/specs';
import Logo from './Logo';
import TagChip from './TagChip';

const rankNumber = (u: University) => (u.qs ? Number.parseInt(u.qs.rank, 10) : Number.POSITIVE_INFINITY);

/** The chosen universities side by side, with the lowest total cost and best QS rank marked. */
export default function CompareTable({ unis, tenPoint, cost }: { unis: University[]; tenPoint: number | null; cost: CostSettings }) {
  const costs = unis.map((u) => estimateCost(u, cost));
  const inr = costs.map((c) => c?.totalInr ?? Number.POSITIVE_INFINITY);
  const cheapest = Math.min(...inr);
  const bestRank = Math.min(...unis.map(rankNumber));

  const rows: { label: string; cell: (u: University, i: number) => React.ReactNode }[] = [
    { label: 'Where', cell: (u) => `${u.city} · ${COUNTRIES[u.country].name}` },
    { label: 'Type', cell: (u) => COUNTRIES[u.country].types.find((t) => t.id === u.type)?.label },
    {
      label: 'QS 2027 rank',
      cell: (u) =>
        u.qs ? (
          <span className="tabular-nums">
            <strong>#{u.qs.rank.replace('=', '')}</strong>
            {rankNumber(u) === bestRank && unis.length > 1 && <Badge>Best rank</Badge>}
          </span>
        ) : (
          <span className="text-stone-400">No verified rank</span>
        ),
    },
    { label: 'Selectivity (our estimate)', cell: (u) => bandOf(u).label },
    ...(tenPoint === null
      ? []
      : [{ label: 'Fit for your grades', cell: (u: University) => <TagChip tag={matchUniversity(u, tenPoint).tag} /> }]),
    { label: 'Tuition, first year', cell: (u) => <span className="tabular-nums">{formatMoney(u.fees.firstYear, u.country)}</span> },
    { label: 'One-time fee (entrance or application)', cell: (u) => <span className="tabular-nums">{formatMoney(u.fees.admission, u.country)}</span> },
    {
      label: 'Estimated total cost',
      cell: (_u, i) => {
        const c = costs[i];
        if (!c) return <span className="text-stone-400">Fees not found</span>;
        return (
          <span>
            <strong className="tabular-nums">{formatInr(c.totalInr)}</strong>
            <span className="block text-xs text-stone-500">
              {c.years} {c.years === 1 ? 'year' : 'years'} · {formatInr(c.perYearInr)} a year
            </span>
            {c.totalInr === cheapest && unis.length > 1 && <Badge>Lowest cost</Badge>}
          </span>
        );
      },
    },
    {
      label: 'Courses',
      cell: (u) => (
        <ul className="flex flex-wrap gap-1">
          {u.courses.map((c) => (
            <li key={c} className="rounded bg-stone-100 px-1.5 py-0.5 text-xs dark:bg-stone-800">
              {c}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'CS specializations',
      cell: (u) =>
        specsOf(u).length === 0 ? (
          <span className="text-stone-400">Not found</span>
        ) : (
          <ul className="flex flex-wrap gap-1">
            {specsOf(u).map((s) => (
              <li key={s} className="rounded bg-stone-100 px-1.5 py-0.5 text-xs dark:bg-stone-800">
                {s}
              </li>
            ))}
          </ul>
        ),
    },
    {
      label: 'Published entry requirement',
      cell: (u) => (u.entryRequirement ? <span className="text-sm">{u.entryRequirement.text}</span> : <span className="text-stone-400">Not found</span>),
    },
    {
      label: 'Scholarships specific to it',
      cell: (u) => {
        const names = SCHOLARSHIPS.filter((s) => s.appliesTo !== 'all' && s.appliesTo.includes(u.id)).map((s) => s.name);
        return names.length ? <span className="text-sm">{names.join('; ')}</span> : <span className="text-stone-400">None listed</span>;
      },
    },
    {
      label: 'Website',
      cell: (u) => (
        <a href={u.website} target="_blank" rel="noreferrer" className="text-sm underline underline-offset-2">
          {u.domain}
        </a>
      ),
    },
  ];

  return (
    <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-stone-200 dark:border-stone-800">
            <td className="w-40 p-3" />
            {unis.map((u) => (
              <th key={u.id} scope="col" className="min-w-44 p-3 align-top font-semibold">
                <div className="flex items-start gap-2">
                  <Logo uni={u} size={28} />
                  <span>{u.name}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-stone-100 align-top last:border-0 dark:border-stone-800/60">
              <th scope="row" className="p-3 text-xs font-medium uppercase tracking-wide text-stone-500">
                {r.label}
              </th>
              {unis.map((u, i) => (
                <td key={u.id} className="p-3">
                  {r.cell(u, i)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="ml-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">{children}</span>;
}
