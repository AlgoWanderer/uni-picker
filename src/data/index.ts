import type { University } from './types';
import { NATIONAL } from './national';
import { OTHERS } from './others';
import { NATIONAL_2 } from './national2';
import { OTHERS_2 } from './others2';
import { DEPARTMENTS_A } from './departments-a';
import { DEPARTMENTS_B, DEPARTMENT_GAPS } from './departments-b';
import { coursesFromDepartments } from '../lib/courses';

export * from './types';

const DEPARTMENTS = { ...DEPARTMENTS_A, ...DEPARTMENTS_B };

/**
 * Attaches each university's real departments. Its course categories then come from those
 * departments; only universities without a department list keep the hand-made approximation.
 */
function withDepartments(u: University): University {
  const departments = DEPARTMENTS[u.id] ?? null;
  if (!departments) return { ...u, departments: null, coursesApproximate: true };
  return { ...u, departments, courses: coursesFromDepartments(departments), coursesApproximate: false };
}

/** Every university, in the order they are listed when nothing else decides. */
export const UNIVERSITIES: University[] = [...NATIONAL, ...NATIONAL_2, ...OTHERS, ...OTHERS_2].map(withDepartments);

export { DEPARTMENT_GAPS };

/** When the data as a whole was last checked. */
export const DATA_CHECKED = 'November 2026';
