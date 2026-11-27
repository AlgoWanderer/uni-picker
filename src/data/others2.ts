// More public and private universities with engineering graduate schools, added November 2026.
import type { Course, University } from './types';
import { official } from './sources';

const BROAD: Course[] = ['Computer Science', 'Electrical & Electronic', 'Mechanical', 'Civil & Architecture', 'Chemical', 'Materials', 'Bio & Biomedical'];

export const OTHERS_2: University[] = [
  {
    id: 'aizu', name: 'University of Aizu', nameJa: '会津大学', aliases: ['UoA', 'Aizu'], city: 'Aizuwakamatsu, Fukushima', prefecture: 'Fukushima', region: 'Tohoku',
    type: 'public', website: 'https://u-aizu.ac.jp/en/', domain: 'u-aizu.ac.jp', qs: null, tier: 4,
    fees: {
      admission: 282000, firstYear: 520800, basis: "Computer Science and Engineering master's, 2026 fees (2027 application guide)",
      note: 'Paid in two instalments of ¥260,400. Fees for 2027 entrants may change.',
      source: official("University of Aizu: 2027 master's application guide", 'https://u-aizu.ac.jp/files/admissions/2027_m_in_j.pdf'),
    },
    courses: ['Computer Science'], englishPrograms: true,
    knownFor: "Japan's first university dedicated to computer science; graduate classes are taught mainly in English.",
  },
  {
    id: 'kochi-tech', name: 'Kochi University of Technology', nameJa: '高知工科大学', aliases: ['KUT', 'Kochi Tech'], city: 'Kami, Kochi', prefecture: 'Kochi', region: 'Shikoku',
    type: 'public', website: 'https://www.kochi-tech.ac.jp/english/', domain: 'kochi-tech.ac.jp', qs: null, tier: 4,
    fees: {
      admission: 300000, firstYear: 535800, basis: "Graduate School of Engineering master's, 2027 entrants",
      note: 'Kochi residents pay a ¥150,000 entrance fee.',
      source: official("Kochi University of Technology: 2027 master's application guide", 'https://www.kochi-tech.ac.jp/admission/img/R9haru_8.pdf'),
    },
    courses: ['Computer Science', 'Electrical & Electronic', 'Mechanical', 'Civil & Architecture', 'Chemical', 'Aerospace', 'Bio & Biomedical'], englishPrograms: true,
    knownFor: 'Public technology university in Kochi, Shikoku, with master’s courses from aerospace to informatics.',
  },
  {
    id: 'meiji', name: 'Meiji University', nameJa: '明治大学', aliases: ['Meidai'], city: 'Kawasaki, Kanagawa (Ikuta campus)', prefecture: 'Kanagawa', region: 'Kanto',
    type: 'private', website: 'https://www.meiji.ac.jp/cip/english/', domain: 'meiji.ac.jp', qs: null, tier: 3,
    fees: {
      admission: 200000, firstYear: 973000, basis: "Graduate School of Science and Technology, 2027 master's entrants",
      note: '¥760,000 tuition, ¥140,000 education fee, ¥70,000 lab fee and ¥3,000 health fee. Meiji graduates pay half the entrance fee.',
      source: official("Meiji University: 2027 graduate fees", 'https://www.meiji.ac.jp/suito/mkmht000002b7evj-att/2027daigakuin.pdf'),
    },
    courses: BROAD, englishPrograms: true,
    knownFor: 'Large private university; science and technology is on the Ikuta campus in Kawasaki.',
  },
  {
    id: 'chuo', name: 'Chuo University', nameJa: '中央大学', aliases: ['Chudai'], city: 'Bunkyo, Tokyo (Korakuen campus)', prefecture: 'Tokyo', region: 'Kanto',
    type: 'private', website: 'https://www.chuo-u.ac.jp/english/', domain: 'chuo-u.ac.jp', qs: null, tier: 3,
    fees: {
      admission: 240000, firstYear: 1065700, basis: "Graduate School of Science and Engineering, 2027 master's entrants",
      note: '¥806,800 tuition, ¥75,200 lab fee and ¥183,700 facilities fee.',
      source: official('Chuo University: graduate fees for 2027 entrants', 'https://www.chuo-u.ac.jp/academics/fees/admission/gschool_new_student/'),
    },
    courses: BROAD, englishPrograms: null,
    knownFor: 'Private university whose science and engineering faculty is at Korakuen in central Tokyo.',
  },
  {
    id: 'hosei', name: 'Hosei University', nameJa: '法政大学', aliases: ['Hosei'], city: 'Koganei, Tokyo', prefecture: 'Tokyo', region: 'Kanto',
    type: 'private', website: 'https://www.hosei.ac.jp/english/', domain: 'hosei.ac.jp', qs: null, tier: 4,
    fees: {
      admission: 200000, firstYear: 970000, basis: "Graduate School of Science and Engineering, spring 2026 master's entrants",
      note: '¥770,000 tuition, ¥100,000 lab fee and ¥100,000 education fee. Hosei graduates skip the entrance fee. The English-based IIST courses cost ¥1,060,000 a year.',
      source: official("Hosei University: 2026 master's fees", 'https://www.hosei.ac.jp/application/files/1717/8176/6076/HP2026.pdf'),
    },
    courses: BROAD, englishPrograms: true,
    knownFor: 'Private university in Tokyo; science and engineering is on the Koganei campus, with English-based IIST courses.',
  },
  {
    id: 'kansai', name: 'Kansai University', nameJa: '関西大学', aliases: ['Kandai'], city: 'Suita, Osaka', prefecture: 'Osaka', region: 'Kansai',
    type: 'private', website: 'https://www.kansai-u.ac.jp/English/', domain: 'kansai-u.ac.jp', qs: null, tier: 4,
    fees: {
      admission: 130000, firstYear: 1139000, basis: "Graduate School of Science and Engineering, 2026 master's entrants (2-year course)",
      note: '¥569,500 tuition per semester, plus a ¥10,000 alumni fee at entry and ¥20,000 in year 2. Kansai graduates do not pay the entrance fee.',
      source: official('Kansai University: graduate fees 2026', 'https://kansaigradsch.kansai-u.ac.jp/assets/tuition.pdf'),
    },
    courses: BROAD, englishPrograms: null,
    knownFor: 'One of the largest private universities in the Kansai region, with a science and engineering faculty in Suita.',
  },
  {
    id: 'kindai', name: 'Kindai University', nameJa: '近畿大学', aliases: ['Kinki University'], city: 'Higashiosaka, Osaka', prefecture: 'Osaka', region: 'Kansai',
    type: 'private', website: 'https://www.kindai.ac.jp/english/', domain: 'kindai.ac.jp', qs: null, tier: 4,
    fees: {
      admission: 200000, firstYear: 950000, basis: "Graduate School of Science and Engineering, master's tuition (2026 fee schedule)",
      note: 'Tuition only: year 2 is ¥1,000,000, and student health and alumni fees are extra. Kindai graduates pay a ¥100,000 entrance fee.',
      source: official('Kindai University: 2026 graduate fees', 'https://www.kindai.ac.jp/files/campus-life/tuition-scholarships/tuition/kindai-g_gakuhi2026.pdf'),
    },
    courses: BROAD, englishPrograms: null,
    knownFor: 'Large private university based in Osaka, with engineering campuses across western Japan.',
  },
  {
    id: 'toyota-ti', name: 'Toyota Technological Institute', nameJa: '豊田工業大学', aliases: ['TTI', 'Toyota Tech'], city: 'Nagoya, Aichi', prefecture: 'Aichi', region: 'Chubu',
    type: 'private', website: 'https://www.toyota-ti.ac.jp/english/', domain: 'toyota-ti.ac.jp', qs: null, tier: 3,
    fees: {
      admission: 260000, firstYear: 800000, basis: "Graduate School of Engineering master's (fees as of April 2026)",
      note: '¥700,000 tuition plus a ¥100,000 education and environment fee. About ¥21,000 of insurance for two years is paid at entry.',
      source: official('Toyota Technological Institute: fees', 'https://www.toyota-ti.ac.jp/student/expense/payment.html'),
    },
    courses: ['Computer Science', 'Electrical & Electronic', 'Mechanical', 'Materials'], englishPrograms: null,
    knownFor: 'Small engineering university founded by Toyota, with fees well below most private universities.',
  },
];
