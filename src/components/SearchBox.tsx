import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import type { Country, University } from '../data';
import { search } from '../lib/search';
import Logo from './Logo';

interface Props {
  universities: University[];
  country: Country;
  query: string;
  onQueryChange: (q: string) => void;
  onSelect: (uni: University) => void;
}

/**
 * Search by university name or nickname, by course ("aerospace", "computer science") or by a
 * word in a department name ("robotics"). The list below also follows what is typed here.
 */
export default function SearchBox({ universities, country, query, onQueryChange, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const hits = useMemo(() => (query.trim() ? search(universities, query) : []), [universities, query]);
  const shown = hits.slice(0, 8);

  const choose = (uni: University) => {
    onSelect(uni);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, shown.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && open && shown[active]) {
      e.preventDefault();
      choose(shown[active].uni);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <label htmlFor={`${listId}-input`} className="mb-1.5 block text-sm font-medium">
        Search by university or course
      </label>
      <div className="relative">
        <input
          id={`${listId}-input`}
          role="combobox"
          aria-expanded={open && shown.length > 0}
          aria-controls={listId}
          aria-activedescendant={open && shown[active] ? `${listId}-${shown[active].uni.id}` : undefined}
          autoComplete="off"
          value={query}
          placeholder={`${country.searchHint.replace(/^Try /, 'e.g. ')}…`}
          onChange={(e) => {
            onQueryChange(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKeyDown}
          className="w-full rounded-md border border-stone-300 bg-white px-4 py-3 pr-10 outline-none focus:border-stone-800 focus:ring-2 focus:ring-stone-800/10 dark:border-stone-700 dark:bg-stone-900 dark:focus:border-stone-300"
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => onQueryChange('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700">
            ✕
          </button>
        )}
      </div>
      {open && query.trim() && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-96 w-full overflow-auto rounded-md border border-stone-200 bg-white py-1 shadow-lg dark:border-stone-700 dark:bg-stone-900"
        >
          {shown.length === 0 && <li className="px-4 py-3 text-sm text-stone-500">No university or department matches “{query}”.</li>}
          {shown.map(({ uni, departments }, i) => (
            <li
              key={uni.id}
              id={`${listId}-${uni.id}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(uni);
              }}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-start gap-3 px-3 py-2 ${i === active ? 'bg-stone-100 dark:bg-stone-800' : ''}`}
            >
              <Logo uni={uni} size={28} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{uni.name}</span>
                <span className="block truncate text-xs text-stone-500">
                  {departments.length > 0 ? departments.slice(0, 3).join(' · ') + (departments.length > 3 ? ` +${departments.length - 3} more` : '') : [uni.localName, uni.city].filter(Boolean).join(' · ')}
                </span>
              </span>
            </li>
          ))}
          {hits.length > shown.length && <li className="px-4 py-2 text-xs text-stone-500">{hits.length - shown.length} more in the list below</li>}
        </ul>
      )}
    </div>
  );
}
