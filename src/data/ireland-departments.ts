// Engineering and computing master's programmes of the Irish universities. Ireland has named
// programmes rather than departments, so these are programme names. They come from each
// university's fee schedule or course pages (the same pages cited for fees), so a list may not
// include every programme: check the university site for the full set.
import type { Departments } from './types';
import { official as src } from './sources';

export const IRELAND_DEPARTMENTS: Record<string, Departments> = {
  ucd: {
    schools: [
      { name: 'School of Civil Engineering', departments: ['ME Civil Engineering', 'ME Civil, Structural & Environmental Engineering', 'ME Structural Engineering with Architecture', 'MEngSc Structural Engineering', 'MEngSc Water & Environmental Engineering', 'MEngSc Water, Waste & Environmental Engineering'] },
      { name: 'School of Electrical and Electronic Engineering', departments: ['ME Biomedical Engineering', 'ME Electrical Power Engineering', 'ME Electronic and Computer Engineering', 'MEngSc Electrical Power Networks', 'MEngSc Electronic & Computer Engineering'] },
      { name: 'School of Mechanical and Materials Engineering', departments: ['ME Mechanical Engineering', { name: 'ME Energy Systems Engineering', courses: ['Mechanical'] }, 'ME Materials Science & Engineering', 'ME Engineering with Business', 'MEngSc Materials Science and Engineering', 'MEngSc Robotics & Intelligent Manufacturing', 'MEngSc Engineering Management'] },
      { name: 'School of Chemical and Bioprocess Engineering', departments: ['ME Chemical and Bioprocess Engineering', 'MEngSc Chemical Engineering', 'MEngSc Biopharmaceutical Engineering'] },
      { name: 'School of Biosystems and Food Engineering', departments: ['ME Biosystems & Food Engineering', 'MEngSc Food Engineering'] },
      { name: 'School of Computer Science', departments: ['MSc Advanced Artificial Intelligence', 'MSc Computer Science (Conversion)', 'MSc Computer Science (Negotiated Learning)'] },
    ],
    source: src('UCD: non-EU graduate taught fees 2026/27 (programme list)', 'https://hub.ucd.ie/usis/!W_HU_MENU.P_PUBLISH?p_tag=FEESLEVEL&RESD=NONEU&DGLEV=GT&ACYR=2026'),
    note: 'Engineering and computing programmes as listed in UCD\'s fee table; UCD may offer others.',
  },
  tcd: {
    schools: [
      {
        name: 'School of Engineering',
        departments: ['Civil, Structural and Environmental Engineering', 'Electronic and Electrical Engineering', 'Mechanical Engineering', 'Biomedical Engineering', 'Climate Adaptation Engineering', 'Engineering (Environmental, Structural and Geotechnical, Transport, Sustainable Energy)'],
      },
      { name: 'School of Computer Science and Statistics', departments: ['Computer Science'] },
    ],
    source: src('Trinity: postgraduate fees table', 'https://www.tcd.ie/courses/postgraduate/fees/'),
    note: 'Taken from the fee table and course pages; Trinity may offer other engineering master\'s.',
  },
  ucc: {
    schools: [
      { name: 'College of Science, Engineering and Food Science', departments: ['Electrical and Electronic Engineering (MEngSc)', 'Engineering in Pharmaceutical and Biopharmaceutical Systems (MEngSc)', 'Industrial Biotechnology and Biomanufacturing (MEngSc)'] },
    ],
    source: src('UCC: postgraduate EU and international fees 2026/27', 'https://www.ucc.ie/en/financeoffice/fees/schedules/postgraduateeuandinternationalfees202627/'),
    note: 'Only the engineering master\'s rows we could read in the fee schedule; UCC has more programmes.',
  },
  galway: {
    schools: [
      {
        name: 'College of Science and Engineering',
        departments: [
          'Civil Engineering (ME)',
          'Civil Engineering (MSc)',
          'Electrical and Electronic Engineering (ME)',
          'Electronic & Computer Engineering (ME)',
          'Mechanical Engineering (ME)',
          'Mechanical Engineering (MSc)',
          { name: 'Energy Systems Engineering (MSc)', courses: ['Mechanical'] },
          'Biomedical Engineering (MSc)',
        ],
      },
    ],
    source: src('University of Galway: postgraduate fees', 'https://universityofgalway.ie/student-fees/how-much/postgraduate-fees/'),
    note: 'Programmes in the college\'s fee table; Galway also offers computing master\'s.',
  },
  ul: {
    schools: [
      {
        name: 'Faculty of Science and Engineering',
        departments: ['Mechanical Engineering (MSc)', 'Aeronautical Engineering (MSc)', 'Software Engineering (MSc)', 'Mechatronics (MEng)', 'Electrical Engineering (MEng)', 'Civil Engineering (MSc)', 'Computer Engineering (MEng)', { name: 'Energy Science and Engineering (MSc)', courses: ['Mechanical'] }],
      },
    ],
    source: src('University of Limerick: postgraduate taught fees 2026-2027', 'https://www.ul.ie/fees/course-fees/postgraduate-fees/postgraduate-taught-fees-2026-2027'),
  },
  dcu: {
    schools: [
      { name: 'Faculty of Engineering and Computing', departments: ['MEng Mechanical and Manufacturing Engineering', 'MEng Electronic and Computer Engineering', 'MSc Electronic & Computer Technology', 'MSc Computing'] },
    ],
    source: src('DCU: postgraduate fees', 'https://www.dcu.ie/fees/postgraduate-fees-2024-25-fees-are-subject-annual-increase'),
    note: 'Programmes in the Faculty of Engineering and Computing fee table.',
  },
  maynooth: {
    schools: [
      { name: 'Faculty of Science and Engineering', departments: ['MSc Robotics and Embedded AI', 'MSc Computer Science'] },
    ],
    source: src(
      'Maynooth: postgraduate EU and international fees 2025/26',
      'https://www.maynoothuniversity.ie/sites/default/files/assets/document/2025.26%20Postgraduate%20EU%20%26%20International%20Fees%20List%20%2801.08.25%29%20V.6%20CHR.pdf',
    ),
    note: 'Programmes we could confirm in the fee list; Maynooth has others, including electronic engineering.',
  },
  tudublin: {
    schools: [
      {
        name: 'Engineering and Built Environment',
        departments: [
          'MSc Electronic & Communications Engineering',
          'ME in Mechanical Engineering',
          'MSc in Sustainable Electrical Energy',
          'MSc in Energy Management',
          'MSc in Geospatial Engineering & Data Management',
          'ME in Electronic System Design',
          'MSc Civil Engineering (Sustainable Infrastructure)',
          'MSc in Building Performance',
          'MSc Applied Building Information Modelling & Management',
          'Master of Architecture',
        ],
      },
      { name: 'Computing', departments: ['MSc in Computer Science', 'MSc in Computing in Applied Cyber Security', 'MSc in Data Analytics', 'MSc in Cloud & Mobile Computing', 'MSc in Human Centered AI'] },
    ],
    source: src(
      'TU Dublin: postgraduate fees 2026-27',
      'https://www.tudublin.ie/media/website/for-students/student-services-and-support/registration-and-fees/documents/postgraduate_fees_26-27_Updated_310826.pdf',
    ),
    note: 'Full-time and part-time programmes in the fee table; not every programme is open to non-EU students (check the fee column).',
  },
  'tus-shannon': {
    schools: [{ name: 'Engineering and computing', departments: ['Master of Engineering in Mechanical Engineering', 'Master of Engineering in Engineering Management', 'Master of Science in Software Engineering'] }],
    source: src('TUS: international fees and scholarships', 'https://tus.ie/international-students/international-admissions/fees-and-scholarships/'),
    note: 'The engineering master\'s listed in the international fee table.',
  },
  atu: {
    schools: [{ name: 'Engineering', departments: ['Master of Engineering in Advanced Manufacturing'] }],
    source: src('ATU: Master of Engineering in Advanced Manufacturing', 'https://www.atu.ie/courses/master-of-engineering-advanced-manufacturing'),
    note: 'One programme we could confirm; ATU lists others on its international postgraduate page.',
  },
};

/** Universities without a department list, and why. */
export const IRELAND_GAPS: Record<string, string> = {
  mtu: "We could not read a list of MTU's engineering master's, so the courses shown are approximate. Check the course search on the university site.",
  setu: "We could confirm one programme (the MSc in Innovative Technology Engineering), not a full list, so the courses shown are approximate. Check the course search on the university site.",
};
