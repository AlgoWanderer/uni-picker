// Engineering and computing master's programmes of the Swedish and German universities. Like
// Ireland, both countries have named programmes rather than departments, so these are programme
// names as each university writes them, read from the cited page in November 2026. A plain name is
// mapped to courses by keywords (src/lib/courses.ts); names the keywords would get wrong carry
// their courses explicitly. German universities teach many master's in German: where a list mixes
// both, the language is in brackets.
import type { Department, Departments } from './types';
import { official as src } from './sources';

const ML: Department = { name: 'Machine Learning', courses: ['Computer Science'] };

export const SWEDEN_DEPARTMENTS: Record<string, Departments> = {
  kth: {
    schools: [
      {
        name: 'Electrical Engineering and Computer Science',
        departments: ['Computer Science', ML, 'Cybersecurity', { name: 'Embedded Systems', courses: ['Computer Science', 'Electrical & Electronic'] }, 'Scalable Computing Systems', 'Sustainable Digitalisation', 'ICT Innovation', 'Information and Communication Engineering', 'Interactive Media Technology', 'Electric Power Engineering', 'Electromagnetics, Fusion and Space Engineering', 'Nanotechnology', { name: 'Systems, Control and Robotics', courses: ['Mechanical', 'Computer Science'] }, { name: 'Advanced Energy Systems and AI (joint)', courses: ['Electrical & Electronic', 'Computer Science'] }],
      },
      {
        name: 'Engineering Sciences',
        departments: ['Aerospace Engineering', { name: 'Applied and Computational Mathematics', courses: [] }, 'Engineering Mechanics', { name: 'Engineering Physics', courses: [] }, 'Naval Architecture', { name: 'Nuclear Energy Engineering', courses: [] }, { name: 'Railway Engineering', courses: ['Mechanical'] }, { name: 'Vehicle Engineering', courses: ['Mechanical'] }],
      },
      {
        name: 'Engineering Sciences in Chemistry, Biotechnology and Health',
        departments: ['Chemical Engineering for Energy and Environment', 'Data-driven Health', 'Industrial and Environmental Biotechnology', 'Macromolecular Materials', 'Medical Biotechnology', 'Medical Engineering', 'Molecular Biotechnology and Bioinformatics', 'Molecular Science and Engineering'],
      },
      {
        name: 'Industrial Engineering and Management',
        departments: ['Engineering Materials Science', 'Industrial Management', { name: 'Integrated Product Design', courses: ['Mechanical'] }, 'Machine Design', { name: 'Mechatronics', courses: ['Mechanical', 'Electrical & Electronic'] }, 'Production Engineering and Management', { name: 'Sustainable Energy Engineering', courses: ['Mechanical'] }, 'Sustainable Production Development'],
      },
      {
        name: 'Architecture and the Built Environment',
        departments: ['Civil and Architectural Engineering', 'Environmental Engineering and Sustainable Infrastructure', { name: 'Transport and Geoinformation Technology', courses: ['Civil & Architecture'] }, 'Real Estate and Construction Management'],
      },
    ],
    source: src('KTH: master\'s programmes', 'https://www.kth.se/en/studies/master'),
    note: 'The engineering and computing programmes from KTH\'s list of about 60 English-taught master\'s; a few joint and non-engineering ones are left out.',
  },
  chalmers: {
    schools: [
      {
        name: "Master's programmes",
        departments: [
          { name: 'Artificial Intelligence', courses: ['Computer Science'] }, 'Computer Science', 'Computing Systems', 'Software Engineering', { name: 'Mathematics, Statistics and Data Science', courses: ['Computer Science'] }, { name: 'Systems, Learning and Control', courses: ['Electrical & Electronic', 'Computer Science'] },
          'Electrical and Electronics Engineering', 'Electric Power Engineering', 'Biomedical Engineering', 'Biotechnology', 'Building Engineering', 'Structural and Geotechnical Engineering', 'Environmental and Infrastructure Engineering', 'Design and Construction Management',
          { name: 'Computational Mechanics', courses: ['Mechanical'] }, { name: 'Product Development', courses: ['Mechanical'] }, 'Production Engineering', { name: 'Mobility Engineering', courses: ['Mechanical'] }, { name: 'NewSpace Systems Engineering', courses: ['Aerospace'] }, { name: 'Energy Systems', courses: ['Mechanical'] },
          'Innovative and Sustainable Chemical Engineering', 'Materials Chemistry', 'Materials Science and Engineering', 'Human-Centred Design and Engineering', { name: 'Acoustics: Sound and Vibration', courses: ['Mechanical'] }, { name: 'Complex Adaptive Systems', courses: [] }, { name: 'Industrial Ecology', courses: [] },
        ],
      },
    ],
    source: src('Chalmers: master\'s studies at Chalmers', 'https://www.chalmers.se/en/education/programmes-and-courses/masters-studies-at-chalmers/'),
    note: 'Engineering and computing programmes from Chalmers\' list; management, physics and architecture programmes are left out.',
  },
  lund: {
    schools: [
      {
        name: 'Engineering and technology (LTH)',
        departments: ['Biomedical Engineering', 'Biotechnology', 'Embedded Electronics Engineering', { name: 'Machine Learning, Systems and Control', courses: ['Computer Science', 'Electrical & Electronic'] }, 'Nanoscience', 'Photonics', 'Production and Materials Engineering', { name: 'Sustainable Energy Engineering, Electrification', courses: ['Electrical & Electronic'] }, { name: 'Sustainable Energy Engineering, Energy Systems', courses: ['Mechanical'] }, { name: 'Virtual Reality and Augmented Reality', courses: ['Computer Science'] }, { name: 'Water Resources Engineering', courses: ['Civil & Architecture'] }, 'Wireless Communications', 'Energy-efficient and Environmental Building Design', 'Food Technology and Nutrition', { name: 'Pharmaceutical Technology: Discovery, Development and Production', courses: ['Chemical', 'Bio & Biomedical'] }],
      },
    ],
    source: src('Lund University: English-taught master\'s in engineering and technology', 'https://www.lunduniversity.lu.se/study/find-education/engineering-and-technology'),
    note: 'From Lund\'s list of 17 English-taught engineering and technology master\'s; logistics and disaster-risk programmes are left out.',
  },
  uppsala: {
    schools: [{ name: 'Science and Technology (English-taught)', departments: ['Computer Science', { name: 'Embedded Systems', courses: ['Computer Science', 'Electrical & Electronic'] }] }],
    source: src('Uppsala University: Master\'s Programme in Embedded Systems', 'https://www.uu.se/en/study/programme/masters-programme-embedded-systems'),
    note: 'Only the two English-taught programmes we could open; Uppsala\'s programme list loads with a script we could not read, and its other engineering master\'s are taught in Swedish.',
  },
  liu: {
    schools: [{ name: "Master's programmes (Linköping and Norrköping)", departments: ['Mechanical Engineering', 'Computer Science', 'Electronics Engineering', 'Cybersecurity', 'Aeronautical Engineering', { name: 'Intelligent Transport Systems and Logistics', courses: ['Civil & Architecture'] }] }],
    source: src('LiU: Computer Science master\'s programme', 'https://liu.se/en/education/program/6mics'),
    note: 'Only the programme pages we opened; LiU says it has about 30 international master\'s, including Statistics and Machine Learning and Biomedical Engineering.',
  },
  ltu: {
    schools: [
      {
        name: "Master's programmes",
        departments: ['Applied AI', 'Cyber Security', 'Information Security', { name: 'Data Science', courses: ['Computer Science'] }, { name: 'Autonomous Humanoid Robotic Systems', courses: ['Mechanical', 'Computer Science'] }, 'Radio Communications and Surveillance', 'Spacecraft Design', 'Space Science and Technology', { name: 'Maintenance Engineering', courses: ['Mechanical'] }, 'Materials Engineering', 'Civil Engineering, with specialization in Mining and Geotechnical Engineering', { name: 'Georesources Engineering', courses: [] }],
      },
    ],
    source: src('LTU: master programmes', 'https://www.ltu.se/en/education/master-and-bachelor-programmes/master-programmes'),
    note: 'Engineering and computing programmes from LTU\'s list; geoscience, business and music programmes are left out.',
  },
};

export const GERMANY_DEPARTMENTS: Record<string, Departments> = {
  tum: {
    schools: [
      { name: 'School of Computation, Information and Technology', departments: ['Informatics (usually English)', 'Electrical Engineering and Information Technology (mostly German)'] },
      { name: 'School of Engineering and Design', departments: ['Mechanical Engineering (German and English)', 'Aerospace (German and English)', { name: 'Robotics, Cognition, Intelligence', courses: ['Mechanical', 'Computer Science'] }, 'Environmental Engineering (English)', 'Materials Science and Engineering'] },
    ],
    source: src('TUM: Informatics M.Sc.', 'https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc'),
    note: 'Only programmes whose pages we read. TUM lists over 180 programmes in a search that loads with a script, so many more exist.',
  },
  rwth: {
    schools: [
      {
        name: "International master's (taught in English)",
        departments: [
          'Electrical Engineering, Information Technology and Computer Engineering', 'Automotive Engineering', { name: 'Battery Science and Technology in Engineering', courses: ['Electrical & Electronic', 'Chemical'] }, 'Biomedical Engineering', 'Civil Engineering', { name: 'Data Science', courses: ['Computer Science'] }, 'Media Informatics', 'Software Systems Engineering', { name: 'Simulation Sciences', courses: ['Computer Science'] }, 'Materials Engineering (International Profile)', { name: 'Transport Engineering and Mobility (Railway Systems Engineering)', courses: ['Mechanical', 'Civil & Architecture'] }, { name: 'Engineering Geohazards', courses: ['Civil & Architecture'] },
        ],
      },
      { name: 'RWTH International Academy (separate tuition)', departments: ['Robotic Systems Engineering', 'Computer Aided Conception and Production in Mechanical Engineering', { name: 'Battery Systems Engineering', courses: ['Electrical & Electronic'] }] },
    ],
    source: src("RWTH: international master's degree programmes", 'https://www.rwth-aachen.de/go/id/csei/lidx/1'),
    note: 'English-taught programmes only. RWTH has many more master\'s taught in German.',
  },
  karlsruhe: {
    schools: [
      { name: 'Mechanical and Electrical Engineering', departments: ['Mechanical Engineering', 'Electrical Engineering and Information Technology', { name: 'Mechatronics and Information Technology', courses: ['Mechanical', 'Electrical & Electronic', 'Computer Science'] }, 'Biomedical Engineering', 'Materials Science and Engineering', { name: 'Computational Modeling in Engineering', courses: ['Mechanical', 'Civil & Architecture'] }] },
      { name: 'Informatics, Economics and Society', departments: ['Computer Science', 'Informatics (German)', 'Information Systems', 'Industrial Engineering and Management'] },
      { name: 'Natural and Built Environment', departments: ['Civil Engineering', { name: 'Engineering Structures', courses: ['Civil & Architecture'] }, { name: 'Water Science and Engineering', courses: ['Civil & Architecture'] }] },
    ],
    source: src("KIT: master's programmes", 'https://www.sle.kit.edu/english/vorstudium/83.php'),
    note: 'From KIT\'s list of master\'s programmes, which does not mark the language; check each programme, as many are taught in German.',
  },
  tudarmstadt: {
    schools: [
      { name: 'Taught in English', departments: ['Computer Science', { name: 'Artificial Intelligence and Machine Learning', courses: ['Computer Science'] }, 'IT Security', 'Information and Communication Engineering (iCE)', 'Aerospace Engineering', 'Materials Science', 'Bio-Materials Engineering', 'Biomolecular Engineering', { name: 'Mechanics', courses: ['Mechanical', 'Civil & Architecture'] }, 'Tropical Hydrogeology and Environmental Engineering'] },
      { name: 'Taught in German', departments: ['Elektrotechnik und Informationstechnik (Electrical Engineering)', 'Informatik (Computer Science)', { name: 'Mechatronik (Mechatronics)', courses: ['Mechanical', 'Electrical & Electronic'] }, 'Maschinenbau (Mechanical Engineering)', 'Medizintechnik (Medical Engineering)', 'Autonome Systeme und Robotik (Autonomous Systems and Robotics)', { name: 'Umweltingenieurwissenschaften (Environmental Engineering)', courses: ['Civil & Architecture'] }, 'Computational Engineering'] },
    ],
    source: src("TU Darmstadt: master's programmes by language", 'https://www.tu-darmstadt.de/studieren/studieren_von_a_bis_z/artikel_details_de_en_188864.de.jsp'),
    note: 'English glosses of German names are ours.',
  },
  stuttgart: {
    schools: [
      { name: 'Taught in English', departments: ['Computer Science', 'Electrical Engineering', { name: 'Information Technology (INFOTECH)', courses: ['Computer Science', 'Electrical & Electronic'] }, { name: 'Engineering Cybernetics', courses: ['Mechanical', 'Electrical & Electronic'] }, { name: 'Fundamentals and Applications of Mechanical Engineering (FAME)', courses: ['Mechanical'] }, { name: 'Computational Mechanics of Materials and Structures (COMMAS)', courses: ['Mechanical', 'Materials', 'Civil & Architecture'] }, 'Materials Science', { name: 'Water Resources Engineering and Management (WAREM)', courses: ['Civil & Architecture'] }, 'Infrastructure Planning (MIP)', { name: 'Air Quality Control, Solid Waste and Waste Water Process Engineering (WASTE)', courses: ['Civil & Architecture', 'Chemical'] }] },
      { name: 'Taught in German', departments: ['Informatik (Computer Science)', 'Software Engineering', 'Photonic Engineering', 'Elektromobilität (Electromobility)', { name: 'Mechatronik (Mechatronics)', courses: ['Mechanical', 'Electrical & Electronic'] }] },
    ],
    source: src("University of Stuttgart: master's programmes", 'https://www.uni-stuttgart.de/studium/master/'),
    note: 'English-taught programmes in full; only some of the German-taught ones. English glosses of German names are ours.',
  },
  hannover: {
    schools: [
      { name: 'Taught in English', departments: ['Computer Science', 'Nanotechnology', 'Optical Technologies', { name: 'Quantum Engineering', courses: ['Electrical & Electronic'] }, 'Water Resources and Environmental Engineering'] },
      { name: 'English-taught tracks', departments: [{ name: 'AI-driven Mechatronics and Robotics', courses: ['Mechanical', 'Computer Science'] }, 'Mechanical Engineering', 'Microelectronics Engineering', { name: 'Navigation and Field Robotics', courses: ['Mechanical'] }, { name: 'Renewable Energy and Electrical Power Engineering (double degree)', courses: ['Electrical & Electronic'] }] },
    ],
    source: src("Leibniz University Hannover: English-speaking degree programmes", 'https://www.uni-hannover.de/en/studium/studienangebot/english-speaking-degree-programmes-at-luh'),
    note: 'English-taught programmes and tracks only; the university has many more master\'s in German.',
  },
};

/** Universities without a programme list, and why. */
export const SWEDEN_GERMANY_GAPS: Record<string, string> = {
  tuberlin: "TU Berlin's programme search loads with a script we could not read, so the courses shown are approximate. It lists about 90 master's, 19 of them in English: check its programme search.",
  tudresden: "We could not read a list of TU Dresden's master's programmes, so the courses shown are approximate. Check the programme search on the university site.",
};
