// How master's admissions work in Sweden and Germany: a general guide written by us from the
// official pages linked on the university cards, scholarships and checklist. Rules change, so every
// answer says what to confirm.
export type FaqItem = { q: string; a: string };

export const SWEDEN_ADMISSIONS_FAQ: FaqItem[] = [
  {
    q: "How does a master's degree work in Sweden?",
    a: "Most engineering master's are two-year taught programmes (120 credits, written hp or ECTS), taught in English, with courses in the first year and a half and a degree project (thesis) at the end, often done with a company. You are admitted to a programme, not to a professor's lab, and you do not need a supervisor before you apply.",
  },
  {
    q: 'How and when do I apply?',
    a: 'Almost every programme uses one national website, universityadmissions.se. In one application you rank up to four programmes, at the same or different universities, and pay one SEK 900 fee. The round for an autumn start opens in mid-October and closes in mid-January (16 October 2026 to 15 January 2027 for autumn 2027), and you upload your documents in the same period. Results come in the spring.',
  },
  {
    q: 'How do universities choose students?',
    a: "First you must be eligible: a bachelor's degree, English 6 (for example IELTS 6.5) and the programme's specific requirements, such as a set number of credits in maths or programming. Eligible applicants are then ranked, usually on their grades and the relevance of their courses, sometimes with a motivation letter or CV. Missing a specific requirement makes you ineligible however good your grades are, so check those first.",
  },
  {
    q: 'What grades do I need?',
    a: "Universities rarely publish a minimum. They compare applicants, so popular programmes at KTH, Chalmers and Lund fill with strong grades while others are easier to get into. Some scholarships do name a bar: LiU's asks for 75% or above for Indian degrees. Treat the fit tags as a rough guide and look at the published requirements on each card.",
  },
  {
    q: 'How much does it cost?',
    a: "Non-EU students pay tuition, usually about SEK 140,000 to SEK 195,000 a year for engineering (about SEK 280,000 to SEK 385,000 for a two-year programme), paid each semester before it starts. For the residence permit you must also show at least SEK 10,656 a month for living costs (for 2026 applications). EU students pay nothing.",
  },
  {
    q: 'What about the residence permit and working?',
    a: 'After you are admitted and have paid the first instalment, you apply online to the Swedish Migration Agency for a residence permit for studies (SEK 1,500 for adults), showing your admission, payment and funds. Students may generally work alongside their studies, and graduates can usually apply to stay to look for work. Rules change, so confirm with the Migration Agency.',
  },
  {
    q: 'Are there scholarships?',
    a: 'Yes. Most universities have tuition scholarships for fee-paying students, from a share of the fee (LiU usually 50%) to the whole fee (KTH, Uppsala), and they usually need that university as your first choice. KTH also has one India scholarship with a living allowance. The Swedish Institute\'s scholarships for global professionals cover tuition and living costs for some countries; check whether India is eligible. See the Scholarships tab.',
  },
  {
    q: 'Do I need to speak Swedish?',
    a: "No for English-taught programmes, which is almost every international master's. Some 300-credit engineering programmes (civilingenjör) are taught in Swedish and are not for international applicants. Learning some Swedish helps with daily life and jobs.",
  },
  {
    q: 'Can I trust all of this?',
    a: "This section is a general guide. Fees, rules and dates change each year and differ by programme. Confirm every statement on universityadmissions.se, the university's own pages and the Migration Agency before you act on it.",
  },
];

export const GERMANY_ADMISSIONS_FAQ: FaqItem[] = [
  {
    q: "How does a master's degree work in Germany?",
    a: "Most master's (M.Sc.) take two years (four semesters, 120 ECTS) and end with a thesis. They start in October (winter semester) and some also in April. You are admitted to a programme, not to a lab, and a supervisor is not needed before you apply. Many programmes, including some of the best known, are taught in German, so check the language of each one.",
  },
  {
    q: 'How and when do I apply?',
    a: "Each university runs its own admissions. Some take applications through uni-assist (€75 for the first programme in a semester, €30 for each further one), others through their own portal, and some charge no fee. Deadlines differ a lot, from winter (Stuttgart's Computer Science: 15 November to 15 January) to spring or summer for a winter start. Indian applicants also need an APS certificate first, which takes time.",
  },
  {
    q: 'How do universities choose students?',
    a: "Most check two things: that your bachelor's matches the programme (enough credits in the right subjects) and your grade, converted to the German scale. Some add an aptitude assessment (TUM), an interview, a motivation letter, a GRE or a language score. A strong grade in an unrelated bachelor's can still be rejected, so read the subject requirements carefully.",
  },
  {
    q: 'What grades do I need?',
    a: 'Few universities publish a cut-off, and it differs by programme and year. The best-known technical universities (TUM, RWTH, KIT) are competitive for Indian applicants, while others are less so. Treat the fit tags as a rough guide, and look at each programme\'s own rules.',
  },
  {
    q: 'Is it really free?',
    a: "At most public universities there is no tuition, even for non-EU students: you pay a semester contribution of a few hundred euro (student services, student union and usually a public-transport ticket). There are exceptions: TUM charges non-EU master's students €4,000 to €6,000 a semester (rising for winter 2027/28), and universities in Baden-Württemberg, such as KIT and Stuttgart, charge €1,500 a semester. Living costs are the main expense: DAAD India suggests about €1,150 a month.",
  },
  {
    q: 'What about the visa and working?',
    a: "You apply for a student visa at the German mission in India after you are admitted, and you must prove you can pay for your first year, usually with a blocked account (Sperrkonto). Check the current amount with the Federal Foreign Office. Students can generally work part-time, and graduates can usually stay to look for work. Rules change, so confirm with the German mission before you rely on them.",
  },
  {
    q: 'Are there scholarships?',
    a: 'Some. DAAD EPOS scholarships pay €992 a month on selected development-related programmes, but need two years of work experience. The Deutschlandstipendium (€300 a month) is awarded by each university on merit. TUM has merit-based waivers of its tuition. See the Scholarships tab.',
  },
  {
    q: 'Do I need to speak German?',
    a: "Not for English-taught programmes, but many master's are taught in German and ask for C1. Even on an English programme, German helps a lot with daily life, part-time work and jobs after you graduate.",
  },
  {
    q: 'Can I trust all of this?',
    a: "This section is a general guide. Fees, deadlines and rules differ by university and programme and change every semester. Confirm every statement on the university's own pages, uni-assist and the German mission in India before you act on it.",
  },
];
