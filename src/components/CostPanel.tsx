import { COUNTRIES, type CountryId } from '../data';
import { COST_BASIS, FX_DEFAULT } from '../data/costs';
import { CURRENCY_OF, DEFAULT_COST_SETTINGS, FX_INPUTS, type CostSettings, type Currency } from '../lib/cost';

const input = 'w-28 rounded-md border border-stone-300 bg-white px-2 py-1.5 text-sm tabular-nums dark:border-stone-700 dark:bg-stone-900';

function Num({ id, label, value, placeholder, step, onChange }: { id: string; label: string; value: number | null | undefined; placeholder?: string; step?: number; onChange: (n: number | null) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min={0}
        step={step ?? 'any'}
        value={value ?? ''}
        placeholder={placeholder}
        // Scrolling over a focused number box would otherwise nudge the value.
        onWheel={(e) => e.currentTarget.blur()}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        className={input}
      />
    </div>
  );
}

/** The assumptions behind every cost estimate, all editable. */
export default function CostPanel({ countries, settings, onChange }: { countries: CountryId[]; settings: CostSettings; onChange: (s: CostSettings) => void }) {
  const currencies = new Set(countries.map((c) => CURRENCY_OF[c]));
  const setFx = (k: Currency, n: number | null) => onChange({ ...settings, fx: { ...settings.fx, [k]: n ?? DEFAULT_COST_SETTINGS.fx[k] } });
  const setCountry = (c: CountryId, patch: { years?: number | null; living?: number | null }) =>
    onChange({
      ...settings,
      years: 'years' in patch ? { ...settings.years, [c]: patch.years ?? undefined } : settings.years,
      living: 'living' in patch ? { ...settings.living, [c]: patch.living } : settings.living,
    });

  return (
    <details className="rounded-lg border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
      <summary className="cursor-pointer font-medium">Cost assumptions (change any of them)</summary>
      <div className="mt-4 space-y-5">
        <div className="flex flex-wrap items-end gap-4">
          {FX_INPUTS.filter((f) => currencies.has(f.code)).map((f) => (
            <Num key={f.code} id={`fx-${f.code.toLowerCase()}`} label={`₹ per ${f.unit}`} value={settings.fx[f.code]} step={f.step} onChange={(n) => setFx(f.code, n)} />
          ))}
          <p className="max-w-md pb-1.5 text-xs text-stone-500">
            Defaults are from{' '}
            <a className="underline" href={FX_DEFAULT.source.url} target="_blank" rel="noreferrer">
              open exchange rates
            </a>{' '}
            on {FX_DEFAULT.asOf}. Rates move, so update them before you decide.
          </p>
        </div>
        {countries.map((c) => {
          const basis = COST_BASIS[c];
          const cur = COUNTRIES[c].currency;
          return (
            <div key={c} className="space-y-2 border-t border-stone-100 pt-4 dark:border-stone-800">
              <p className="text-sm font-semibold">{COUNTRIES[c].name}</p>
              <div className="flex flex-wrap items-end gap-4">
                <Num id={`years-${c}`} label="Years of study" value={settings.years[c] ?? basis.years} step={1} onChange={(n) => setCountry(c, { years: n })} />
                <Num id={`living-${c}`} label={`Living cost, ${cur} a month`} value={settings.living[c]} placeholder="by city" onChange={(n) => setCountry(c, { living: n })} />
              </div>
              <p className="max-w-3xl text-xs text-stone-500">
                {basis.yearsNote} {basis.livingNote}{' '}
                <a className="underline" href={basis.livingSource.url} target="_blank" rel="noreferrer">
                  Source: {basis.livingSource.label}
                </a>
                . {basis.oneOffNote}
              </p>
            </div>
          );
        })}
        <button type="button" onClick={() => onChange(DEFAULT_COST_SETTINGS)} className="text-sm text-stone-600 underline underline-offset-2 dark:text-stone-400">
          Reset to defaults
        </button>
      </div>
    </details>
  );
}
