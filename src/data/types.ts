// The shape of every university record. Every number shown on the site carries a source and the
// month it was checked, so readers can verify it and see how fresh it is.

export interface Source {
  label: string;
  url: string;
  /** When the figure was last checked, "YYYY-MM". */
  checked: string;
}

export type UniType = 'national' | 'public' | 'private';
export type Region = 'Hokkaido' | 'Tohoku' | 'Kanto' | 'Chubu' | 'Kansai' | 'Chugoku' | 'Shikoku' | 'Kyushu';
export type Course =
  | 'Computer Science'
  | 'Electrical & Electronic'
  | 'Mechanical'
  | 'Civil & Architecture'
  | 'Chemical'
  | 'Materials'
  | 'Aerospace'
  | 'Bio & Biomedical';

export const COURSES: Course[] = [
  'Computer Science',
  'Electrical & Electronic',
  'Mechanical',
  'Civil & Architecture',
  'Chemical',
  'Materials',
  'Aerospace',
  'Bio & Biomedical',
];
export const REGIONS: Region[] = ['Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'];

/**
 * How hard admission usually is, 1 (hardest) to 4. Our own estimate from rankings and
 * reputation; universities do not publish this. Drives the GPA bands in src/lib/match.ts.
 */
export type Tier = 1 | 2 | 3 | 4;

export interface Fees {
  /** One-time entrance fee in yen; null when the source does not show it. */
  admission: number | null;
  /** Fees for the first year in yen, excluding the entrance fee (tuition plus any mandatory yearly fees). */
  firstYear: number | null;
  /** Which programme/graduate school and intake year the figures are for. */
  basis: string;
  note?: string;
  source: Source;
}

/** A master's department; a plain name is mapped to courses by keywords (src/lib/courses.ts). */
export type Department = string | { name: string; courses: Course[] };

/** The real master's departments of a university's engineering-related graduate schools. */
export interface Departments {
  schools: { name: string; departments: Department[] }[];
  source: Source;
  note?: string;
}

export interface University {
  id: string;
  name: string;
  nameJa: string;
  /** Other names people search for: "Todai", "Tokyo Tech"... */
  aliases: string[];
  city: string;
  prefecture: string;
  region: Region;
  type: UniType;
  website: string;
  /** Domain used to fetch the site icon as a logo. */
  domain: string;
  qs: { rank: string; edition: string; source: Source } | null;
  tier: Tier;
  fees: Fees;
  /**
   * Engineering fields with master's programmes. Worked out from `departments` when we have them;
   * otherwise a hand-made approximation (and `coursesApproximate` is set).
   */
  courses: Course[];
  departments?: Departments | null;
  coursesApproximate?: boolean;
  /** Whether some engineering master's programmes can be completed in English; null = not confirmed. */
  englishPrograms: boolean | null;
  /** A short summary written by us, not a quote. */
  knownFor: string;
}
