import type { University } from './types';
import { NATIONAL } from './national';
import { OTHERS } from './others';
import { NATIONAL_2 } from './national2';
import { OTHERS_2 } from './others2';

export * from './types';

/** Every university, in the order they are listed when nothing else decides. */
export const UNIVERSITIES: University[] = [...NATIONAL, ...NATIONAL_2, ...OTHERS, ...OTHERS_2];

/** When the data as a whole was last checked. */
export const DATA_CHECKED = 'November 2026';
