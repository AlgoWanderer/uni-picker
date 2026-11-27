// Master's departments of engineering-related graduate schools, from official pages (Nov 2026).
// Names are the universities' English names, or our translations of the Japanese names.
import type { Departments } from './types';
import { official as src } from './sources';

export const DEPARTMENTS_A: Record<string, Departments> = {
  tokyo: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Civil Engineering', 'Architecture', 'Urban Engineering', 'Mechanical Engineering', 'Precision Engineering', 'Aeronautics and Astronautics', 'Electrical Engineering and Information Systems', 'Applied Physics', 'Systems Innovation', 'Materials Engineering', 'Applied Chemistry', 'Chemical System Engineering', 'Chemistry and Biotechnology', 'Advanced Interdisciplinary Studies', 'Nuclear Engineering and Management', 'Bioengineering', 'Technology Management for Innovation'] },
      { name: 'Graduate School of Information Science and Technology', departments: ['Computer Science', 'Mathematical Informatics', 'Information Physics and Computing', 'Information and Communication Engineering', 'Mechano-Informatics', 'Creative Informatics'] },
    ],
    source: src('University of Tokyo: Graduate School of Engineering', 'https://www.u-tokyo.ac.jp/en/academics/grad_engineering.html'),
  },
  kyoto: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Civil and Earth Resources Engineering', 'Urban Management', 'Environmental Engineering', 'Architecture and Architectural Engineering', 'Mechanical Engineering and Science', 'Micro Engineering', 'Aeronautics and Astronautics', 'Nuclear Engineering', 'Materials Science and Engineering', 'Electrical Engineering', 'Electronic Science and Engineering', 'Material Chemistry', 'Energy and Hydrocarbon Chemistry', 'Molecular Engineering', 'Polymer Chemistry', 'Synthetic Chemistry and Biological Chemistry', 'Chemical Engineering'] },
      { name: 'Graduate School of Informatics', departments: ['Informatics'] },
    ],
    source: src('Kyoto University: graduate schools', 'https://www.kyoto-u.ac.jp/en/education-campus/education-and-admissions/graduate-degree-programs/graduate-schools2'),
  },
  osaka: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Biotechnology', 'Applied Chemistry', 'Precision Engineering and Applied Physics', 'Mechanical Engineering', 'Materials and Manufacturing Science', 'Electrical, Electronic and Infocommunications Engineering', 'Sustainable Energy and Environmental Engineering', { name: 'Global Architecture (naval, civil and architectural engineering)', courses: ['Civil & Architecture'] }, 'Management of Industry and Technology'] },
      { name: 'Graduate School of Engineering Science', departments: ['Materials Engineering Science', 'Mechanical Science and Bioengineering', 'Systems Innovation'] },
      { name: 'Graduate School of Information Science and Technology', departments: ['Information and Physical Sciences', 'Computer Science', 'Information Systems Engineering', 'Information Networking', 'Multimedia Engineering', 'Bioinformatic Engineering'] },
    ],
    source: src('Osaka University: Graduate School of Engineering divisions', 'https://www.eng.osaka-u.ac.jp/en/school/g_divisions/'),
    note: 'The Graduate School of Information Science and Technology plans to reorganise its departments in April 2027.',
  },
  'science-tokyo': {
    schools: [
      { name: 'Science and engineering graduate majors', departments: ['Mechanical Engineering', 'Systems and Control Engineering', 'Electrical and Electronic Engineering', 'Information and Communications Engineering', 'Industrial Engineering and Economics', 'Materials Science and Engineering', 'Chemical Science and Engineering', 'Mathematical and Computing Science', 'Computer Science', 'Life Science and Technology', 'Architecture and Building Engineering', 'Civil Engineering', 'Global Engineering for Development, Environment and Society', 'Nuclear Engineering', 'Artificial Intelligence', 'Energy Science and Informatics', 'Engineering Sciences and Design', 'Science and Technology for Health Care and Medicine', 'Urban Design and Built Environment'] },
    ],
    source: src('Institute of Science Tokyo: graduate majors (science and engineering)', 'https://www.isct.ac.jp/en/001/education/departments/graduate-majors-se'),
  },
  tohoku: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Mechanical Systems Engineering', 'Finemechanics', 'Robotics', 'Aerospace Engineering', 'Quantum Science and Energy Engineering', 'Electrical Engineering', 'Communications Engineering', 'Electronic Engineering', 'Applied Physics', 'Applied Chemistry', 'Chemical Engineering', 'Biomolecular Engineering', 'Metallurgy', 'Materials Science', 'Materials Processing', 'Civil and Environmental Engineering', 'Architecture and Building Science', 'Management Science and Technology'] },
      { name: 'Graduate School of Information Sciences', departments: ['Computer and Mathematical Sciences', 'System Information Sciences', 'Human-Social Information Sciences', 'Applied Information Sciences'] },
    ],
    source: src('Tohoku University: graduate majors', 'https://www.tohoku.ac.jp/en/academics/graduate.html'),
  },
  nagoya: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Applied Physics', 'Materials Science', 'Materials Design Engineering', 'Materials Process Engineering', 'Chemical Systems Engineering', 'Organic and Polymer Chemistry', 'Applied Chemistry', 'Biomolecular Engineering', 'Electrical Engineering', 'Electronics', 'Information and Communication Engineering', 'Mechanical Systems Engineering', 'Micro-Nano Mechanical Science and Engineering', 'Aerospace Engineering', 'Energy Science and Engineering', 'Integrated Energy Engineering', 'Civil Engineering'] },
      { name: 'Graduate School of Informatics', departments: ['Mathematical Informatics', 'Complex Systems Science', 'Social Informatics', 'Computing and Software Systems', 'Intelligent Systems'] },
    ],
    source: src('Nagoya University: Graduate School of Engineering departments', 'https://cd.engg.nagoya-u.ac.jp/link2lab/'),
  },
  kyushu: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Materials', 'Applied Chemistry', 'Chemical Engineering', 'Mechanical Engineering', 'Hydrogen Energy Systems', 'Aeronautics and Astronautics', 'Applied Quantum Physics and Nuclear Engineering', 'Naval Architecture and Ocean Engineering', 'Earth Resources Engineering', 'Civil Engineering'] },
      { name: 'Graduate School of Information Science and Electrical Engineering', departments: ['Information Science and Technology', 'Electrical and Electronic Engineering'] },
      { name: 'Interdisciplinary Graduate School of Engineering Sciences', departments: ['Science and Engineering of Materials and Devices', 'Chemistry and Materials Science', 'Device Science and Engineering', 'Plasma and Quantum Science and Engineering', 'Mechanical and Systems Engineering', 'Earth System Science and Technology'] },
    ],
    source: src('Kyushu University: Faculty of Engineering', 'https://eng.kyushu-u.ac.jp/en/'),
  },
  hokkaido: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Applied Physics', 'Materials Science and Engineering', 'Mechanical and Space Engineering', 'Human Mechanical Systems and Design', 'Energy and Environmental Systems', 'Quantum Science and Engineering', 'Field Engineering for the Environment', 'Engineering and Policy for Sustainable Environment', 'Architectural and Structural Design', 'Human Environmental Systems', 'Environmental Engineering', 'Sustainable Resources Engineering'] },
      { name: 'Graduate School of Information Science and Technology', departments: ['Computer Science and Information Technology', 'Electronics for Informatics', 'Bioengineering and Bioinformatics', 'Media and Network Technologies', 'Systems Science and Informatics'] },
    ],
    source: src('Hokkaido University: Graduate School of Engineering divisions', 'https://www.eng.hokudai.ac.jp/english/division/graduate.php'),
  },
  tsukuba: {
    schools: [
      { name: 'Degree Programs in Systems and Information Engineering', departments: ['Policy and Planning Sciences', 'Service Engineering', 'Risk and Resilience Engineering', 'Computer Science', 'Intelligent and Mechanical Interaction Systems', 'Structural and Energy Engineering', 'Empowerment Informatics', 'Life Innovation'] },
    ],
    source: src('University of Tsukuba: Systems and Information Engineering degree programs', 'https://www.sie.tsukuba.ac.jp/'),
    note: 'Materials and applied physics programmes in Pure and Applied Sciences are not listed here.',
  },
  hiroshima: {
    schools: [
      { name: 'Graduate School of Advanced Science and Engineering', departments: ['Applied Chemistry', 'Chemical Engineering', 'Electrical, Systems and Control Engineering', 'Mechanical Engineering', { name: 'Transportation and Environmental Systems', courses: ['Mechanical', 'Civil & Architecture'] }, 'Architecture', 'Civil and Environmental Engineering', 'Informatics and Data Science', 'Smart Innovation', 'Quantum Matter Science'] },
    ],
    source: src('Hiroshima University: Graduate School of Advanced Science and Engineering', 'https://www.hiroshima-u.ac.jp/adse'),
  },
  kobe: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Architecture', 'Civil Engineering', 'Electrical and Electronic Engineering', 'Mechanical Engineering', 'Chemical Science and Engineering'] },
      { name: 'Graduate School of System Informatics', departments: ['System Informatics'] },
    ],
    source: src('Kobe University: Graduate School of Engineering', 'https://www.kobe-u.ac.jp/en/schools/graduate/eng/'),
  },
  ynu: {
    schools: [
      { name: 'Graduate School of Engineering Science', departments: [{ name: 'Mechanical Engineering, Materials Science, and Ocean Engineering (incl. Aerospace Engineering)', courses: ['Mechanical', 'Materials', 'Aerospace'] }, 'Chemistry and Life Science', 'Mathematics, Physics, Electrical Engineering and Computer Science'] },
      { name: 'Graduate School of Environment and Information Sciences', departments: ['Artificial Environment', 'Information Environment (Informatics)'] },
    ],
    source: src('Yokohama National University: Graduate School of Engineering Science', 'https://www.ynu.ac.jp/english/education/graduate/engineering/'),
  },
  tuat: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Biotechnology and Life Science', 'Biomedical Engineering', 'Applied Chemistry', 'Applied Physics and Chemical Engineering', 'Mechanical Systems Engineering', 'Electrical Engineering and Computer Science'] },
    ],
    source: src('TUAT: Graduate School of Engineering', 'https://www.tuat.ac.jp/en/department/graduate_school/kougakuhu/'),
  },
  naist: {
    schools: [
      { name: 'Graduate School of Science and Technology', departments: ['Information Science and Engineering', 'Materials Science and Engineering', 'Data Science', 'Digital Green-innovation', 'Biological Science'] },
    ],
    source: src('NAIST: academics', 'https://www.naist.jp/en/academics/'),
  },
  jaist: {
    schools: [
      { name: 'Graduate School of Advanced Science and Technology (research areas)', departments: ['AI Wisdom', 'Social System Management', 'Social Data and Media', 'Computing Science', 'Next-generation Digital Infrastructure', 'Human Information Science', 'Medical Science', 'Materials Chemistry Frontiers', 'Nanomaterials and Devices', 'Bioscience, Biotechnology and Biomedical Engineering'] },
    ],
    source: src('JAIST: research areas', 'https://www.jaist.ac.jp/areas/'),
  },
  toyohashi: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Mechanical Engineering', 'Electrical and Electronic Information Engineering', 'Information and Intelligent Engineering', 'Applied Chemistry and Biotechnology', 'Architecture and Urban Systems Engineering'] },
    ],
    source: src('Toyohashi University of Technology: graduate departments', 'https://www.tut.ac.jp/university/graduate/subject.html'),
  },
  tmu: {
    schools: [
      { name: 'Graduate School of Systems Design', departments: ['Computer Science', 'Electrical, Electronic and Information Engineering', 'Mechanical Systems Engineering', 'Aerospace Systems Engineering', 'Industrial Art'] },
      { name: 'Graduate School of Urban Environmental Sciences', departments: ['Civil and Urban Engineering', 'Architecture', 'Applied Chemistry for Environment'] },
    ],
    source: src('Tokyo Metropolitan University: Graduate School of Systems Design', 'https://www.tmu.ac.jp/academics/graduate/sd.html'),
  },
  omu: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Aerospace and Ocean Systems', 'Mechanical Engineering', 'Urban Engineering (architecture and urban)', 'Electronic Physics', 'Electrical and Electronic Systems', { name: 'Materials, Chemistry and Life', courses: ['Chemical', 'Materials', 'Bio & Biomedical'] }, 'Quantum Radiation'] },
      { name: 'Graduate School of Informatics', departments: ['Fundamental Informatics', 'Interdisciplinary Informatics'] },
    ],
    source: src('Osaka Metropolitan University: graduate schools', 'https://www.omu.ac.jp/academic/graduate/'),
  },
  waseda: {
    schools: [
      { name: 'Graduate School of Fundamental Science and Engineering', departments: ['Pure and Applied Mathematics', 'Applied Mechanics and Aerospace Engineering', 'Electronic and Physical Systems', 'Intermedia Studies', 'Computer Science and Communications Engineering', 'Materials Science'] },
      { name: 'Graduate School of Creative Science and Engineering', departments: ['Architecture', 'Modern Mechanical Engineering', 'Industrial and Management Systems Engineering', 'Business Design and Management', 'Civil and Environmental Engineering', 'Earth Sciences, Resources and Environmental Engineering'] },
      { name: 'Graduate School of Advanced Science and Engineering', departments: ['Pure and Applied Physics', 'Chemistry and Biochemistry', 'Applied Chemistry', 'Life Science and Medical Bioscience', 'Electrical Engineering and Bioscience', 'Integrative Bioscience and Biomedical Engineering', 'Nanoscience and Nanoengineering', 'Nuclear Energy'] },
    ],
    source: src('Waseda: AY2026 fees by department (science and engineering)', 'https://www.waseda.jp/fsci/assets/uploads/2025/10/20251017_en_01_TuitionFees_2026NewStudents.pdf'),
  },
  keio: {
    schools: [
      { name: 'Graduate School of Science and Technology', departments: ['Advanced Mathematics and Physics', 'Chemistry and Life Information Science', { name: 'Integrated Design Engineering', courses: ['Mechanical', 'Electrical & Electronic', 'Materials'] }, 'Human and Social Systems Information Science'] },
    ],
    source: src('Keio University: Graduate School of Science and Technology majors', 'https://www.keio.ac.jp/ja/st/department/'),
    note: 'Keio reorganised its science and technology majors; students who entered in 2025 or earlier follow the previous structure.',
  },
  tus: {
    schools: [
      { name: 'Graduate School of Engineering', departments: ['Architecture', 'Industrial Chemistry', 'Electrical Engineering', 'Information and Computer Technology', 'Mechanical Engineering'] },
      { name: 'Graduate School of Science and Technology', departments: ['Information Sciences', 'Applied Biological Science', 'Architecture', 'Pure and Applied Chemistry', 'Electrical Engineering and Computer Science', 'Industrial Administration', 'Mechanical and Aerospace Engineering', 'Civil Engineering', 'Global Fire Science'] },
      { name: 'Graduate School of Advanced Engineering', departments: ['Electronic System Engineering', 'Materials Science and Technology', 'Biological Science and Technology', 'Applied Physics', 'Engineering Design'] },
    ],
    source: src('Tokyo University of Science: Graduate School of Engineering', 'https://www.tus.ac.jp/academics/graduate_school/engineering/'),
  },
  sophia: {
    schools: [
      { name: 'Graduate School of Science and Technology', departments: ['Mechanical Engineering', 'Electrical and Electronics Engineering', 'Applied Chemistry', 'Information Science', 'Biological Science', { name: 'Green Science and Engineering (taught in English)', courses: ['Chemical', 'Materials', 'Electrical & Electronic'] }] },
    ],
    source: src('Sophia University: Graduate School of Science and Technology', 'https://www.sophia.ac.jp/eng/academics/g/g_st/'),
  },
  ritsumeikan: {
    schools: [
      { name: 'Graduate School of Science and Engineering', departments: ['Basic Science and Engineering', 'Electronic Systems', 'Mechanical Systems', 'Urban Systems'] },
      { name: 'Graduate School of Information Science and Engineering', departments: ['Computer Science', 'Human Information Science'] },
    ],
    source: src('Ritsumeikan: Graduate School of Science and Engineering', 'https://www.ritsumei.ac.jp/gsse/'),
  },
  doshisha: {
    schools: [
      { name: 'Graduate School of Science and Engineering', departments: ['Information Engineering', 'Electrical and Electronic Engineering', 'Mechanical Engineering', 'Applied Chemistry', 'Mathematical and Environmental Sciences'] },
    ],
    source: src('Doshisha University: graduate schools', 'https://www.doshisha.ac.jp/academics/graduate_list/index.html'),
  },
  shibaura: {
    schools: [
      { name: 'Graduate School of Engineering and Science', departments: ['Electrical, Electronic and Information Engineering', 'Materials Engineering', 'Applied Chemistry', 'Mechanical Engineering', 'Systems Engineering and Science', 'International Science and Engineering', 'Civil Engineering', 'Architecture'] },
    ],
    source: src('Shibaura Institute of Technology: graduate school', 'https://www.shibaura-it.ac.jp/examinee/graduate/index.html'),
    note: 'From 2028 the graduate school moves to 11 degree programmes.',
  },
};
