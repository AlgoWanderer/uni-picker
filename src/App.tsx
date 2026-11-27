import { useMemo, useRef, useState } from 'react';
import { COUNTRIES, COUNTRY_LIST, DATA_CHECKED, universitiesIn, type CountryId, type University } from './data';
import { applyFilters, NO_FILTERS, type Filters } from './lib/filter';
import { matchUniversity, rankForGpa, toTenPoint, type Scale } from './lib/match';
import { search } from './lib/search';
import { departmentsForCourse } from './lib/courses';
import SearchBox from './components/SearchBox';
import GpaInput from './components/GpaInput';
import FilterBar from './components/FilterBar';
import UniversityCard from './components/UniversityCard';
import ResultsList, { type Row } from './components/ResultsList';
import Faq from './components/Faq';

/** Without a GPA, list the most selective first, then by QS rank. */
function defaultOrder(unis: University[]): Row[] {
  const rank = (u: University) => (u.qs ? Number.parseInt(u.qs.rank.replace('=', ''), 10) : 10000);
  return [...unis].sort((a, b) => a.tier - b.tier || rank(a) - rank(b) || a.name.localeCompare(b.name)).map((uni) => ({ uni, match: null }));
}

/** The country in the address (?country=ireland), so a link opens on it. */
const countryFromUrl = (): CountryId => (new URLSearchParams(window.location.search).get('country') === 'ireland' ? 'ireland' : 'japan');

export default function App() {
  const [countryId, setCountryId] = useState<CountryId>(countryFromUrl);
  const country = COUNTRIES[countryId];
  const universities = useMemo(() => universitiesIn(countryId), [countryId]);
  const [gpa, setGpa] = useState('');
  const [scale, setScale] = useState<Scale>('10');
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [selected, setSelected] = useState<University | null>(null);
  const [query, setQuery] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);

  const tenPoint = gpa.trim() === '' ? null : toTenPoint(Number(gpa), scale);
  const rows = useMemo(() => {
    const visible = new Set(applyFilters(universities, filters));
    // Departments to show on each row: what the search matched, else those in the chosen course.
    const matched = new Map<string, string[]>();
    let list: University[];
    if (query.trim()) {
      const hits = search(universities, query).filter((h) => visible.has(h.uni));
      hits.forEach((h) => matched.set(h.uni.id, h.departments));
      list = hits.map((h) => h.uni);
    } else {
      list = [...visible];
    }
    const departmentsOf = (u: University) => {
      const fromSearch = matched.get(u.id) ?? [];
      return fromSearch.length > 0 || filters.course === 'any' ? fromSearch : departmentsForCourse(u.departments, filters.course);
    };
    // A search keeps its own order (best match first) unless grades are entered.
    const ordered: Row[] =
      tenPoint !== null ? rankForGpa(list, tenPoint) : query.trim() ? list.map((uni) => ({ uni, match: null })) : defaultOrder(list);
    return ordered.map((r) => ({ ...r, departments: departmentsOf(r.uni) }));
  }, [universities, filters, tenPoint, query]);

  const switchCountry = (id: CountryId) => {
    if (id === countryId) return;
    setCountryId(id);
    setFilters(NO_FILTERS);
    setSelected(null);
    setQuery('');
    window.history.replaceState(null, '', id === 'japan' ? window.location.pathname : `?country=${id}`);
  };

  const select = (uni: University) => {
    setSelected(uni);
    requestAnimationFrame(() => cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div className="mx-auto max-w-5xl px-5 pb-16">
      <header className="border-b border-stone-200 py-5 dark:border-stone-800">
        <p className="text-sm font-semibold tracking-tight">
          <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-stone-900 align-middle dark:bg-stone-100" aria-hidden />
          Uni Picker
        </p>
        <nav aria-label="Country" className="mt-4 flex flex-wrap gap-2">
          {COUNTRY_LIST.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === countryId}
              onClick={() => switchCountry(c.id)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${c.id === countryId ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900' : 'border-stone-300 hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800'}`}
            >
              {c.name}
            </button>
          ))}
        </nav>
      </header>

      <main className="space-y-10 pt-8">
        <section className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{country.heading}</h1>
          <p className="max-w-3xl text-stone-600 dark:text-stone-400">
            {country.intro.replace('{n}', String(universities.length))}
          </p>
          <p className="max-w-3xl rounded-md border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-100">
            {country.caution}{' '}
            <a href="#faq-title" className="font-medium underline">
              Why?
            </a>
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-[1fr_minmax(0,22rem)]">
          <SearchBox universities={universities} country={country} query={query} onQueryChange={setQuery} onSelect={select} />
          <GpaInput
            value={gpa}
            scale={scale}
            onChange={(v, s) => {
              setGpa(v);
              setScale(s);
            }}
          />
        </section>

        <FilterBar filters={filters} onChange={setFilters} country={country} />

        <div ref={cardRef} className="scroll-mt-4">
          {selected && <UniversityCard uni={selected} match={tenPoint === null ? null : matchUniversity(selected, tenPoint)} onClose={() => setSelected(null)} />}
        </div>

        <ResultsList rows={rows} onSelect={select} selectedId={selected?.id} query={query} />

        <Faq country={country} />
      </main>

      <footer className="mt-12 border-t border-stone-200 pt-6 text-xs leading-relaxed text-stone-500 dark:border-stone-800">
        Data last checked {DATA_CHECKED}. {country.footer}
      </footer>
    </div>
  );
}
