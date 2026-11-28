// Computer-science specializations of the Swedish and German universities, read from each
// university's official pages in November 2026 and mapped by us to the nine categories (see
// specializations.ts). Swedish universities name whole programmes; German ones mostly name areas
// inside one computer-science master's. English glosses in brackets after German names are ours.
import type { CsSpec, Specializations } from './types';
import { official as src } from './sources';

const SE: CsSpec = 'Software Engineering';
const AI: CsSpec = 'AI & Machine Learning';
const DS: CsSpec = 'Data Science & Analytics';
const NET: CsSpec = 'Networks & Distributed Systems';
const SEC: CsSpec = 'Cybersecurity';
const SYS: CsSpec = 'Systems & Architecture';
const GVH: CsSpec = 'Graphics, Vision & HCI';
const TH: CsSpec = 'Theory & Algorithms';
const BIO: CsSpec = 'Bioinformatics & Health Informatics';

const i = (name: string, ...specs: CsSpec[]) => ({ name, specs });

export const SWEDEN_GERMANY_SPECIALIZATIONS: Record<string, Specializations> = {
  // ------------------------------------------------------------------ Sweden
  kth: {
    coverage: 'detailed',
    source: src("KTH: master's programmes", 'https://www.kth.se/en/studies/master'),
    note: 'Each item is a whole two-year programme. The Computer Science programme itself has several tracks, not listed here.',
    items: [i('Machine Learning', AI), i('Computer Science', SE, TH), i('Cybersecurity', SEC), i('Scalable Computing Systems', NET, SYS), i('Embedded Systems', SYS), i('Interactive Media Technology', GVH), i('Information and Communication Engineering', NET), i('Sustainable Digitalisation', SE), i('Data-driven Health', BIO, DS), i('Molecular Biotechnology and Bioinformatics', BIO), i('Systems, Control and Robotics', AI)],
  },
  chalmers: {
    coverage: 'detailed',
    source: src("Chalmers: master's studies at Chalmers", 'https://www.chalmers.se/en/education/programmes-and-courses/masters-studies-at-chalmers/'),
    note: 'Each item is a whole two-year programme.',
    items: [i('Artificial Intelligence', AI), i('Computer Science', SE, TH), i('Computing Systems', SYS, NET), i('Software Engineering', SE), i('Mathematics, Statistics and Data Science', DS), i('Systems, Learning and Control', AI), i('Human-Centred Design and Engineering', GVH)],
  },
  lund: {
    coverage: 'partial',
    source: src('Lund University: English-taught master\'s in engineering and technology', 'https://www.lunduniversity.lu.se/study/find-education/engineering-and-technology'),
    note: 'Lund\'s English-taught engineering list has no general computer science master\'s; these are the computing-related programmes on it.',
    items: [i('Machine Learning, Systems and Control', AI), i('Virtual Reality and Augmented Reality', GVH), i('Embedded Electronics Engineering', SYS), i('Wireless Communications', NET)],
  },
  uppsala: {
    coverage: 'partial',
    source: src("Uppsala University: Master's Programme in Computer Science", 'https://www.uu.se/en/study/programme/masters-programme-computer-science'),
    note: 'Only the two English-taught programmes we could open.',
    items: [i("Master's Programme in Computer Science", SE, TH), i("Master's Programme in Embedded Systems", SYS)],
  },
  liu: {
    coverage: 'partial',
    source: src('LiU: scholarships (table of master\'s programmes)', 'https://liu.se/en/article/scholarships'),
    note: 'Programme names from LiU\'s scholarship table and the programme pages we opened.',
    items: [i('Computer Science', SE, TH), i('Cybersecurity', SEC), i('Statistics and Machine Learning', AI, DS)],
  },
  ltu: {
    coverage: 'detailed',
    source: src('LTU: master programmes', 'https://www.ltu.se/en/education/master-and-bachelor-programmes/master-programmes'),
    items: [i('Applied AI', AI), i('Cyber Security', SEC), i('Information Security', SEC), i('Data Science', DS), i('Data Analytics in Business and Economics', DS), i('Autonomous Humanoid Robotic Systems', AI)],
  },

  // ------------------------------------------------------------------ Germany
  tum: {
    coverage: 'partial',
    source: src('TUM: Informatics M.Sc.', 'https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc'),
    note: 'TUM lets Informatics students build their own profile; these are the example areas its page names, not formal tracks.',
    items: [i('Algorithms', TH), i('Computer graphics and vision', GVH), i('Databases and information systems', DS), i('Machine learning and data analysis', AI, DS), i('Computer architecture', SYS), i('Computer networks and distributed systems', NET), i('Robotics', AI), i('IT security and data protection', SEC), i('High-performance computing', SYS)],
  },
  rwth: {
    coverage: 'partial',
    source: src("RWTH: international master's degree programmes", 'https://www.rwth-aachen.de/go/id/csei/lidx/1'),
    note: 'English-taught programmes and specialisations only; RWTH\'s German-taught Informatik master\'s is not covered.',
    items: [i('Data Science', DS, AI), i('Software Systems Engineering', SE), i('Media Informatics', GVH), i('Electrical Engineering, Information Technology and Computer Engineering: Computer Engineering', SYS), i('Electrical Engineering, Information Technology and Computer Engineering: Communications Engineering', NET), i('Simulation Sciences', SYS)],
  },
  karlsruhe: {
    coverage: 'detailed',
    source: src('KIT: Informatics M.Sc.', 'https://www.sle.kit.edu/english/vorstudium/master-informatics.php'),
    note: 'Areas of specialisation in KIT\'s Informatics master\'s (taught in German); students choose two.',
    items: [i('Theoretical Foundations', TH), i('Algorithm Engineering', TH), i('Cryptography and Security', SEC), i('Parallel Computing', SYS), i('Software Engineering and Compiler Construction', SE), i('Design of Embedded Systems and Computer Architecture', SYS), i('Telematics', NET), i('Database and Information Systems', DS), i('Computer Graphics and Geometry Processing', GVH), i('Robotics and Automation', AI), i('Anthropomatics and Cognitive Systems', AI, GVH), i('System Architecture', SYS)],
  },
  tudarmstadt: {
    coverage: 'partial',
    source: src("TU Darmstadt: master's programmes by language", 'https://www.tu-darmstadt.de/studieren/studieren_von_a_bis_z/artikel_details_de_en_188864.de.jsp'),
    note: 'Programme names only; the Computer Science programme page could not be read.',
    items: [i('Computer Science', SE, TH), i('Artificial Intelligence and Machine Learning', AI), i('IT Security', SEC), i('Information and Communication Engineering (iCE)', NET)],
  },
  stuttgart: {
    coverage: 'partial',
    source: src('University of Stuttgart: Computer Science M.Sc.', 'https://www.uni-stuttgart.de/studium/studienangebot/Computer-Science-M.Sc.-00001/'),
    note: 'The three majors of the English-taught Computer Science master\'s, plus the German-taught Software Engineering master\'s.',
    items: [i('Autonomous Systems in Computer Science', AI), i('Service Technology and Engineering', SE, NET), i('Visual Computing', GVH), i('Software Engineering (M.Sc., in German)', SE)],
  },
  hannover: {
    coverage: 'partial',
    source: src('Leibniz University Hannover: English-speaking degree programmes', 'https://www.uni-hannover.de/en/studium/studienangebot/english-speaking-degree-programmes-at-luh'),
    note: 'Programme names only; the Computer Science master\'s areas were not read.',
    items: [i('Computer Science (M.Sc.)', SE, TH), i('AI-driven Mechatronics and Robotics', AI)],
  },
};

/** Universities with no specialization list, and why. */
export const SWEDEN_GERMANY_CS_GAPS: Record<string, string> = {
  tuberlin: "TU Berlin's programme search loads with a script we could not read, so no specializations are listed. Check its computer science master's pages.",
  tudresden: "We could not read TU Dresden's computer science master's pages, so no specializations are listed.",
};
