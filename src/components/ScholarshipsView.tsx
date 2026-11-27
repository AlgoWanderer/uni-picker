import { COUNTRIES, UNIVERSITIES, type CountryId } from '../data';
import { SCHOLARSHIPS, type Scholarship } from '../data/scholarships';

const nameOf = (id: string) => UNIVERSITIES.find((u) => u.id === id)?.name ?? id;

export function ScholarshipCard({ s }: { s: Scholarship }) {
  return (
    <article className="break-inside-avoid space-y-3 rounded-lg border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
      <header>
        <h3 className="font-semibold">{s.name}</h3>
        <p className="text-sm text-stone-500">
          {s.body}
          {s.appliesTo !== 'all' && <span> · Specific to {s.appliesTo.map(nameOf).join(', ')}</span>}
        </p>
      </header>
      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[7rem_1fr]">
        <dt className="text-stone-500">Amount</dt>
        <dd className="font-medium">{s.amount}</dd>
        <dt className="text-stone-500">Who</dt>
        <dd>{s.who}</dd>
        <dt className="text-stone-500">When</dt>
        <dd>{s.window}</dd>
      </dl>
      {s.caveat && <p className="rounded-md bg-stone-50 px-3 py-2 text-sm text-stone-600 dark:bg-stone-800/60 dark:text-stone-400">{s.caveat}</p>}
      <a href={s.source.url} target="_blank" rel="noreferrer" className="text-xs text-stone-500 underline decoration-stone-300 underline-offset-2 hover:text-stone-800 dark:hover:text-stone-200">
        Source: {s.source.label} (checked {s.source.checked})
      </a>
    </article>
  );
}

/** Scholarships and fee support for one country, each with what the official page showed. */
export default function ScholarshipsView({ country }: { country: CountryId }) {
  const list = SCHOLARSHIPS.filter((s) => s.country === country);
  return (
    <section className="space-y-5" aria-labelledby="sch-title">
      <div className="space-y-2">
        <h2 id="sch-title" className="text-2xl font-bold tracking-tight">
          Scholarships for {COUNTRIES[country].name}
        </h2>
        <p className="max-w-3xl text-stone-600 dark:text-stone-400">
          What the official pages showed in November 2026. Amounts and windows change every year and many 2027 rounds are not published yet, so use these to know what to look for, then confirm on the source.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((s) => (
          <ScholarshipCard key={s.id} s={s} />
        ))}
      </div>
      <p className="max-w-3xl text-sm text-stone-500">
        This is not a full list. Many universities have their own awards and foundations offer more, so also ask each university&apos;s international office.
      </p>
    </section>
  );
}
