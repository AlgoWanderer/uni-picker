import { describe, it, expect } from 'vitest';
import { UNIVERSITIES as ALL_UNIVERSITIES } from '../data';

const UNIVERSITIES = ALL_UNIVERSITIES.filter((u) => u.country === 'japan');
import { departmentCourses, coursesFromDepartments } from './courses';
import { search, parseQuery } from './search';

const ids = (q: string) => search(UNIVERSITIES, q).map((h) => h.uni.id);
const byId = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;

describe('department → course categories', () => {
  it('maps real department names to every category they belong to', () => {
    expect(departmentCourses('Aeronautics and Astronautics')).toEqual(['Aerospace']);
    expect(departmentCourses('Mechano-Informatics')).toEqual(['Computer Science', 'Mechanical']);
    expect(departmentCourses('Electrical Engineering and Information Systems')).toEqual(['Computer Science', 'Electrical & Electronic']);
    expect(departmentCourses('Chemistry and Biotechnology')).toEqual(['Chemical', 'Bio & Biomedical']);
    expect(departmentCourses('Architecture and Urban Design')).toEqual(['Civil & Architecture']);
    expect(departmentCourses('Advanced Fibro-Science')).toEqual(['Materials']);
  });

  it('does not over-match', () => {
    expect(departmentCourses('Next-generation Digital Infrastructure')).toEqual(['Computer Science']);
    expect(departmentCourses('Intelligent Control')).toEqual(['Mechanical']);
    expect(departmentCourses('Systems Innovation')).toEqual([]);
    expect(departmentCourses('Nuclear Engineering')).toEqual([]);
  });

  it('uses explicit categories for broad departments', () => {
    expect(departmentCourses({ name: 'Engineering', courses: ['Mechanical'] })).toEqual(['Mechanical']);
  });

  it('derives each university’s courses from its departments', () => {
    expect(byId('aizu').courses).toEqual(['Computer Science']);
    expect(byId('osaka').courses).not.toContain('Aerospace'); // no aerospace department
    expect(byId('tokyo').courses).toContain('Aerospace');
    expect(coursesFromDepartments(byId('kindai').departments!)).not.toContain('Computer Science');
    expect(byId('niigata').coursesApproximate).toBe(true);
  });
});

describe('search', () => {
  it('reads course words and phrases out of a query', () => {
    expect(parseQuery('computer science')).toMatchObject({ courses: ['Computer Science'], words: [] });
    expect(parseQuery('tokyo aerospace engineering')).toMatchObject({ courses: ['Aerospace'], words: ['tokyo'] });
    expect(parseQuery('CS master in Japan')).toMatchObject({ courses: ['Computer Science'], words: [] });
  });

  it('finds only universities with a department in the course, and says which', () => {
    const hits = search(UNIVERSITIES, 'aerospace');
    expect(hits.length).toBeGreaterThan(5);
    for (const h of hits) {
      expect(h.uni.courses).toContain('Aerospace');
      expect(h.departments.length).toBeGreaterThan(0);
    }
    expect(hits.map((h) => h.uni.id)).not.toContain('osaka');
    expect(hits.find((h) => h.uni.id === 'tokyo')!.departments).toEqual(['Aeronautics and Astronautics']);
  });

  it('combines a place or name with a course', () => {
    const tokyoAero = ids('tokyo aerospace');
    expect(tokyoAero).toEqual(expect.arrayContaining(['tokyo', 'tmu', 'tus']));
    expect(tokyoAero).not.toContain('science-tokyo');
    expect(tokyoAero).not.toContain('kyoto'); // "kyoto kyoto" once matched "tokyo"
    expect(ids('aizu cs')).toEqual(['aizu']);
  });

  it('matches words inside department names, and widens to the course only when nothing has one', () => {
    expect(ids('robotics')).toEqual(['tohoku']);
    expect(ids('nuclear')).toEqual(expect.arrayContaining(['tokyo', 'kyoto', 'science-tokyo', 'nagaoka']));
    expect(ids('satellite').length).toBeGreaterThan(5); // no department is named that: falls back to aerospace
  });

  it('still puts name matches first', () => {
    expect(ids('todai')[0]).toBe('tokyo');
    expect(ids('kit')[0]).toBe('kit');
    expect(ids('electrical').length).toBeGreaterThan(30);
    expect(ids('zzz')).toEqual([]);
  });
});
