import type { Source } from './types';

const NOV_2026 = '2026-11';

/** National universities: standard fees set by the education ministry, unchanged since 2005. */
export const NATIONAL_STANDARD: Source = {
  label: 'National university standard fees (¥282,000 entrance, ¥535,800 a year)',
  url: 'https://bestjuku.com/shingaku/s-article/30654/',
  checked: NOV_2026,
};

/** The 10 national universities charging more than the standard in 2026. */
export const NATIONAL_RAISES: Source = {
  label: 'National universities that raised tuition (2026 list)',
  url: 'https://www.pricey.jp/web/articles/4543',
  checked: NOV_2026,
};

export const STANDARD_NOTE = 'Not one of the national universities that raised fees above the standard (see the 2026 list).';

/** QS World University Rankings 2027 (published 18 June 2026). */
export const QS_ROUNDUP: Source = {
  label: 'QS World University Rankings 2027: Japanese results',
  url: 'https://s.resemom.jp/article/2026/06/18/86458.html',
  checked: NOV_2026,
};
export const QS_NAGOYA: Source = {
  label: 'Nagoya University: 6th in Japan in QS 2027',
  url: 'https://en.nagoya-u.ac.jp/news/articles/nagoya-university-ranks-6th-in-japan-in-qs-world-university-rankings-2027/',
  checked: NOV_2026,
};
export const QS_HIROSHIMA: Source = {
  label: 'Hiroshima University: QS 2027 results for Japanese national universities',
  url: 'https://www.hiroshima-u.ac.jp/ustrategy/news/98521',
  checked: NOV_2026,
};

export const QS_2027 = 'QS World University Rankings 2027';

export const official = (label: string, url: string): Source => ({ label, url, checked: NOV_2026 });
