import type { SelectHTMLAttributes } from 'react';
import { COURSES, CS_SPECS, type Country, type Course, type CsSpec, type Region, type UniType } from '../data';
import type { Filters } from '../lib/filter';

const field = 'rounded-md border border-stone-300 bg-white px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900';
const label = 'mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500';

function Select({ id, title, children, ...rest }: { id: string; title: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {title}
      </label>
      <select id={id} className={`${field} w-full`} {...rest}>
        {children}
      </select>
    </div>
  );
}

export default function FilterBar({ filters, onChange, country }: { filters: Filters; onChange: (f: Filters) => void; country: Country }) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const toggleType = (t: UniType) => set({ types: filters.types.includes(t) ? filters.types.filter((x) => x !== t) : [...filters.types, t] });

  return (
    <section aria-label="Filters" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Select id="field" title="Field" value="engineering" onChange={() => {}}>
        <option value="engineering">Engineering</option>
        <option disabled>Other fields (coming soon)</option>
      </Select>
      <Select id="level" title="Level" value="masters" onChange={() => {}}>
        <option value="masters">Master's</option>
        <option disabled>Bachelor's (coming soon)</option>
      </Select>
      <Select id="course" title="Course" value={filters.course} onChange={(e) => set({ course: e.target.value as Course | 'any' })}>
        <option value="any">Any engineering course</option>
        {COURSES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </Select>
      <Select id="spec" title="Computer science specialization" value={filters.spec} onChange={(e) => set({ spec: e.target.value as CsSpec | 'any' })}>
        <option value="any">Any specialization</option>
        {CS_SPECS.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </Select>
      <Select id="region" title={country.regionLabel} value={filters.regions[0] ?? ''} onChange={(e) => set({ regions: e.target.value ? [e.target.value as Region] : [] })}>
        <option value="">{country.anywhere}</option>
        {country.regions.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </Select>
      <Select id="budget" title="First-year fees" value={filters.maxFirstYear?.toString() ?? ''} onChange={(e) => set({ maxFirstYear: e.target.value ? Number(e.target.value) : null })}>
        <option value="">Any budget</option>
        {country.budgets.map((b) => (
          <option key={b.value} value={b.value}>
            {b.label}
          </option>
        ))}
      </Select>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Type</legend>
        <div className="flex flex-wrap gap-2">
          {country.types.map((t) => {
            const on = filters.types.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleType(t.id)}
                className={`rounded-full border px-3 py-1.5 text-sm ${on ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900' : 'border-stone-300 hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800'}`}
              >
                {t.label}
              </button>
            );
          })}
          {country.showEnglishFilter && (
            <label className="ml-1 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={filters.englishOnly} onChange={(e) => set({ englishOnly: e.target.checked })} className="h-4 w-4" />
              English-taught options only
            </label>
          )}
        </div>
      </fieldset>
    </section>
  );
}
