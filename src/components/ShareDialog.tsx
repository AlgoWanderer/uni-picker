import { useEffect, useRef, useState } from 'react';

/** Share a shortlist: copy a link, or print / save it as a PDF report. */
export default function ShareDialog({ open, url, count, onClose, onPrint }: { open: boolean; url: string; count: number; onClose: () => void; onPrint: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard blocked: select the field so they can copy by hand.
      document.getElementById('share-url')?.focus();
      (document.getElementById('share-url') as HTMLInputElement | null)?.select();
    }
  };

  return (
    <dialog
      ref={ref}
      onClose={() => {
        setCopied(false);
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="share-title"
      className="m-auto w-[min(32rem,92vw)] rounded-xl border border-stone-200 bg-white p-0 text-stone-900 shadow-2xl backdrop:bg-stone-950/50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
    >
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="share-title" className="text-lg font-semibold">
              Share your shortlist
            </h2>
            <p className="mt-0.5 text-sm text-stone-500">
              {count} {count === 1 ? 'university' : 'universities'}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800">
            ✕
          </button>
        </div>

        <div className="space-y-2">
          <label htmlFor="share-url" className="text-sm font-medium">
            Link
          </label>
          <div className="flex gap-2">
            <input id="share-url" readOnly value={url} onFocus={(e) => e.currentTarget.select()} className="min-w-0 flex-1 rounded-md border border-stone-300 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-950" />
            <button type="button" onClick={copy} className="shrink-0 rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="text-xs text-stone-500">The link holds only the list of universities. Your grades and name are not in it.</p>
        </div>

        <div className="space-y-2 border-t border-stone-200 pt-5 dark:border-stone-800">
          <p className="text-sm font-medium">Printable report</p>
          <p className="text-xs text-stone-500">A clean A4 summary with fees, rankings, estimated costs, entry requirements and sources. In the print window choose “Save as PDF” to keep a copy.</p>
          <button type="button" onClick={onPrint} className="rounded-md border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800">
            Print or save as PDF
          </button>
        </div>
      </div>
    </dialog>
  );
}
