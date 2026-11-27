import { COUNTRIES, type CountryId } from '../data';
import { CHECKLIST, PHASES } from '../data/checklist';

/** A step-by-step application checklist for one country. Ticks are saved in this browser. */
export default function ChecklistView({ country, checked, onToggle }: { country: CountryId; checked: string[]; onToggle: (id: string) => void }) {
  const steps = CHECKLIST.filter((s) => s.country === country);
  const done = steps.filter((s) => checked.includes(s.id)).length;
  const pct = steps.length === 0 ? 0 : Math.round((done / steps.length) * 100);

  return (
    <section className="space-y-6" aria-labelledby="chk-title">
      <div className="space-y-2">
        <h2 id="chk-title" className="text-2xl font-bold tracking-tight">
          Application checklist: {COUNTRIES[country].name}
        </h2>
        <p className="max-w-3xl text-stone-600 dark:text-stone-400">
          A general guide to how applying usually works, counted back from the start of your programme. Dates differ by university, so confirm each one in the programme&apos;s own guidelines.
        </p>
        <div className="flex items-center gap-3 pt-1" role="group" aria-label="Progress">
          <div className="h-2 w-48 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div className="h-full bg-emerald-600 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-sm text-stone-600 tabular-nums dark:text-stone-400">
            {done} of {steps.length} done
          </p>
        </div>
      </div>

      {PHASES[country].map((phase) => (
        <div key={phase} className="break-inside-avoid space-y-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">{phase}</h3>
          <ul className="divide-y divide-stone-200 overflow-hidden rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
            {steps
              .filter((s) => s.phase === phase)
              .map((s) => {
                const on = checked.includes(s.id);
                return (
                  <li key={s.id} className="flex gap-3 px-4 py-3">
                    <input id={s.id} type="checkbox" checked={on} onChange={() => onToggle(s.id)} className="mt-1 h-4 w-4 shrink-0" />
                    <label htmlFor={s.id} className="min-w-0 flex-1 cursor-pointer">
                      <span className={`block font-medium ${on ? 'text-stone-400 line-through' : ''}`}>{s.title}</span>
                      <span className="mt-0.5 block text-sm text-stone-600 dark:text-stone-400">{s.detail}</span>
                    </label>
                    {s.link && (
                      <a href={s.link.url} target="_blank" rel="noreferrer" className="shrink-0 self-start text-xs text-stone-500 underline underline-offset-2 hover:text-stone-800 dark:hover:text-stone-200">
                        {s.link.label}
                      </a>
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </section>
  );
}
