// More national universities with strong engineering schools, added November 2026.
import type { Course, University } from './types';
import { NATIONAL_STANDARD, STANDARD_NOTE, official } from './sources';

const ALL: Course[] = ['Computer Science', 'Electrical & Electronic', 'Mechanical', 'Civil & Architecture', 'Chemical', 'Materials', 'Aerospace', 'Bio & Biomedical'];
const BROAD = ALL.filter((c) => c !== 'Aerospace');

const standard = (note = STANDARD_NOTE) => ({ admission: 282000, firstYear: 535800, basis: "Master's programmes, 2026 entrants", note, source: NATIONAL_STANDARD });

type Base = Omit<University, 'type' | 'qs' | 'fees'> & { fees?: University['fees'] };
const national = (u: Base): University => ({ type: 'national', qs: null, fees: standard(), ...u });

export const NATIONAL_2: University[] = [
  national({
    id: 'chiba', name: 'Chiba University', nameJa: '千葉大学', aliases: ['Chibadai'], city: 'Chiba', prefecture: 'Chiba', region: 'Kanto',
    website: 'https://www.chiba-u.ac.jp/e/', domain: 'chiba-u.ac.jp', tier: 3, courses: BROAD, englishPrograms: true,
    fees: {
      admission: 282000, firstYear: 642960, basis: "Master's courses, FY2026",
      note: 'Chiba charges more than the national standard of ¥535,800 for undergraduate and graduate students.',
      source: official('Chiba University: notice on tuition and admission fees in FY2026', 'https://www.chiba-u.jp/students/files/pdf/payment_R8_3.pdf'),
    },
    knownFor: 'Large national university next to Tokyo, known for design, architecture and imaging engineering.',
  }),
  national({
    id: 'kanazawa', name: 'Kanazawa University', nameJa: '金沢大学', aliases: ['Kanadai'], city: 'Kanazawa, Ishikawa', prefecture: 'Ishikawa', region: 'Chubu',
    website: 'https://www.kanazawa-u.ac.jp/en/', domain: 'kanazawa-u.ac.jp', tier: 3, courses: BROAD, englishPrograms: true,
    knownFor: 'Major national university on the Sea of Japan coast with a broad science and engineering school.',
  }),
  national({
    id: 'okayama', name: 'Okayama University', nameJa: '岡山大学', aliases: ['Okadai'], city: 'Okayama', prefecture: 'Okayama', region: 'Chugoku',
    website: 'https://www.okayama-u.ac.jp/index_e.html', domain: 'okayama-u.ac.jp', tier: 3, courses: BROAD, englishPrograms: true,
    knownFor: 'Comprehensive national university in western Japan with a combined natural science and technology graduate school.',
  }),
  national({
    id: 'kumamoto', name: 'Kumamoto University', nameJa: '熊本大学', aliases: ['Kumadai'], city: 'Kumamoto', prefecture: 'Kumamoto', region: 'Kyushu',
    website: 'https://www.kumamoto-u.ac.jp/', domain: 'kumamoto-u.ac.jp', tier: 3, courses: BROAD, englishPrograms: true,
    fees: standard('Kumamoto has announced a tuition rise from 2027, so check the figure for later intakes.'),
    knownFor: "Kyushu national university with strong engineering, close to Japan's growing semiconductor industry.",
  }),
  national({
    id: 'niigata', name: 'Niigata University', nameJa: '新潟大学', aliases: ['Niidai'], city: 'Niigata', prefecture: 'Niigata', region: 'Chubu',
    website: 'https://www.niigata-u.ac.jp/en/', domain: 'niigata-u.ac.jp', tier: 4, courses: BROAD, englishPrograms: true,
    knownFor: 'Large national university on the Sea of Japan coast with a broad science and technology programme.',
  }),
  national({
    id: 'shinshu', name: 'Shinshu University', nameJa: '信州大学', aliases: ['Shinshu'], city: 'Nagano', prefecture: 'Nagano', region: 'Chubu',
    website: 'https://www.shinshu-u.ac.jp/english/', domain: 'shinshu-u.ac.jp', tier: 4, courses: BROAD, englishPrograms: true,
    knownFor: 'Mountain-region national university; engineering is in Nagano city and textile science in Ueda.',
  }),
  national({
    id: 'gifu', name: 'Gifu University', nameJa: '岐阜大学', aliases: ['Gifudai'], city: 'Gifu', prefecture: 'Gifu', region: 'Chubu',
    website: 'https://www.gifu-u.ac.jp/en/', domain: 'gifu-u.ac.jp', tier: 4, courses: BROAD, englishPrograms: true,
    knownFor: 'National university in central Japan, close to the Nagoya manufacturing region.',
  }),
  national({
    id: 'gunma', name: 'Gunma University', nameJa: '群馬大学', aliases: ['Gundai'], city: 'Kiryu, Gunma', prefecture: 'Gunma', region: 'Kanto',
    website: 'https://www.gunma-u.ac.jp/english/', domain: 'gunma-u.ac.jp', tier: 4, courses: BROAD, englishPrograms: null,
    knownFor: 'National university whose science and technology faculty is in Kiryu, a historic textile town.',
  }),
  national({
    id: 'saitama', name: 'Saitama University', nameJa: '埼玉大学', aliases: ['Saidai'], city: 'Saitama', prefecture: 'Saitama', region: 'Kanto',
    website: 'https://en.saitama-u.ac.jp/', domain: 'saitama-u.ac.jp', tier: 4, courses: BROAD, englishPrograms: true,
    fees: {
      admission: 282000, firstYear: 535800, basis: "Graduate school, April and October 2026 entrants",
      note: 'Rises to ¥642,960 for students entering from April 2027.',
      source: official('Saitama University: fees', 'https://www.saitama-u.ac.jp/entrance/fee/'),
    },
    knownFor: 'National university just north of Tokyo with a science and engineering graduate school.',
  }),
  national({
    id: 'shizuoka', name: 'Shizuoka University', nameJa: '静岡大学', aliases: ['Shizudai'], city: 'Hamamatsu, Shizuoka', prefecture: 'Shizuoka', region: 'Chubu',
    website: 'https://www.shizuoka.ac.jp/english/', domain: 'shizuoka.ac.jp', tier: 4,
    courses: ['Computer Science', 'Electrical & Electronic', 'Mechanical', 'Chemical', 'Materials', 'Bio & Biomedical'], englishPrograms: true,
    knownFor: 'Engineering and informatics are in Hamamatsu, a centre for cars, motorcycles and musical instruments.',
  }),
  national({
    id: 'nitech', name: 'Nagoya Institute of Technology', nameJa: '名古屋工業大学', aliases: ['NITech', 'Meikodai'], city: 'Nagoya, Aichi', prefecture: 'Aichi', region: 'Chubu',
    website: 'https://www.nitech.ac.jp/eng/', domain: 'nitech.ac.jp', tier: 3, courses: BROAD, englishPrograms: true,
    fees: {
      admission: 282000, firstYear: 535800, basis: "Master's programmes, 2026 entrants",
      note: 'Rises to ¥642,960 for master’s students entering from 2027 (undergraduates from 2026).',
      source: official('Nagoya Institute of Technology: fees', 'https://www.nitech.ac.jp/intro/release/edu/fee.html'),
    },
    knownFor: "One of Japan's largest national technology universities, in central Nagoya.",
  }),
  national({
    id: 'kyutech', name: 'Kyushu Institute of Technology', nameJa: '九州工業大学', aliases: ['Kyutech', 'Kyukodai'], city: 'Kitakyushu, Fukuoka', prefecture: 'Fukuoka', region: 'Kyushu',
    website: 'https://www.kyutech.ac.jp/english/', domain: 'kyutech.ac.jp', tier: 3, courses: ALL, englishPrograms: true,
    knownFor: 'National technology university known for space engineering and small-satellite projects.',
  }),
  national({
    id: 'uec', name: 'University of Electro-Communications', nameJa: '電気通信大学', aliases: ['UEC', 'Dentsudai'], city: 'Chofu, Tokyo', prefecture: 'Tokyo', region: 'Kanto',
    website: 'https://www.uec.ac.jp/eng/', domain: 'uec.ac.jp', tier: 3, courses: ['Computer Science', 'Electrical & Electronic', 'Mechanical'], englishPrograms: true,
    fees: {
      admission: 282000, firstYear: 535800, basis: "Master's programmes, 2026 entrants",
      note: 'UEC raised undergraduate tuition from 2026; the rise for master’s students applies from April 2030.',
      source: official('University of Electro-Communications: fees', 'https://www.uec.ac.jp/campus/fee/'),
    },
    knownFor: 'National university in western Tokyo focused on information, communication and computer engineering.',
  }),
  national({
    id: 'kit', name: 'Kyoto Institute of Technology', nameJa: '京都工芸繊維大学', aliases: ['KIT', 'Kogeisen'], city: 'Kyoto', prefecture: 'Kyoto', region: 'Kansai',
    website: 'https://www.kit.ac.jp/en/', domain: 'kit.ac.jp', tier: 4, courses: BROAD, englishPrograms: true,
    knownFor: 'Kyoto technology university known for architecture, design and textile science.',
  }),
  national({
    id: 'nagaoka', name: 'Nagaoka University of Technology', nameJa: '長岡技術科学大学', aliases: ['NUT', 'Nagaoka Gidai'], city: 'Nagaoka, Niigata', prefecture: 'Niigata', region: 'Chubu',
    website: 'https://www.nagaokaut.ac.jp/e/', domain: 'nagaokaut.ac.jp', tier: 4, courses: BROAD, englishPrograms: true,
    knownFor: 'Engineering university built around technical-college (kosen) graduates and long industry internships.',
  }),
  national({
    id: 'muroran', name: 'Muroran Institute of Technology', nameJa: '室蘭工業大学', aliases: ['Muroran Tech', 'Murokodai'], city: 'Muroran, Hokkaido', prefecture: 'Hokkaido', region: 'Hokkaido',
    website: 'https://www.muroran-it.ac.jp/en/', domain: 'muroran-it.ac.jp', tier: 4, courses: ALL, englishPrograms: null,
    knownFor: 'Hokkaido technology university with an aerospace systems programme.',
  }),
  national({
    id: 'yamaguchi', name: 'Yamaguchi University', nameJa: '山口大学', aliases: ['Yamadai'], city: 'Ube, Yamaguchi', prefecture: 'Yamaguchi', region: 'Chugoku',
    website: 'https://www.yamaguchi-u.ac.jp/english/', domain: 'yamaguchi-u.ac.jp', tier: 4, courses: BROAD, englishPrograms: null,
    fees: {
      admission: 282000, firstYear: 535800, basis: "Master's programmes, 2026 entrants",
      note: 'Rises to ¥642,960 for master’s students entering from April 2027. The entrance fee is not being revised; ¥282,000 is the national standard.',
      source: official('Yamaguchi University: tuition revision notice', 'https://www.yamaguchi-u.ac.jp/news/45112/index.html'),
    },
    knownFor: 'National university in western Honshu; engineering is on the Ube campus.',
  }),
];
