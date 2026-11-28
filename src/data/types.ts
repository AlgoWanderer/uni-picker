// The shape of every university record. Every number shown on the site carries a source and the
// month it was checked, so readers can verify it and see how fresh it is.

export interface Source {
  label: string;
  url: string;
  /** When the figure was last checked, "YYYY-MM". */
  checked: string;
}

export type CountryId = 'japan' | 'ireland' | 'sweden' | 'germany';

/**
 * Japan: national / public / private. Ireland: university / technological university.
 * Sweden and Germany: university / technical university.
 */
export type UniType = 'national' | 'public' | 'private' | 'university' | 'technological' | 'technical';
/** Japan's eight regions, Ireland's four provinces, Sweden's three lands, or a German state. */
export type Region =
  | 'Hokkaido' | 'Tohoku' | 'Kanto' | 'Chubu' | 'Kansai' | 'Chugoku' | 'Shikoku' | 'Kyushu'
  | 'Leinster' | 'Munster' | 'Connacht' | 'Ulster'
  | 'Götaland' | 'Svealand' | 'Norrland'
  | 'Baden-Württemberg' | 'Bavaria' | 'Berlin' | 'Hesse' | 'Lower Saxony' | 'North Rhine-Westphalia' | 'Saxony';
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

/** The finer split of computer science. Each university's items are mapped to these by us. */
export type CsSpec =
  | 'Software Engineering'
  | 'AI & Machine Learning'
  | 'Data Science & Analytics'
  | 'Networks & Distributed Systems'
  | 'Cybersecurity'
  | 'Systems & Architecture'
  | 'Graphics, Vision & HCI'
  | 'Theory & Algorithms'
  | 'Bioinformatics & Health Informatics';

export const CS_SPECS: CsSpec[] = [
  'Software Engineering',
  'AI & Machine Learning',
  'Data Science & Analytics',
  'Networks & Distributed Systems',
  'Cybersecurity',
  'Systems & Architecture',
  'Graphics, Vision & HCI',
  'Theory & Algorithms',
  'Bioinformatics & Health Informatics',
];

/** One named thing a university offers (research field, lab theme, course, major or programme). */
export interface SpecItem {
  name: string;
  specs: CsSpec[];
}

/** A university's computer-science specializations, as its official pages name them. */
export interface Specializations {
  items: SpecItem[];
  /** detailed = research fields or programmes were listed; partial = department-level names or a few items. */
  coverage: 'detailed' | 'partial';
  source: Source;
  note?: string;
}

/**
 * How hard admission usually is, 1 (hardest) to 4. Our own estimate from rankings and
 * reputation; universities do not publish this. Drives the GPA bands in src/lib/match.ts.
 */
export type Tier = 1 | 2 | 3 | 4;

export interface Fees {
  /** One-time entrance or application fee in the country's currency; null when the source does not show it. */
  admission: number | null;
  /** Fees for the first year in the country's currency, excluding the one-time fee (tuition plus any mandatory yearly fees). */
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

/** A university record as written in the data files; the country is added when the data is assembled. */
export interface UniversityData {
  id: string;
  name: string;
  /** The name in the local language (Japanese, Swedish, German), when we show one. */
  localName?: string;
  /** Other names people search for: "Todai", "Tokyo Tech"... */
  aliases: string[];
  city: string;
  /** Prefecture (Japan), county (Ireland, Sweden) or state (Germany). */
  area: string;
  region: Region;
  type: UniType;
  website: string;
  /** Domain used to fetch the site icon as a logo. */
  domain: string;
  /** The university's own icon, for sites the icon service cannot find. */
  logoUrl?: string;
  qs: { rank: string; edition: string; source: Source } | null;
  tier: Tier;
  fees: Fees;
  /**
   * Engineering fields with master's programmes. Worked out from `departments` when we have them;
   * otherwise a hand-made approximation (and `coursesApproximate` is set).
   */
  courses: Course[];
  departments?: Departments | null;
  /** Computer-science specializations read from the official pages; null when none could be read. */
  specializations?: Specializations | null;
  coursesApproximate?: boolean;
  /** Whether some engineering master's programmes can be completed in English; null = not confirmed. */
  englishPrograms: boolean | null;
  /** The published minimum academic requirement for international applicants, when we found one. */
  entryRequirement?: { text: string; source: Source } | null;
  /** A short summary written by us, not a quote. */
  knownFor: string;
}

export interface University extends UniversityData {
  country: CountryId;
}
