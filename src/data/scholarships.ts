// Scholarships and fee support for international students, as read from official pages in
// November 2026. Amounts and windows change each year and many 2027 calls are not published yet,
// so each entry says what the page showed and where to confirm.
import type { CountryId, Source } from './types';
import { official } from './sources';

export interface Scholarship {
  id: string;
  country: CountryId;
  name: string;
  body: string;
  amount: string;
  who: string;
  /** Application window, or what we could not find. */
  window: string;
  /** University ids it is specific to, or 'all' for any university in the country. */
  appliesTo: 'all' | string[];
  caveat?: string;
  source: Source;
}

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'mext',
    country: 'japan',
    name: 'Japanese Government (MEXT) Scholarship: research students',
    body: 'Ministry of Education (MEXT), through the Japanese embassy or a university',
    amount: 'About ¥143,000–145,000 a month, tuition paid, and a return flight',
    who: 'Under 35, eligible for admission to a master\'s or doctoral programme at a Japanese graduate school.',
    window: 'Not on the page. Applications go through the embassy recommendation or a university recommendation, and recipients usually arrive in September or October. Ask the Japanese embassy in India or your university for the dates.',
    appliesTo: 'all',
    caveat: 'The monthly amount comes from a table that mixes several programme types, so confirm the master\'s figure with the embassy. Not every university has recommendation places.',
    source: official('Study in Japan: MEXT scholarships', 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/'),
  },
  {
    id: 'jasso-honors',
    country: 'japan',
    name: 'JASSO Honors Scholarship for privately financed international students',
    body: 'JASSO',
    amount: '¥48,000 a month for graduate students',
    who: 'Privately financed students enrolled full-time at a Japanese graduate school, with Japanese at JLPT N2 or an equivalent test (or English at CEFR B2), and a limit on family income and on other allowances.',
    window: 'Not on the page. You apply through your university\'s international students office after enrolling.',
    appliesTo: 'all',
    caveat: 'It is for students already in Japan, so it won\'t help you get there, but it can ease living costs.',
    source: official('JASSO: Monbukagakusho Honors Scholarship', 'https://www.jasso.go.jp/en/ryugaku/scholarship_j/shoreihi/about.html'),
  },
  {
    id: 'jp-tuition-exemption',
    country: 'japan',
    name: 'University tuition exemption (example: University of Tokyo)',
    body: 'The university',
    amount: 'Full or partial reduction of tuition',
    who: 'Graduate students with financial difficulty and strong academic results. Not guaranteed, and you reapply every year.',
    window: 'At the University of Tokyo the second-half 2026 window was 3 August to 6 October. The 2027 dates are not published on the page.',
    appliesTo: ['tokyo'],
    caveat: 'Other national universities run similar schemes with their own rules: check each international students office.',
    source: official('University of Tokyo: tuition exemptions', 'https://www.u-tokyo.ac.jp/en/prospective-students/exemptions.html'),
  },
  {
    id: 'jp-foundations',
    country: 'japan',
    name: 'Private foundation scholarships (example: University of Tokyo list)',
    body: 'About 80 private foundations, applied for through the university or directly',
    amount: 'Not shown on the page',
    who: 'Privately financed international students. The list includes awards aimed at Indian students, such as the JEES T. Banaji Indian Students Scholarship.',
    window: 'Not shown. Each foundation sets its own.',
    appliesTo: ['tokyo'],
    caveat: 'The University of Tokyo\'s list is one example; other universities publish their own lists. Amounts and deadlines are in the PDF on that page.',
    source: official('University of Tokyo: scholarships from private organizations', 'https://www.u-tokyo.ac.jp/en/prospective-students/privateorg.html'),
  },
  {
    id: 'goi-ies',
    country: 'ireland',
    name: 'Government of Ireland International Education Scholarship (GOI-IES)',
    body: 'Government of Ireland, run by the Higher Education Authority',
    amount: 'A full tuition waiver and a €10,000 stipend (as stated on Trinity\'s page)',
    who: 'Non-EEA students on a one-year full-time taught master\'s. Trinity\'s page also requires a country on the eligible list, which we could not read, so check that India is on it.',
    window: 'The 2026/27 round ran from late January to 12 March 2026. The 2027 call has not been announced yet.',
    appliesTo: 'all',
    caveat: 'Only some programmes at each university take part, and the Limerick programmes listed were mostly social-science and public-health courses, not engineering. Check your programme on the HEA page.',
    source: official('Trinity: Government of Ireland scholarship', 'https://www.tcd.ie/study/international/scholarships/postgraduate/goi/'),
  },
  {
    id: 'dcu-eng',
    country: 'ireland',
    name: 'DCU Faculty of Engineering and Computing International Scholarship',
    body: 'Dublin City University',
    amount: '€4,400 off the 2027–28 non-EU tuition',
    who: 'Non-EU applicants with an offer on MEng Mechanical and Manufacturing, MEng Electronic and Computer Engineering, MSc Computing or MSc Electronic and Computer Technology.',
    window: 'Automatic: you are considered when you apply. No separate application or deadline is shown.',
    appliesTo: ['dcu'],
    source: official('DCU: international scholarships for non-EU students 2027-28', 'https://www.dcu.ie/global/dcu-international-scholarships-non-eu-students-2027-28'),
  },
  {
    id: 'ul-merit',
    country: 'ireland',
    name: 'University of Limerick international merit scholarship (Science and Engineering)',
    body: 'University of Limerick',
    amount: '€2,000 a year off tuition',
    who: 'Non-EU students on eligible Science and Engineering programmes.',
    window: 'Automatic once you apply for an eligible programme. The page is for the 2026/27 year; 2027/28 is not shown.',
    appliesTo: ['ul'],
    source: official('University of Limerick: international scholarships', 'https://www.ul.ie/study/postgraduate/international-students/scholarships'),
  },
  {
    id: 'tcd-gx',
    country: 'ireland',
    name: 'Trinity Global Excellence Postgraduate Scholarship',
    body: 'Trinity College Dublin',
    amount: '€2,000 to €5,000 off tuition, depending on region',
    who: 'Non-EU taught master\'s applicants.',
    window: 'Dates differ by region; the 2026/27 cutoffs fell between April and July 2026.',
    appliesTo: ['tcd'],
    caveat: 'Engineering is excluded from this scheme. Trinity\'s engineering scholarships are on a separate page (E3), which we could not read.',
    source: official('Trinity: Global Excellence Postgraduate Scholarship', 'https://www.tcd.ie/study/international/scholarships/postgraduate/gexpg.php'),
  },
];
