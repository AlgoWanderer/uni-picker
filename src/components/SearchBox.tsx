import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { UNIVERSITIES, type University } from '../data';
import { searchUniversities } from '../lib/filter';
import Logo from './Logo';

/** Type a university name (English, Japanese or a nickname) or pick it from the list. */
export default function SearchBox({ onSelect }: { onSelect: (uni: University) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const results = useMemo(() => searchUniversities(UNIVERSITIES, query), [query]);

  const choose = (uni: University) => {
    onSelect(uni);
    setQuery('');
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && open && results[active]) {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <label htmlFor={`${listId}-input`} className="mb-1.5 block text-sm font-medium">
        Find a university
      </label>
      <input
        id={`${listId}-input`}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && results[active] ? `${listId}-${results[active].id}` : undefined}
        autoComplete="off"
        value={query}
        placeholder="e.g. Tokyo, Todai, 東北, Tokyo Tech…"
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
        className="w-full rounded-md border border-stone-300 bg-white px-4 py-3 outline-none focus:border-stone-800 focus:ring-2 focus:ring-stone-800/10 dark:border-stone-700 dark:bg-stone-900 dark:focus:border-stone-300"
      />
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-80 w-full overflow-auto rounded-md border border-stone-200 bg-white py-1 shadow-lg dark:border-stone-700 dark:bg-stone-900"
        >
          {results.length === 0 && <li className="px-4 py-3 text-sm text-stone-500">No university matches “{query}”.</li>}
          {results.map((u, i) => (
            <li
              key={u.id}
              id={`${listId}-${u.id}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(u);
              }}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${i === active ? 'bg-stone-100 dark:bg-stone-800' : ''}`}
            >
              <Logo uni={u} size={28} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{u.name}</span>
                <span className="block truncate text-xs text-stone-500">
                  {u.nameJa} · {u.city}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
