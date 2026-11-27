import { AUTHOR, COPYRIGHT_YEAR } from '../lib/brand';

/** Author credit and copyright, shown on the site and at the bottom of every printed page. */
export default function SiteFooter({ note }: { note: string }) {
  return (
    <footer className="mt-12 space-y-3 border-t border-stone-200 pt-6 text-xs leading-relaxed text-stone-500 dark:border-stone-800">
      <p>{note}</p>
      <p>
        © {COPYRIGHT_YEAR} {AUTHOR}. All rights reserved. Built by{' '}
        <a href="https://github.com/AlgoWanderer" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-stone-800 dark:hover:text-stone-200">
          {AUTHOR}
        </a>
        .
      </p>
    </footer>
  );
}
