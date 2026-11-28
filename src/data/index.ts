import { COURSES, type Course, type CountryId, type University, type UniversityData } from './types';
import { NATIONAL } from './national';
import { OTHERS } from './others';
import { NATIONAL_2 } from './national2';
import { OTHERS_2 } from './others2';
import { DEPARTMENTS_A } from './departments-a';
import { DEPARTMENTS_B, DEPARTMENT_GAPS } from './departments-b';
import { IRELAND } from './ireland';
import { IRELAND_DEPARTMENTS, IRELAND_GAPS } from './ireland-departments';
import { SWEDEN } from './sweden';
import { GERMANY } from './germany';
import { SWEDEN_DEPARTMENTS, GERMANY_DEPARTMENTS, SWEDEN_GERMANY_GAPS } from './sweden-germany-departments';
import { SPECIALIZATIONS as SPECS_JP_IE, CS_GAPS as CS_GAPS_JP_IE } from './specializations';
import { SWEDEN_GERMANY_SPECIALIZATIONS, SWEDEN_GERMANY_CS_GAPS } from './sweden-germany-specializations';
import { coursesFromDepartments } from '../lib/courses';

export * from './types';
export * from './countries';

const DEPARTMENTS = { ...DEPARTMENTS_A, ...DEPARTMENTS_B, ...IRELAND_DEPARTMENTS, ...SWEDEN_DEPARTMENTS, ...GERMANY_DEPARTMENTS };
const SPECIALIZATIONS = { ...SPECS_JP_IE, ...SWEDEN_GERMANY_SPECIALIZATIONS };
const CS_GAPS: Record<string, string> = { ...CS_GAPS_JP_IE, ...SWEDEN_GERMANY_CS_GAPS };

/**
 * Attaches each university's real departments. Its course categories then come from those
 * departments; only universities without a department list keep the hand-made approximation.
 */
const attach = (country: CountryId) => (data: UniversityData): University => {
  const u = { ...data, country, specializations: SPECIALIZATIONS[data.id] ?? null };
  // A university with computing specializations offers Computer Science, even when its department
  // list is short (the Irish technological universities name programmes, not departments).
  const withCs = (courses: Course[]) => (u.specializations && !courses.includes('Computer Science') ? COURSES.filter((c) => c === 'Computer Science' || courses.includes(c)) : courses);
  const departments = DEPARTMENTS[u.id] ?? null;
  if (!departments) return { ...u, departments: null, courses: withCs(u.courses), coursesApproximate: true };
  return { ...u, departments, courses: withCs(coursesFromDepartments(departments)), coursesApproximate: false };
};

/** Every university, grouped by country; within a country, in the order used when nothing else decides. */
export const UNIVERSITIES: University[] = [
  ...[...NATIONAL, ...NATIONAL_2, ...OTHERS, ...OTHERS_2].map(attach('japan')),
  ...IRELAND.map(attach('ireland')),
  ...SWEDEN.map(attach('sweden')),
  ...GERMANY.map(attach('germany')),
];

export const universitiesIn = (country: CountryId) => UNIVERSITIES.filter((u) => u.country === country);

export const GAPS: Record<string, string> = { ...DEPARTMENT_GAPS, ...IRELAND_GAPS, ...SWEDEN_GERMANY_GAPS };
export { CS_GAPS };
export { DEPARTMENT_GAPS };

/** When the data as a whole was last checked. */
export const DATA_CHECKED = 'November 2026';
