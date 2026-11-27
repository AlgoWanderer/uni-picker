// Maps real department names ("Aeronautics and Astronautics", "Mechano-Informatics") to the
// site's eight course categories. A department can belong to several; one that matches none
// (e.g. "Systems Innovation") is still listed, it just doesn't count toward a category.
import type { Course, Department, Departments } from '../data/types';
import { COURSES } from '../data/types';

const RULES: [Course, RegExp][] = [
  ['Computer Science', /comput|informat|software|\bdata\b|artificial intelligence|\bai\b|intelligent (?:systems|information)|network|media|cyber|digital|\bit\b/i],
  ['Electrical & Electronic', /electr|semiconductor|devices?\b|photon|optic|communication|infocomm|imaging/i],
  ['Mechanical', /mechan|robot|precision|machine|manufactur|production|automotive|micro.?nano|micro engineering|control/i],
  ['Civil & Architecture', /civil|architect|urban|building|construction|(?<!digital )infrastructure|structural|built environment|naval|environmental engineering/i],
  ['Chemical', /chemi/i],
  ['Materials', /material|metallurg|ceramic|polymer|\bnano|fib(?:er|re|ro)|textile/i],
  ['Aerospace', /aero|astronaut|space|flight/i],
  ['Bio & Biomedical', /\bbio|life|medic|health/i],
];

export const departmentName = (d: Department) => (typeof d === 'string' ? d : d.name);

/** The course categories one department belongs to. */
export function departmentCourses(d: Department): Course[] {
  if (typeof d !== 'string') return d.courses;
  return RULES.filter(([, re]) => re.test(d)).map(([course]) => course);
}

/** Every course category covered by a university's departments, in the site's usual order. */
export function coursesFromDepartments(deps: Departments): Course[] {
  const found = new Set(deps.schools.flatMap((s) => s.departments.flatMap(departmentCourses)));
  return COURSES.filter((c) => found.has(c));
}

/** Department names that belong to a course category. */
export function departmentsForCourse(deps: Departments | null | undefined, course: Course): string[] {
  if (!deps) return [];
  return deps.schools.flatMap((s) => s.departments.filter((d) => departmentCourses(d).includes(course)).map(departmentName));
}
