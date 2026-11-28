import { useMemo, useRef, useState } from 'react';
import { COUNTRIES, COUNTRY_LIST, DATA_CHECKED, UNIVERSITIES, universitiesIn, type CountryId, type University } from './data';
import { applyFilters, NO_FILTERS, type Filters } from './lib/filter';
import { matchUniversity, rankForGpa, toTenPoint, type Scale } from './lib/match';
import { search } from './lib/search';
import { departmentsForCourse } from './lib/courses';
import { hasSpecData, itemsForSpec } from './lib/specs';
import { parseList, shareUrl, useSaved } from './lib/store';
import SearchBox from './components/SearchBox';
import GpaInput from './components/GpaInput';
import FilterBar from './components/FilterBar';
import UniversityCard from './components/UniversityCard';
import ResultsList, { type Row } from './components/ResultsList';
import Faq from './components/Faq';
import ShortlistView from './components/ShortlistView';
import ScholarshipsView from './components/ScholarshipsView';
import ChecklistView from './components/ChecklistView';
import ShareDialog from './components/ShareDialog';
import PrintReport from './components/PrintReport';
import SiteFooter from './components/SiteFooter';

type Tab = 'explore' | 'shortlist' | 'scholarships' | 'checklist';

/** Without a GPA, list the most selective first, then by QS rank. */
function defaultOrder(unis: University[]): Row[] {
  const rank = (u: University) => (u.qs ? Number.parseInt(u.qs.rank.replace('=', ''), 10) : 10000);
  return [...unis].sort((a, b) => a.tier - b.tier || rank(a) - rank(b) || a.name.localeCompare(b.name)).map((uni) => ({ uni, match: null }));
}

/** The country in the address (?country=ireland), so a link opens on it; Japan when absent or unknown. */
const countryFromUrl = (): CountryId => {
  const id = new URLSearchParams(window.location.search).get('country');
  return COUNTRY_LIST.find((c) => c.id === id)?.id ?? 'japan';
};

const KNOWN = new Set(UNIVERSITIES.map((u) => u.id));
const BY_ID = new Map(UNIVERSITIES.map((u) => [u.id, u]));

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

  const { saved, update, toggleShortlist, toggleCompare, toggleChecked } = useSaved();
  // A link with ?list=a,b,c opens that list, which stays unsaved until the reader saves it.
  const [sharedIds, setSharedIds] = useState<string[] | null>(() => {
    const ids = parseList(window.location.search, KNOWN);
    return ids.length > 0 ? ids : null;
  });
  const [tab, setTab] = useState<Tab>(sharedIds ? 'shortlist' : 'explore');
  const [shareOpen, setShareOpen] = useState(false);
  const reportMode = new URLSearchParams(window.location.search).get('report') === '1';

  const tenPoint = gpa.trim() === '' ? null : toTenPoint(Number(gpa), scale);
  const { rows, hiddenNoSpec } = useMemo(() => {
    const visible = new Set(applyFilters(universities, filters));
    // With a specialization chosen, universities whose specializations we could not read are left out; say how many.
    const hiddenNoSpec = filters.spec === 'any' ? 0 : applyFilters(universities, { ...filters, spec: 'any' }).filter((u) => !hasSpecData(u)).length;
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
      if (fromSearch.length > 0) return fromSearch;
      if (filters.spec !== 'any') return itemsForSpec(u, filters.spec);
      return filters.course === 'any' ? [] : departmentsForCourse(u.departments, filters.course);
    };
    // A search keeps its own order (best match first) unless grades are entered.
    const ordered: Row[] =
      tenPoint !== null ? rankForGpa(list, tenPoint) : query.trim() ? list.map((uni) => ({ uni, match: null })) : defaultOrder(list);
    return { rows: ordered.map((r) => ({ ...r, departments: departmentsOf(r.uni) })), hiddenNoSpec };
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

  /** From the shortlist, jump to a university's card on the Explore tab. */
  const openUniversity = (uni: University) => {
    if (uni.country !== countryId) {
      setCountryId(uni.country);
      setFilters(NO_FILTERS);
      setQuery('');
    }
    setTab('explore');
    select(uni);
  };

  const shownIds = sharedIds ?? saved.shortlist;
  const shortlisted = shownIds.map((id) => BY_ID.get(id)).filter((u): u is University => u !== undefined);
  const starred = new Set(saved.shortlist);

  const saveShared = () => {
    update((s) => ({ shortlist: [...new Set([...s.shortlist, ...(sharedIds ?? [])])] }));
    setSharedIds(null);
    window.history.replaceState(null, '', window.location.pathname);
  };
  const dismissShared = () => {
    setSharedIds(null);
    window.history.replaceState(null, '', window.location.pathname);
  };
  const print = () => {
    setShareOpen(false);
    window.setTimeout(() => {
      // Mark the page so the print styles show the report instead of the app, then clear it.
      document.body.dataset.print = 'report';
      const done = () => {
        delete document.body.dataset.print;
        window.removeEventListener('afterprint', done);
      };
      window.addEventListener('afterprint', done);
      window.print();
    }, 150);
  };

  // The report on its own, as a sheet of paper: what "Print or save as PDF" produces.
  if (reportMode) {
    return (
      <div className="min-h-screen bg-stone-300 px-3 py-5 print:bg-white print:p-0">
        <div className="mx-auto flex max-w-[210mm] items-center justify-between pb-3 print:hidden">
          <a href={window.location.pathname} className="text-sm font-medium text-stone-900 underline">
            ← Back to Uni Picker
          </a>
          <button type="button" onClick={() => window.print()} className="rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white">
            Print or save as PDF
          </button>
        </div>
        <PrintReport unis={shortlisted} tenPoint={tenPoint} cost={saved.cost} name={saved.name} preview />
      </div>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'explore', label: 'Explore' },
    { id: 'shortlist', label: `Shortlist${saved.shortlist.length ? ` (${saved.shortlist.length})` : ''}` },
    { id: 'scholarships', label: 'Scholarships' },
    { id: 'checklist', label: 'Checklist' },
  ];

  return (
    <>
      <div className="app-shell mx-auto max-w-5xl px-5 pb-16">
        <header className="border-b border-stone-200 pt-5 dark:border-stone-800">
          <p className="text-sm font-semibold tracking-tight">
            <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-stone-900 align-middle dark:bg-stone-100" aria-hidden />
            Uni Picker
          </p>
          {tab !== 'shortlist' && (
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
          )}
          <nav aria-label="Sections" className="-mb-px mt-4 flex gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-current={t.id === tab ? 'page' : undefined}
                onClick={() => setTab(t.id)}
                className="whitespace-nowrap border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-stone-500 hover:text-stone-900 aria-[current=page]:border-stone-900 aria-[current=page]:text-stone-900 dark:hover:text-stone-100 dark:aria-[current=page]:border-stone-100 dark:aria-[current=page]:text-stone-100"
              >
                {t.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="space-y-10 pt-8">
          {tab === 'explore' && (
            <>
              <section className="space-y-3">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{country.heading}</h1>
                <p className="max-w-3xl text-stone-600 dark:text-stone-400">{country.intro.replace('{n}', String(universities.length))}</p>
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
                {selected && (
                  <UniversityCard
                    uni={selected}
                    match={tenPoint === null ? null : matchUniversity(selected, tenPoint)}
                    starred={starred.has(selected.id)}
                    onToggleStar={() => toggleShortlist(selected.id)}
                    onClose={() => setSelected(null)}
                  />
                )}
              </div>

              <ResultsList
                rows={rows}
                onSelect={select}
                selectedId={selected?.id}
                query={query}
                starred={starred}
                onToggleStar={toggleShortlist}
                note={hiddenNoSpec > 0 ? `${hiddenNoSpec} ${hiddenNoSpec === 1 ? 'university has' : 'universities have'} no specialization data we could read, so ${hiddenNoSpec === 1 ? 'it is' : 'they are'} not shown here.` : undefined}
              />

              <Faq country={country} />
            </>
          )}

          {tab === 'shortlist' && (
            <ShortlistView
              unis={shortlisted}
              compare={saved.compare}
              tenPoint={tenPoint}
              cost={saved.cost}
              name={saved.name}
              shared={sharedIds !== null}
              onSaveShared={saveShared}
              onDismissShared={dismissShared}
              onToggleShortlist={toggleShortlist}
              onToggleCompare={toggleCompare}
              onCost={(cost) => update(() => ({ cost }))}
              onName={(name) => update(() => ({ name }))}
              onShare={() => setShareOpen(true)}
              onClear={() => update(() => ({ shortlist: [], compare: [] }))}
              onOpen={openUniversity}
              onGoScholarships={() => setTab('scholarships')}
            />
          )}

          {tab === 'scholarships' && <ScholarshipsView country={countryId} />}
          {tab === 'checklist' && <ChecklistView country={countryId} checked={saved.checked} onToggle={toggleChecked} />}
        </main>

        <SiteFooter note={`Data last checked ${DATA_CHECKED}. ${country.footer}`} />
      </div>

      <ShareDialog open={shareOpen} url={shareUrl(shownIds)} count={shortlisted.length} onClose={() => setShareOpen(false)} onPrint={print} />
      {shortlisted.length > 0 && <PrintReport unis={shortlisted} tenPoint={tenPoint} cost={saved.cost} name={saved.name} />}
    </>
  );
}
