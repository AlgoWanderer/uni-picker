import { useState } from 'react';
import type { University } from '../data';

/**
 * The university's site icon (usually its logo), fetched by domain. Logos belong to the
 * universities. If the icon cannot load, the university's initials are shown instead.
 */
export default function Logo({ uni, size = 40 }: { uni: University; size?: number }) {
  const [failed, setFailed] = useState(false);
  const initials = uni.name
    .replace(/^The /, '')
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w) && !['of', 'and'].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  const box = 'flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-stone-200 bg-white dark:border-stone-700';
  if (failed) {
    return (
      <span className={`${box} font-semibold text-stone-500`} style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>
        {initials}
      </span>
    );
  }
  return (
    <span className={box} style={{ width: size, height: size }}>
      <img
        // The icon service only finds most university sites under www; a few need their own icon.
        src={uni.logoUrl ?? `https://www.google.com/s2/favicons?domain=www.${uni.domain}&sz=64`}
        alt=""
        width={size * 0.7}
        height={size * 0.7}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
