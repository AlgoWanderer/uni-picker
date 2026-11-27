import { SCALES, toTenPoint, type Scale } from '../lib/match';

interface Props {
  value: string;
  scale: Scale;
  onChange: (value: string, scale: Scale) => void;
}

/** Grade entry on any common scale. Shows the 10-point equivalent used for the tags. */
export default function GpaInput({ value, scale, onChange }: Props) {
  const meta = SCALES.find((s) => s.id === scale)!;
  const num = value.trim() === '' ? null : Number(value);
  const ten = num === null ? null : toTenPoint(num, scale);
  const invalid = num !== null && ten === null;

  return (
    <div>
      <label htmlFor="gpa" className="mb-1.5 block text-sm font-medium">
        Your grades
      </label>
      <div className="flex gap-2">
        <input
          id="gpa"
          type="number"
          inputMode="decimal"
          min={0}
          max={meta.max}
          step={meta.step}
          value={value}
          placeholder={scale === 'percent' ? 'e.g. 78' : scale === '4' ? 'e.g. 3.3' : 'e.g. 8.2'}
          // Scrolling over a focused number box would otherwise nudge the value (7.0 became 6.87).
          onWheel={(e) => e.currentTarget.blur()}
          onChange={(e) => onChange(e.target.value, scale)}
          aria-invalid={invalid}
          aria-describedby="gpa-help"
          className="w-28 rounded-md border border-stone-300 bg-white px-3 py-2.5 tabular-nums outline-none focus:border-stone-800 aria-invalid:border-red-500 dark:border-stone-700 dark:bg-stone-900"
        />
        <select
          aria-label="Grading scale"
          value={scale}
          onChange={(e) => onChange(value, e.target.value as Scale)}
          className="min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-3 py-2.5 dark:border-stone-700 dark:bg-stone-900"
        >
          {SCALES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <p id="gpa-help" className={`mt-1.5 text-xs ${invalid ? 'text-red-600 dark:text-red-400' : 'text-stone-500'}`}>
        {invalid
          ? `Enter a number from 0 to ${meta.max}.`
          : ten !== null && scale !== '10'
            ? `About ${ten.toFixed(1)} on a 10-point scale (a rough conversion).`
            : 'Tags are a rough estimate of grade fit only. See the FAQ.'}
      </p>
    </div>
  );
}
