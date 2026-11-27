// Master's departments of engineering-related graduate schools, from official pages (Nov 2026).
// Names are the universities' English names, or our translations of the Japanese names.
import type { Departments } from './types';
import { official as src } from './sources';

export const DEPARTMENTS_B: Record<string, Departments> = {
  chiba: {
    schools: [
      { name: 'Graduate School of Science and Engineering', departments: ['Information Science', 'Urban Environment Systems', 'Materials Science', 'Applied Chemistry and Biotechnology', 'Architecture', 'Imaging Science', 'Design', 'Mechanical Engineering', 'Medical Engineering', 'Electrical and Electronic Engineering'] },
    ],
    source: src('Chiba University: Graduate School of Science and Engineering courses', 'https://www.se.chiba-u.jp/education/index.html'),
  },
  kanazawa: {
    schools: [
      { name: 'Graduate School of Natural Science and Technology', departments: ['Material Chemistry', 'Mechanical Science and Engineering', 'Frontier Engineering', 'Electrical, Information and Communication Engineering', 'Geosciences and Civil Engineering', 'Biological Science and Technology'] },
    ],
    source: src('Kanazawa University: Graduate School of Natural Science and Technology', 'https://www.nst.kanazawa-u.ac.jp/'),
  },
  okayama: {
    schools: [
      { name: 'Graduate School of Environment, Life, Natural Science and Technology', departments: ['Mathematical and Information Sciences', 'Mechanical Systems and Urban Creation Science', 'Creative Chemistry', 'Earth, Environment and Life Science'] },
    ],
    source: src('Okayama University: Graduate School of Environment, Life, Natural Science and Technology', 'https://www.elst.okayama-u.ac.jp/'),
  },
  kumamoto: {
    schools: [
      { name: 'Graduate School of Natural Science and Technology', departments: ['Civil and Architectural Engineering', 'Mechanical Systems Engineering', 'Electrical and Electronic Engineering', 'Materials and Applied Chemistry', 'Semiconductor and Information Mathematics'] },
    ],
    source: src('Kumamoto University: faculties and graduate schools', 'https://www.kumamoto-u.ac.jp/gakubutou'),
  },
  shinshu: {
    schools: [
      { name: 'Graduate School of Science and Technology', departments: [{ name: 'Engineering', courses: ['Computer Science', 'Electrical & Electronic', 'Mechanical', 'Civil & Architecture', 'Chemical', 'Materials'] }, 'Textile Science', 'Biomedical Engineering'] },
    ],
    source: src('Shinshu University: graduate schools', 'https://www.shinshu-u.ac.jp/grad/'),
  },
  gifu: {
    schools: [
      { name: 'Graduate School of Natural Science and Technology', departments: ['Life Science and Chemistry', 'Environmental and Civil Engineering', 'Materials and Manufacturing Engineering', { name: 'Intelligent Science and Engineering (intelligent machines, informatics)', courses: ['Mechanical', 'Computer Science'] }, { name: 'Energy Engineering (incl. electrical energy)', courses: ['Electrical & Electronic', 'Mechanical'] }] },
    ],
    source: src('Gifu University: Graduate School of Natural Science and Technology', 'https://www.gifu-u.ac.jp/academics/graduate/gnst.html'),
  },
  gunma: {
    schools: [
      { name: 'Graduate School of Science and Technology (programmes)', departments: ['Applied Chemistry', 'Materials Science', 'Chemical Systems Engineering', 'Civil and Environmental Engineering', 'Mechanical Engineering', 'Intelligent Control', 'Electronics, Information and Communication'] },
    ],
    source: src('Gunma University: Graduate School of Science and Technology', 'https://www.gunma-u.ac.jp/faculty/facu002/g1832'),
  },
  saitama: {
    schools: [
      { name: 'Graduate School of Science and Engineering (programmes)', departments: ['Molecular Biology', 'Applied Chemistry', 'Electrical, Electronic and Physical Engineering', 'Computer Science and Engineering', 'Mechanical Science', 'Environmental and Civil Engineering'] },
    ],
    source: src('Saitama University: Graduate School of Science and Engineering', 'https://www.saitama-u.ac.jp/rikogaku/'),
  },
  shizuoka: {
    schools: [
      { name: 'Graduate School of Integrated Science and Technology: Informatics', departments: ['Computer Science', 'Behavioral Informatics', 'Information Society Design'] },
      { name: 'Graduate School of Integrated Science and Technology: Engineering', departments: ['Mechanical Engineering', 'Electrical and Electronic Engineering', 'Electronic Materials Science', 'Chemical and Biological Engineering', 'Mathematical Systems Engineering'] },
    ],
    source: src('Shizuoka University: Graduate School of Integrated Science and Technology', 'https://www.shizuoka.ac.jp/subject/graduate/stg/'),
  },
  nitech: {
    schools: [
      { name: 'Graduate School of Engineering (programmes)', departments: ['Life and Materials Chemistry', 'Soft Materials', 'Environmental Ceramics', 'Materials Functions', 'Applied Physics', 'Electrical and Electronic Engineering', 'Mechanical Engineering', 'Network Engineering', 'Intelligent Information', 'Media Information', 'Information Mathematics', 'Architecture and Design', 'Urban and Environmental Engineering', 'Management Systems', 'Future Communications', 'Carbon Neutrality', 'Biomedical Engineering'] },
    ],
    source: src("Nagoya Institute of Technology: master's programmes", 'https://www.nitech.ac.jp/edu/master/index.html'),
  },
  kyutech: {
    schools: [
      { name: 'Graduate School of Engineering', departments: [{ name: 'Engineering (mechanical, space systems, electrical, civil and architecture, materials, applied chemistry)', courses: ['Mechanical', 'Aerospace', 'Electrical & Electronic', 'Civil & Architecture', 'Materials', 'Chemical'] }] },
      { name: 'Graduate School of Computer Science and Systems Engineering', departments: [{ name: 'Creative Informatics', courses: ['Computer Science'] }] },
      { name: 'Graduate School of Life Science and Systems Engineering', departments: ['Life Science and Systems Engineering'] },
    ],
    source: src('Kyushu Institute of Technology: Graduate School of Engineering', 'https://www.kyutech.ac.jp/department/kougakuhu.html'),
    note: 'Each graduate school has a single broad department; the fields in brackets are its areas.',
  },
  uec: {
    schools: [
      { name: 'Graduate School of Informatics and Engineering', departments: ['Informatics', { name: 'Information and Network Engineering', courses: ['Computer Science', 'Electrical & Electronic'] }, 'Mechanical Engineering and Intelligent Systems', 'Fundamental Engineering Sciences'] },
    ],
    source: src('UEC: graduate school', 'https://www.uec.ac.jp/education/graduate/'),
  },
  kit: {
    schools: [
      { name: 'Graduate School of Science and Technology', departments: ['Materials Creation Chemistry', 'Materials Control Chemistry', 'Materials Synthesis Chemistry', 'Functional Chemistry', 'Electronics and System Engineering', 'Information Science', 'Mechanophysics', 'Mechanical Design', 'Design', 'Architecture', 'Advanced Fibro-Science', 'Biobased Materials Science', 'Applied Biology'] },
    ],
    source: src('Kyoto Institute of Technology: Graduate School of Science and Technology', 'https://www.kit.ac.jp/edu_index/sg-science-and-technology-color/'),
  },
  nagaoka: {
    schools: [
      { name: 'Graduate School of Engineering (fields)', departments: ['Mechanical Engineering', 'Electrical, Electronic and Information Engineering', 'Information and Management Systems Engineering', 'Materials and Bioengineering', 'Environmental and Civil Engineering', 'Quantum and Nuclear Engineering', 'System Safety Engineering'] },
    ],
    source: src('Nagaoka University of Technology: academics', 'https://www.nagaokaut.ac.jp/academics/'),
  },
  muroran: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Environmental Creation Engineering', 'Production Systems Engineering', 'Information and Electronic Engineering'] },
    ],
    source: src("Muroran Institute of Technology: master's programme", 'https://muroran-it.ac.jp/daigakuin/gs/gs_mp/'),
    note: 'Departments are broad; the official page does not list their courses.',
  },
  yamaguchi: {
    schools: [
      { name: 'Graduate School of Sciences and Technology for Innovation (engineering courses)', departments: ['Applied Medical Engineering', 'Aerospace and Energy', 'Mechano-System Design', 'Civil and Social Infrastructure Engineering', 'International Construction Technology', 'Environmental Systems Engineering', 'Architecture', 'Materials Chemistry', 'Life Chemistry', 'Environmental Chemistry and Chemical Engineering', 'Electronic Device Engineering', 'Electronic Systems Engineering', 'Intelligent Information and Media Engineering', 'Information Systems Engineering'] },
    ],
    source: src('Yamaguchi University: engineering departments (master’s)', 'https://www.yamaguchi-u.ac.jp/gsti/engineering/index.html'),
  },
  aizu: {
    schools: [
      { name: 'Graduate School of Computer Science and Engineering', departments: ['Computer Science', 'Computer Systems', 'Computer Network Systems', 'Applied Information Technologies', 'Software Engineering', 'Project Management and IT Specialist'] },
    ],
    source: src("University of Aizu: 2027 master's application guide", 'https://u-aizu.ac.jp/files/admissions/2027_m_in_j.pdf'),
  },
  'kochi-tech': {
    schools: [
      { name: 'Graduate School of Engineering (courses)', departments: ['Intelligent Mechanical and Aerospace Engineering', 'Electronic and Photonic Engineering', 'Architecture and Urban Design', { name: 'Science and Engineering (applied physics, functional chemistry, bioinformatics)', courses: ['Chemical', 'Bio & Biomedical'] }, 'Informatics', 'Digital Innovation'] },
    ],
    source: src('Kochi University of Technology: graduate school overview', 'https://www.kochi-tech.ac.jp/academics/graduate_school/overview.html'),
  },
  meiji: {
    schools: [
      { name: 'Graduate School of Science and Technology', departments: ['Electrical Engineering', 'Mechanical Engineering', 'Architecture and Urban Design', 'Applied Chemistry', 'Information Science'] },
    ],
    source: src('Meiji University: Graduate School of Science and Technology', 'https://www.meiji.ac.jp/sst/grad/index.html'),
  },
  chuo: {
    schools: [
      { name: 'Graduate School of Science and Engineering', departments: ['Civil, Human and Environmental Engineering', 'Precision Engineering', 'Electrical, Electronic and Communication Engineering', 'Applied Chemistry', 'Business Data Science', 'Information Engineering', 'Life Science'] },
    ],
    source: src('Chuo University: Graduate School of Science and Engineering', 'https://www.chuo-u.ac.jp/academics/graduateschool/science/overview/feature/'),
  },
  hosei: {
    schools: [
      { name: 'Graduate School of Science and Engineering', departments: ['Mechanical Engineering', 'Electrical and Electronic Engineering', 'Applied Informatics', 'Systems Engineering', 'Applied Chemistry', 'Frontier Bioscience'] },
      { name: 'Graduate School of Engineering and Design', departments: ['Architecture', 'Urban and Environmental Design Engineering', 'System Design'] },
      { name: 'Graduate School of Computer and Information Sciences', departments: ['Computer and Information Sciences'] },
    ],
    source: src('Hosei University: Graduate School of Science and Engineering', 'https://www.hosei.ac.jp/gs/riko'),
  },
  kansai: {
    schools: [
      { name: 'Graduate School of Science and Engineering (fields)', departments: ['Mechanical Engineering', 'Electrical, Electronic and Information Engineering', 'Architecture', 'Urban Systems Engineering', 'Energy, Environment and Chemical Engineering', 'Chemistry and Materials Engineering', 'Life Science and Biotechnology'] },
    ],
    source: src('Kansai University: Graduate School of Science and Engineering', 'https://www.kansai-u.ac.jp/stem/faculty/gr_sch_index.html'),
  },
  kindai: {
    schools: [
      { name: 'Graduate School of Science and Engineering', departments: ['Materials Engineering', 'Mechanical Engineering', 'Electronics Engineering', 'Environmental Engineering', 'Energy Science and Engineering', 'Higashi-Osaka Manufacturing', 'Architectural Design'] },
    ],
    source: src('Kindai University: graduate departments', 'https://www.kindai.ac.jp/graduate/department/'),
    note: 'Kindai also has separate graduate schools for systems engineering, biology-oriented engineering and industrial technology on other campuses.',
  },
  'toyota-ti': {
    schools: [
      { name: 'Graduate School of Engineering: Advanced Engineering', departments: ['Mechanical Systems', 'Electronics and Information', 'Materials Engineering'] },
    ],
    source: src("Toyota Technological Institute: master's programme", 'https://www.toyota-ti.ac.jp/academics/master/overview.html'),
  },
};

/** Universities whose current master's departments could not be listed. */
export const DEPARTMENT_GAPS: Record<string, string> = {
  niigata:
    "From April 2026, new master's students enter the Natural Science major of Niigata's new Graduate School of Integrated Arts and Sciences. Engineering is one of its degree fields, but the official page does not list engineering departments.",
};
