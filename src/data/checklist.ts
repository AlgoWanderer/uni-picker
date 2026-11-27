// A practical application checklist per country. It is a general guide to how things usually
// work, built from the FAQ and the official pages linked on each step. Dates differ by university,
// so each step says "usually" and points to where to confirm.
import type { CountryId } from './types';

export interface Step {
  id: string;
  country: CountryId;
  phase: string;
  title: string;
  detail: string;
  link?: { label: string; url: string };
}

export const PHASES: Record<CountryId, string[]> = {
  japan: ['12–18 months before', '9–12 months before', '4–9 months before', 'After you are admitted'],
  ireland: ['12–18 months before', '8–12 months before', '4–8 months before', 'After you get an offer'],
};

export const CHECKLIST: Step[] = [
  // ---------- Japan ----------
  { id: 'jp-1', country: 'japan', phase: '12–18 months before', title: 'Choose a field and shortlist 5–8 universities', detail: 'Use the Explore tab to filter by course and fees, then star your picks. Check that each has a department matching your interest.' },
  { id: 'jp-2', country: 'japan', phase: '12–18 months before', title: 'Find labs and read their recent papers', detail: 'In Japan you are admitted to a lab. Pick two or three labs per university whose research matches yours.' },
  { id: 'jp-3', country: 'japan', phase: '12–18 months before', title: 'Start Japanese (and an English test if needed)', detail: 'Japanese-taught programmes usually ask for JLPT N2 or N1; English-taught ones ask for TOEFL or IELTS. Japanese also matters for daily life and for job hunting.', link: { label: 'Study in Japan (JASSO)', url: 'https://www.studyinjapan.go.jp/en/' } },
  { id: 'jp-4', country: 'japan', phase: '9–12 months before', title: 'Email professors with a short research proposal', detail: 'Many programmes expect a professor\'s informal agreement (内諾) before you apply. Send a specific email, attach your CV and transcript, and follow up once after a couple of weeks.' },
  { id: 'jp-5', country: 'japan', phase: '9–12 months before', title: 'Read each programme\'s application guidelines (募集要項)', detail: 'These set the real dates, documents, exam subjects and fees. Write the deadlines down.' },
  { id: 'jp-6', country: 'japan', phase: '9–12 months before', title: 'Decide on a scholarship route', detail: 'The MEXT scholarship goes through the Japanese embassy or a university recommendation, and the windows are early. Check the Scholarships tab and ask the embassy or university for dates.', link: { label: 'MEXT scholarships on Study in Japan', url: 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/' } },
  { id: 'jp-7', country: 'japan', phase: '4–9 months before', title: 'Gather documents', detail: 'Usually: transcripts and degree certificate (with a grading scale), research plan, CV, recommendation letters, language scores and passport.' },
  { id: 'jp-8', country: 'japan', phase: '4–9 months before', title: 'Apply, then prepare for the exam and interview', detail: 'Exams are usually in your specialty subjects, often with past papers published. Many interviews for international applicants are online.' },
  { id: 'jp-9', country: 'japan', phase: 'After you are admitted', title: 'Get the Certificate of Eligibility and apply for the visa', detail: 'The university usually applies for the Certificate of Eligibility (COE) for you; you then use it for the student visa.' },
  { id: 'jp-10', country: 'japan', phase: 'After you are admitted', title: 'Arrange housing and insurance', detail: 'Ask about the university\'s international dorm first. National Health Insurance is compulsory for students staying more than three months.', link: { label: 'Insurance in Japan (Study in Japan)', url: 'https://www.studyinjapan.go.jp/en/life/insurance/' } },
  { id: 'jp-11', country: 'japan', phase: 'After you are admitted', title: 'Plan your money', detail: 'Use the Shortlist tab\'s cost estimate, then check tuition-exemption schemes at your university once you are enrolled.' },

  // ---------- Ireland ----------
  { id: 'ie-1', country: 'ireland', phase: '12–18 months before', title: 'Shortlist programmes and check entry grades', detail: 'Use the Explore tab and read each programme\'s entry requirements. Most ask for a 2:1 or equivalent. Technological universities can be more flexible.' },
  { id: 'ie-2', country: 'ireland', phase: '12–18 months before', title: 'Work out your total budget', detail: 'Use the Shortlist tab\'s cost estimate: Irish non-EU fees are high and living costs are on top. Dublin rents are the hardest part.' },
  { id: 'ie-3', country: 'ireland', phase: '8–12 months before', title: 'Book an English test if you need one', detail: 'Commonly IELTS around 6.0 to 6.5, or an accepted equivalent. Some universities accept a medium-of-instruction letter; check before you rely on it.', link: { label: 'Education in Ireland', url: 'https://www.educationinireland.com/en/' } },
  { id: 'ie-4', country: 'ireland', phase: '8–12 months before', title: 'Check scholarship windows', detail: 'The government scholarship (GOI-IES) usually runs from about January to March for the following September. DCU and Limerick scholarships are considered automatically when you apply.', link: { label: 'Government of Ireland scholarship (HEA)', url: 'https://hea.ie/policy/internationalisation/goi-ies/' } },
  { id: 'ie-5', country: 'ireland', phase: '4–8 months before', title: 'Gather documents', detail: 'Usually: transcripts and degree certificate, personal statement, CV, one or two references, English score and passport.' },
  { id: 'ie-6', country: 'ireland', phase: '4–8 months before', title: 'Apply early', detail: 'Applications usually open the autumn before and many programmes fill first-come. Some universities use the central Postgraduate Applications Centre (PAC), others their own portal.' },
  { id: 'ie-7', country: 'ireland', phase: 'After you get an offer', title: 'Accept the offer and pay the deposit', detail: 'Many universities ask for a deposit or fees before they issue the letter used for the visa.' },
  { id: 'ie-8', country: 'ireland', phase: 'After you get an offer', title: 'Apply for the study visa', detail: 'Indian students need a study visa. Check the current funds and document requirements on the immigration service site.', link: { label: 'Irish Immigration Service', url: 'https://www.irishimmigration.ie/' } },
  { id: 'ie-9', country: 'ireland', phase: 'After you get an offer', title: 'Book housing early and arrange health insurance', detail: 'Student housing fills fast and private rent is high. Most non-EU students need private medical insurance at registration.', link: { label: 'Student accommodation (Education in Ireland)', url: 'https://www.educationinireland.com/en/plan-your-study-abroad/student-accommodation' } },
  { id: 'ie-10', country: 'ireland', phase: 'After you get an offer', title: 'Register with immigration after you arrive', detail: 'Non-EU students register locally after arriving. Check the current process and fee on the immigration service site.' },
];
