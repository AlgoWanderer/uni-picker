import { GAPS, CS_GAPS, COUNTRIES, formatMoney, type University } from '../data';
import { itemsForSpec, specsOf } from '../lib/specs';
import { departmentName } from '../lib/courses';
import { bandOf, type Match } from '../lib/match';
import Logo from './Logo';
import TagChip from './TagChip';
import StarButton from './StarButton';

function SourceLink({ label, url, checked }: { label: string; url: string; checked: string }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="text-xs text-stone-500 underline decoration-stone-300 underline-offset-2 hover:text-stone-800 dark:hover:text-stone-200">
      Source: {label} (checked {checked})
    </a>
  );
}

/** Everything we know about one university, each number with its source. */
export default function UniversityCard({ uni, match, starred, onToggleStar, onClose }: { uni: University; match: Match | null; starred: boolean; onToggleStar: () => void; onClose: () => void }) {
  const { fees } = uni;
  const country = COUNTRIES[uni.country];
  const typeLabel = country.types.find((t) => t.id === uni.type)?.label;
  return (
    <article aria-labelledby={`${uni.id}-title`} className="space-y-6 rounded-lg border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-stone-800 dark:bg-stone-900">
      <header className="flex items-start gap-4">
        <Logo uni={uni} size={56} />
        <div className="min-w-0 flex-1">
          <h2 id={`${uni.id}-title`} className="text-xl font-semibold">
            {uni.name}
          </h2>
          <p className="text-sm text-stone-500">
            {[uni.localName, uni.city, typeLabel].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-2 text-stone-700 dark:text-stone-300">{uni.knownFor}</p>
        </div>
        <StarButton on={starred} name={uni.name} onToggle={onToggleStar} />
        <button onClick={onClose} aria-label="Close" className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800">
          ✕
        </button>
      </header>

      {match && (
        <div className="flex items-start gap-3 rounded-md bg-stone-50 p-3 dark:bg-stone-800/60">
          <TagChip tag={match.tag} />
          <p className="text-sm">{match.reason}</p>
        </div>
      )}

      <section>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">Fees</h3>
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-md border border-stone-200 p-3 dark:border-stone-800">
            <dt className="text-xs text-stone-500">{country.oneTimeFeeLabel}</dt>
            <dd className="text-lg font-semibold tabular-nums">{formatMoney(fees.admission, uni.country)}</dd>
          </div>
          <div className="rounded-md border border-stone-200 p-3 dark:border-stone-800">
            <dt className="text-xs text-stone-500">First-year fees</dt>
            <dd className="text-lg font-semibold tabular-nums">{formatMoney(fees.firstYear, uni.country)}</dd>
          </div>
        </dl>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
          {fees.basis}.{fees.note ? ` ${fees.note}` : ''}
        </p>
        <SourceLink {...fees.source} />
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">How good it is</h3>
          {uni.qs ? (
            <>
              <p>
                <span className="text-lg font-semibold tabular-nums">#{uni.qs.rank.replace('=', '')}</span>
                {uni.qs.rank.startsWith('=') && <span className="text-sm text-stone-500"> (joint)</span>} in the world, {uni.qs.edition}
              </p>
              <SourceLink {...uni.qs.source} />
            </>
          ) : (
            <p className="text-sm text-stone-600 dark:text-stone-400">No verified QS 2027 rank found. Many strong specialist universities sit outside the top 500 or aren't ranked.</p>
          )}
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Our selectivity estimate: <strong>{bandOf(uni).label}</strong>
          </p>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">Engineering courses</h3>
          <ul className="flex flex-wrap gap-1.5">
            {uni.courses.map((c) => (
              <li key={c} className="rounded bg-stone-100 px-2 py-0.5 text-xs dark:bg-stone-800">
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-stone-500">
            {uni.coursesApproximate ? 'Approximate: no current department list was found. ' : 'Worked out from the departments below. '}
            {!country.showEnglishFilter ? '' : uni.englishPrograms === true ? 'Has English-taught options.' : uni.englishPrograms === null ? 'English-taught options not confirmed.' : ''}
          </p>
        </div>
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">{country.departmentsLabel}</h3>
        {uni.departments ? (
          <div className="space-y-3">
            {uni.departments.schools.map((school) => (
              <div key={school.name}>
                <p className="text-sm font-medium">{school.name}</p>
                <ul className="mt-1 grid gap-x-6 gap-y-0.5 text-sm text-stone-600 sm:grid-cols-2 dark:text-stone-400">
                  {school.departments.map((d) => (
                    <li key={departmentName(d)}>{departmentName(d)}</li>
                  ))}
                </ul>
              </div>
            ))}
            {uni.departments.note && <p className="text-xs text-stone-500">{uni.departments.note}</p>}
            <SourceLink {...uni.departments.source} />
          </div>
        ) : (
          <p className="text-sm text-stone-600 dark:text-stone-400">{GAPS[uni.id] ?? 'No current department list was found. Check the university site.'}</p>
        )}
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">Computer science specializations</h3>
        {uni.specializations ? (
          <div className="space-y-2">
            <p className="text-xs text-stone-500">
              {uni.specializations.coverage === 'detailed' ? 'Research fields or programmes read from the official pages.' : 'Partial: only department-level names or a few items could be read.'} Tap one to see the names the university uses.
            </p>
            <div className="divide-y divide-stone-100 rounded-md border border-stone-200 dark:divide-stone-800 dark:border-stone-800">
              {specsOf(uni).map((spec) => (
                <details key={spec} className="px-3 py-2">
                  <summary className="cursor-pointer text-sm font-medium">
                    {spec} <span className="font-normal text-stone-400">({itemsForSpec(uni, spec).length})</span>
                  </summary>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm text-stone-600 dark:text-stone-400">
                    {itemsForSpec(uni, spec).map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            {uni.specializations.note && <p className="text-xs text-stone-500">{uni.specializations.note}</p>}
            <p className="text-xs text-stone-500">The nine categories are our grouping of the university&apos;s own names. English text in brackets after a Japanese name is our translation.</p>
            <SourceLink {...uni.specializations.source} />
          </div>
        ) : (
          <p className="text-sm text-stone-600 dark:text-stone-400">{CS_GAPS[uni.id] ?? 'Not researched yet.'}</p>
        )}
      </section>

      {uni.entryRequirement && (
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">Published entry requirement</h3>
          <p className="text-sm text-stone-600 dark:text-stone-400">{uni.entryRequirement.text}</p>
          <SourceLink {...uni.entryRequirement.source} />
        </section>
      )}

      <section>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">What students say</h3>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          We don't copy reviews from other sites.{' '}
          <a className="underline" target="_blank" rel="noreferrer" href={`https://www.google.com/search?q=${encodeURIComponent(`${uni.name} graduate school international student experience`)}`}>
            Search for student experiences
          </a>
          , or ask current students through the university's international office.
        </p>
      </section>

      <footer className="flex flex-wrap gap-3 border-t border-stone-200 pt-4 text-sm dark:border-stone-800">
        <a href={uni.website} target="_blank" rel="noreferrer" className="rounded-md bg-stone-900 px-4 py-2 font-medium text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900">
          Official website
        </a>
        <a
          href={`https://github.com/AlgoWanderer/uni-picker/issues/new?title=${encodeURIComponent(`Data mistake: ${uni.name}`)}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-stone-300 px-4 py-2 hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800"
        >
          Report a mistake
        </a>
      </footer>
    </article>
  );
}
