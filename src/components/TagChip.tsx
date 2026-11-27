import { TAG_LABEL, type Tag } from '../lib/match';

const STYLE: Record<Tag, string> = {
  Strong: 'bg-emerald-200 text-emerald-950 ring-emerald-400 dark:bg-emerald-900 dark:text-emerald-100 dark:ring-emerald-600',
  Good: 'bg-emerald-100 text-emerald-900 ring-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-800',
  Borderline: 'bg-amber-100 text-amber-900 ring-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-800',
  Reach: 'bg-stone-200 text-stone-700 ring-stone-300 dark:bg-stone-800 dark:text-stone-300 dark:ring-stone-700',
};

export default function TagChip({ tag }: { tag: Tag }) {
  return <span className={`inline-flex w-[5.25rem] shrink-0 justify-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${STYLE[tag]}`}>{TAG_LABEL[tag]}</span>;
}
