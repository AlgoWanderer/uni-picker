// Search by university name, by course ("aerospace", "computer science", "cs") or by a word in a
// department name ("robotics", "nuclear"), or a mix ("tokyo aerospace"). Every word must match.
import type { Course, CsSpec, University } from '../data/types';
import { departmentCourses, departmentName } from './courses';

export interface SearchHit {
  uni: University;
  /** Lower is better: 0–3 name matches, 4 name + course/department, 5 course/department only. */
  score: number;
  /** Departments that matched the course or department words, for showing why it matched. */
  departments: string[];
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\s.'’-]+/g, '');

/** How well the whole query matches a university's own names; null = no match. */
function nameScore(u: University, q: string): number | null {
  const own = [u.name, u.localName ?? ''].map(normalize).filter(Boolean);
  const nicknames = u.aliases.map(normalize);
  // "The University of Tokyo" should match "tokyo" as if the name started with it.
  if (own.some((n) => n.startsWith(q) || n.replace(/^(the)?universityof/, '').startsWith(q))) return 0;
  if (nicknames.some((n) => n.startsWith(q))) return 1;
  if ([...own, ...nicknames].some((n) => n.includes(q))) return 2;
  if (normalize(u.city).includes(q)) return 3;
  return null;
}

// Words that mean a course category. Multi-word phrases are matched before single words.
const COURSE_PHRASES: [RegExp, Course][] = [
  [/\b(?:computer science|computer engineering|data science|artificial intelligence|machine learning|information technology|software engineering)\b/g, 'Computer Science'],
  [/\b(?:electrical(?: and electronic)? engineering|electronic engineering)\b/g, 'Electrical & Electronic'],
  [/\b(?:mechanical engineering)\b/g, 'Mechanical'],
  [/\b(?:civil engineering)\b/g, 'Civil & Architecture'],
  [/\b(?:chemical engineering)\b/g, 'Chemical'],
  [/\b(?:materials science|materials engineering)\b/g, 'Materials'],
  [/\b(?:aerospace engineering|aeronautical engineering)\b/g, 'Aerospace'],
  [/\b(?:biomedical engineering)\b/g, 'Bio & Biomedical'],
];
// Words that mean a computer-science specialization. A match also means the Computer Science course.
const SPEC_PHRASES: [RegExp, CsSpec][] = [
  [/\b(?:software engineering|software development|devops)\b/g, 'Software Engineering'],
  [/\b(?:artificial intelligence|machine learning|deep learning|natural language processing|nlp|ai)\b/g, 'AI & Machine Learning'],
  [/\b(?:data science|data analytics|big data|data mining|analytics)\b/g, 'Data Science & Analytics'],
  [/\b(?:cyber ?security|information security|cryptography|security)\b/g, 'Cybersecurity'],
  [/\b(?:computer networks?|networking|networks?|distributed systems?|cloud computing|cloud|iot|internet of things)\b/g, 'Networks & Distributed Systems'],
  [/\b(?:computer architecture|operating systems?|embedded systems?|embedded|hpc|high performance computing|parallel computing)\b/g, 'Systems & Architecture'],
  [/\b(?:computer vision|computer graphics|graphics|hci|human computer interaction|virtual reality|vr|image processing|multimedia)\b/g, 'Graphics, Vision & HCI'],
  [/\b(?:algorithms?|theory of computation|theoretical computer science|discrete mathematics)\b/g, 'Theory & Algorithms'],
  [/\b(?:bioinformatics|health informatics|medical informatics|computational biology)\b/g, 'Bioinformatics & Health Informatics'],
];
const COURSE_WORDS: Record<string, Course> = {};
const words = (course: Course, list: string) => list.split(' ').forEach((w) => (COURSE_WORDS[w] = course));
words('Computer Science', 'cs cse computer computing software ai ml it informatics information data');
words('Electrical & Electronic', 'ee ece eee electrical electronic electronics electric semiconductor semiconductors vlsi');
words('Mechanical', 'me mech mechanical mechatronics manufacturing automotive');
words('Civil & Architecture', 'civil architecture architectural construction structural urban');
words('Chemical', 'chemical chemistry chem');
words('Materials', 'materials material metallurgy polymer polymers nanotechnology');
words('Aerospace', 'aerospace aero aeronautics aeronautical astronautics space aviation');
words('Bio & Biomedical', 'bio biomedical biotech biotechnology bioengineering biology medical');

// Words that add nothing ("engineering" alone would match every university).
const STOP = new Set(['engineering', 'eng', 'science', 'sciences', 'of', 'and', 'in', 'the', 'for', 'master', 'masters', 'msc', 'mtech', 'university', 'univ', 'uni', 'department', 'dept', 'program', 'programme', 'course', 'courses', 'japan', 'japanese', 'sweden', 'swedish', 'germany', 'german']);

/** Splits a query into course categories, computer-science specializations and the remaining words. */
export function parseQuery(query: string): { courses: Course[]; specs: CsSpec[]; words: string[] } {
  let text = query.toLowerCase();
  const courses: Course[] = [];
  const specs: CsSpec[] = [];
  for (const [re, spec] of SPEC_PHRASES) {
    if (re.test(text)) {
      specs.push(spec);
      courses.push('Computer Science');
    }
    text = text.replace(re, ' ');
  }
  for (const [re, course] of COURSE_PHRASES) {
    if (re.test(text)) courses.push(course);
    text = text.replace(re, ' ');
  }
  const rest: string[] = [];
  for (const w of text.split(/[\s,/+&]+/).filter(Boolean)) {
    if (STOP.has(w)) continue;
    if (COURSE_WORDS[w]) courses.push(COURSE_WORDS[w]);
    else rest.push(w);
  }
  return { courses: [...new Set(courses)], specs: [...new Set(specs)], words: rest };
}

const allDepartments = (u: University) => (u.departments?.schools ?? []).flatMap((s) => s.departments);
// Each name is checked on its own: joined together, "Kyoto"+"Kyoto" would contain "tokyo".
const identity = (u: University) => [u.name, u.localName ?? '', ...u.aliases, ...u.city.split(','), u.area].map(normalize).filter(Boolean);

/** Matches a university against a parsed query; null when any part fails. */
function matchParts(u: University, courses: Course[], wordList: string[], specs: CsSpec[]): Omit<SearchHit, 'uni'> | null {
  const matched = new Set<string>();
  let byName = false;
  for (const course of courses) {
    if (!u.courses.includes(course)) return null;
    for (const d of allDepartments(u)) if (departmentCourses(d).includes(course)) matched.add(departmentName(d));
  }
  for (const spec of specs) {
    // A university with no specialization data keeps its course match: it is not ruled out.
    if (!u.specializations) continue;
    const hits = u.specializations.items.filter((it) => it.specs.includes(spec));
    if (hits.length === 0) return null;
    hits.forEach((h) => matched.add(h.name));
  }
  for (const w of wordList) {
    if (identity(u).some((part) => part.includes(normalize(w)))) {
      byName = true;
      continue;
    }
    // A department word must start a word in the department name: "nuclear", "robot", "naval".
    const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    const hits = allDepartments(u).map(departmentName).filter((n) => re.test(n));
    if (hits.length === 0) return null;
    hits.forEach((h) => matched.add(h));
  }
  return { score: byName ? 4 : 5, departments: [...matched] };
}

// Words tried as department names first; only if no university has such a department do they
// widen to the course they belong to.
const FALLBACK: Record<string, Course> = {
  robotics: 'Mechanical', robot: 'Mechanical', robots: 'Mechanical', mechanics: 'Mechanical',
  networks: 'Computer Science', networking: 'Computer Science', security: 'Computer Science', cybersecurity: 'Computer Science',
  photonics: 'Electrical & Electronic', optics: 'Electrical & Electronic', communications: 'Electrical & Electronic',
  satellite: 'Aerospace', rocket: 'Aerospace', aircraft: 'Aerospace',
};

/**
 * Universities matching a query, best first. Whole-name matches ("todai", "tokyo") come first;
 * then course and department matches, most matching departments first.
 */
export function search(unis: University[], query: string): SearchHit[] {
  const q = normalize(query);
  if (!q) return unis.map((uni) => ({ uni, score: 0, departments: [] }));
  const parsed = parseQuery(query);
  const hits = runSearch(unis, q, parsed.courses, parsed.words, parsed.specs);
  if (hits.length > 0 || !parsed.words.some((w) => FALLBACK[w])) return hits;
  const courses = [...new Set([...parsed.courses, ...parsed.words.filter((w) => FALLBACK[w]).map((w) => FALLBACK[w])])];
  return runSearch(unis, q, courses, parsed.words.filter((w) => !FALLBACK[w]), parsed.specs);
}

function runSearch(unis: University[], q: string, courses: Course[], wordList: string[], specs: CsSpec[]): SearchHit[] {
  const hits: SearchHit[] = [];
  for (const uni of unis) {
    const byName = nameScore(uni, q);
    if (byName !== null) {
      hits.push({ uni, score: byName, departments: [] });
      continue;
    }
    if (courses.length === 0 && wordList.length === 0) continue;
    const parts = matchParts(uni, courses, wordList, specs);
    if (parts) hits.push({ uni, ...parts });
  }
  return hits.sort((a, b) => a.score - b.score || b.departments.length - a.departments.length || a.uni.tier - b.uni.tier || a.uni.name.localeCompare(b.uni.name));
}
