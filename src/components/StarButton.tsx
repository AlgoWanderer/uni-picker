/** Adds a university to, or removes it from, the saved shortlist. */
export default function StarButton({ on, name, onToggle, className = '' }: { on: boolean; name: string; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from your shortlist` : `Add ${name} to your shortlist`}
      title={on ? 'In your shortlist' : 'Add to shortlist'}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`rounded-md p-1.5 text-lg leading-none transition-colors ${on ? 'text-amber-500' : 'text-stone-300 hover:text-amber-500 dark:text-stone-600'} ${className}`}
    >
      <span aria-hidden>{on ? '★' : '☆'}</span>
    </button>
  );
}
