import type { University } from './types';
import { NATIONAL } from './national';
import { OTHERS } from './others';

export * from './types';

/** Every university, in the order they are listed when nothing else decides. */
export const UNIVERSITIES: University[] = [...NATIONAL, ...OTHERS];

/** When the data as a whole was last checked. */
export const DATA_CHECKED = 'November 2026';
