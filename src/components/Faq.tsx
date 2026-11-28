import type { ReactNode } from 'react';
import { DATA_CHECKED, type Country, type CountryId } from '../data';
import { STRONG_MARGIN } from '../lib/match';
import { GERMANY_ADMISSIONS_FAQ, SWEDEN_ADMISSIONS_FAQ } from './faqSwedenGermany';

type Item = { q: string; a: ReactNode };

const JAPAN_ADMISSIONS_FAQ: Item[] = [
  {
    q: "How is a Japanese master's degree structured?",
    a: (
      <>
        A master&apos;s (修士課程) takes <strong>2 years</strong>. You are admitted to a <em>graduate school</em> (研究科), then a <em>department</em> (専攻), and in practice to a{' '}
        <em>lab</em> (研究室) run by a professor. Most of the degree is research in that lab, plus some coursework, ending in a master&apos;s thesis and defence. Your supervisor and lab
        matter far more than they do in many other countries.
      </>
    ),
  },
  {
    q: 'When do I apply? What does the timeline look like?',
    a: (
      <>
        Most programmes start in <strong>April</strong>; many with English programmes also offer an <strong>October</strong> start. For April entry, applications and exams commonly fall
        between the previous summer and late winter (often one round around August–September and another around January–February), but dates vary a lot. A sensible plan: start
        researching labs 12–18 months ahead, contact professors 6–12 months ahead, and apply 4–8 months ahead. Always check the current application guidelines (募集要項) for exact dates.
      </>
    ),
  },
  {
    q: 'What are the usual ways to get in?',
    a: (
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>General entrance exam:</strong> the standard route, usually a written test in your specialty plus an interview.
        </li>
        <li>
          <strong>International-student selection:</strong> many schools have a separate track for applicants from abroad, often documents plus an online interview, sometimes with no
          written exam.
        </li>
        <li>
          <strong>English-taught programmes:</strong> degree programmes taught entirely in English, often with their own intake and requirements.
        </li>
        <li>
          <strong>Scholarship routes:</strong> for example the Japanese government (MEXT) scholarship, through the embassy or through a university recommendation. Scholarship and
          admission are decided together.
        </li>
        <li>
          <strong>Research student (研究生) first:</strong> a non-degree status of about 6–12 months used to prepare, get to know a lab and then sit the master&apos;s exam. It costs fees
          and does not guarantee admission.
        </li>
      </ul>
    ),
  },
  {
    q: 'What do universities actually look at?',
    a: (
      <>
        Usually a mix of: transcripts and degree certificate, a <strong>research plan or statement</strong>, recommendation letters, a CV, an English score (TOEFL/IELTS) or Japanese
        score (JLPT), a <strong>specialty written exam</strong> (maths, physics, circuits, programming and so on, with past papers often published), and an <strong>interview</strong>. How
        these are weighted differs by university and even by department. Grades are rarely the deciding item on their own.
      </>
    ),
  },
  {
    q: 'Do I need a professor to agree before I apply?',
    a: "At many universities, yes or strongly yes. This informal agreement (内諾, dainō) from a professor to supervise you is often expected, or even required, before you can apply, especially for international applicants. Other departments admit you first and assign a lab after you pass. Check each department's guidelines. Where it applies, it is usually the single biggest factor.",
  },
  {
    q: 'How do I contact a professor?',
    a: "Find labs whose recent papers match what you want to study, then send a short, specific email: who you are, your university and grades in one line, why this lab, a few sentences on your research idea, your CV and transcript attached, and when you plan to apply. Mass-copied emails get ignored. Not everyone replies, so contact several labs and follow up politely once after a couple of weeks.",
  },
  {
    q: 'How is GPA used, then?',
    a: 'Mostly as a screening and supporting document, not a ranking. Some programmes and scholarships state a minimum, some ask for class rank, and many simply read the transcript to see that you have the relevant background. Universities convert foreign grades their own way. This is why our Yes / Maybe / No tags are only a rough estimate.',
  },
  {
    q: 'Do I need to speak Japanese?',
    a: 'Not always. English-taught programmes and many international-student tracks need only English. For programmes taught in Japanese you typically need JLPT N2 or N1. Even in English-friendly labs, daily life, paperwork and part-time work are much easier with some Japanese, and it matters a lot for job hunting in Japan afterwards.',
  },
  {
    q: 'What qualifications do I need to be eligible?',
    a: "Normally a completed bachelor's degree equal to 16 years of schooling; a four-year engineering degree such as a BE/BTech usually qualifies. If you are still studying, you generally apply in your final year and admission is conditional on graduating. A relevant field is expected for engineering programmes. Check the eligibility section of each programme's guidelines.",
  },
  {
    q: 'What does it cost to apply and to study?',
    a: 'Applying usually costs an exam fee (around ¥30,000 at many national universities). National universities then charge a government-standard tuition, which is what each card shows, plus a one-time entrance fee. Private universities set their own, usually higher, fees. Living costs and mandatory national health insurance are extra. Always confirm amounts with the university.',
  },
  {
    q: 'What scholarships and fee waivers exist?',
    a: "The best known is the MEXT (Japanese government) scholarship, which is very competitive and covers tuition plus a monthly stipend. Many universities also run their own scholarships and tuition reduction or exemption schemes (授業料免除), often applied for after you are enrolled and not guaranteed. JASSO also provides some support. Rules and amounts change every year, so check each university's international-student page.",
  },
  {
    q: 'What happens after I get admitted?',
    a: 'You get an admission offer, then the university applies for a Certificate of Eligibility (COE) on your behalf, which you use to apply for a student visa. You then arrange housing (some universities have dorms for international students), insurance and travel. Students can usually work part-time up to 28 hours a week once they get permission, with longer hours allowed in holidays.',
  },
  {
    q: "What if I get rejected, or the timing doesn't work?",
    a: 'Applying to several universities is normal and sensible, and exam dates are often spread out so you can sit more than one. If you miss a round you can apply in the next one, or enter as a research student first. A weak profile can often be strengthened with a project, a publication or internship, a better research plan and an English score, then tried again next year.',
  },
  {
    q: 'Can I trust all of this?',
    a: "This section is a general guide to how things usually work. Rules differ by university, department and year, and change without notice. Treat every statement as something to confirm in the university's own application guidelines (募集要項) and international-student office before you act on it.",
  },
];

const IRELAND_ADMISSIONS_FAQ: Item[] = [
  {
    q: "How does a master's degree work in Ireland?",
    a: (
      <>
        Most engineering master&apos;s here are <strong>taught</strong> programmes (MSc, MEng, ME, MEngSc), usually <strong>one year</strong> full-time, though some run for two. You take
        modules and finish with a project or dissertation. Unlike Japan, you are not admitted to a professor&apos;s lab, and you normally do not need a supervisor to agree before you apply.
        Research master&apos;s and PhDs are different: those do need a supervisor.
      </>
    ),
  },
  {
    q: 'When do I apply?',
    a: 'Most programmes start in September (a few in January). Applications usually open the autumn before, and many programmes fill on a first-come basis, so applying early (the winter and spring before you start) is safer, especially for non-EU students who also need time for a visa. Some universities apply through the central Postgraduate Applications Centre (PAC) and others through their own portal. Always check the closing date of your programme.',
  },
  {
    q: 'What do universities look at?',
    a: "Mainly your degree and grades, plus proof of English (commonly IELTS around 6.0 to 6.5 overall, or an accepted equivalent), a personal statement, a CV and one or two references. Some programmes want relevant modules or projects, and a few interview applicants. Check the entry page of the specific programme, because requirements are set programme by programme.",
  },
  {
    q: 'What grades do I need?',
    a: 'The usual benchmark is a second-class honours, grade 1 (a "2:1") or equivalent, which is roughly 60 to 65% or higher on many Indian scales. Technological universities are often more flexible and some accept a 2:2 (around 50 to 55%). Some programmes with many applicants, such as AI and data science, can ask for more. Universities convert foreign grades their own way, so use the published entry requirement shown on a university\'s card, or ask the admissions office.',
  },
  {
    q: 'How much does it cost, and what about living costs?',
    a: "Non-EU tuition for a full-time engineering master's ranges from about €13,000 at some technological universities to about €30,000 at the biggest universities, against a few thousand euro for EU students. Living costs are on top, and Dublin is the most expensive, with accommodation the hardest part to find. The immigration service also asks for proof you can support yourself, and private medical insurance is needed for most non-EU students. Check the current amounts on the Irish immigration and university pages.",
  },
  {
    q: 'What about the visa and working in Ireland?',
    a: 'Students from India need a study visa, applied for after you have an offer and the university has confirmed your place (many ask for a deposit or fees first). On a student permission you can generally work part-time (up to about 20 hours a week in term, more in the holidays), and master\'s graduates can usually apply for a post-study stay-back period to look for work. Rules change, so confirm the details with the Irish immigration service before you rely on them.',
  },
  {
    q: 'Are there scholarships?',
    a: "Yes, but they are competitive. The Irish government runs the Government of Ireland International Education Scholarship for non-EU students, and several universities have their own awards, for example fee reductions for eligible engineering applicants (some are mentioned on the cards). Dates and amounts change each year, so check each university's scholarships page.",
  },
  {
    q: 'What is the difference between a university and a technological university?',
    a: 'Technological universities (TU Dublin, MTU, TUS, ATU, SETU) were formed from former institutes of technology. Their master\'s degrees sit at the same level as a university\'s, and they tend to be more applied and industry-focused, with lower fees and often more flexible entry grades. They rank lower in global tables (which is why many show no QS rank here), but that says little about the quality of a particular programme.',
  },
  {
    q: 'Do I need to speak any other language?',
    a: 'No. Teaching is in English, so the language requirement is an English test, not Irish. A university may waive the test if your degree was taught in English, but many still ask for a score, so check before you assume.',
  },
  {
    q: 'What if I get rejected, or the programme is full?',
    a: 'Apply to several programmes and universities at once, and apply early because places can fill. If you miss a round you can often take a January start or apply the following year. A conversion or related programme, or a technological university, can be a good fallback with lower grade and fee requirements.',
  },
  {
    q: 'Can I trust all of this?',
    a: "This section is a general guide to how things usually work. Rules, fees and dates differ by university and programme and change from year to year. Treat every statement as something to confirm on the university's own admissions page and with the Irish immigration service before you act on it.",
  },
];

/** Site answers that differ between the countries with named programmes (all but Japan). */
const PROGRAMME_COUNTRY_TEXT: Record<Exclude<CountryId, 'japan'>, { tags: string; fees: string; firstYear: string; programmes: string; search: string }> = {
  ireland: {
    tags: "Better than for Japan, because Irish taught master's lean more on grades, but still rough. Each programme sets its own entry rules, popular programmes can ask for more, and your English score, background and personal statement matter too. Where a university publishes a minimum, we show it on its card.",
    fees: `From each university's official fee page or fee schedule, for non-EU students on full-time taught programmes. Every figure links to its source, and where a page was labelled for a different academic year (some already show 2027/28), or we could only read an older list, the card says so. The data was last checked in ${DATA_CHECKED}. Fees differ by programme and change every year, so confirm the row for your course.`,
    firstYear: 'Annual tuition plus any compulsory yearly levy the fee table includes (the card says which). The application fee, where we found one, is shown separately. Living costs, health insurance and visa costs are extra.',
    programmes: "Irish universities have named programmes rather than departments. We list the engineering and computing master's we could read on each university's fee schedule or course pages, linked on the card, so a list may be partial. The course categories (Aerospace, Computer Science…) are worked out from those programme names. Where we couldn't read a list, the card says the courses are approximate.",
    search: 'Type a university name or nickname ("UCD", "Trinity"), a course ("aerospace", "computer science", "civil"), a word from a programme name ("robotics", "energy", "biomedical"), or a mix like "dublin civil". Every word has to match, and each result shows which programmes matched.',
  },
  sweden: {
    tags: 'Rough. Swedish universities rank eligible applicants mainly on grades and relevant courses, so grades matter, but missing a specific course requirement rules you out whatever your grades, and popular programmes fill with very strong applicants. Where a university publishes a requirement, we show it on its card.',
    fees: `From each university's official fee or programme page, for non-EU students. Swedish universities publish the fee for the whole two-year programme or per semester; we show half the programme fee as the first-year figure, and the card says which programmes and intake it is for. The data was last checked in ${DATA_CHECKED}. Fees differ by programme, so confirm yours.`,
    firstYear: 'Half the two-year tuition fee (tuition is the same each year and paid per semester). The SEK 900 application fee is shown separately; it is paid once per application round, however many programmes you apply to. Living costs, the residence permit and insurance are extra.',
    programmes: "Swedish universities have named programmes rather than departments. We list the English-taught engineering and computing master's we could read on each university's programme pages, linked on the card, so a list may be partial. The course categories (Aerospace, Computer Science…) are worked out from those programme names.",
    search: 'Type a university name or nickname ("KTH", "Chalmers"), a course ("aerospace", "computer science", "civil"), a word from a programme name ("robotics", "energy", "embedded"), or a mix like "stockholm machine". Every word has to match, and each result shows which programmes matched.',
  },
  germany: {
    tags: "Rough. German universities look closely at grades, converted to the German scale, but also at whether your bachelor's matches the programme, and some add tests or interviews. Where a university publishes a requirement, we show it on its card.",
    fees: `From each university's official fee, semester-contribution or programme page. Most charge non-EU students no tuition, only a semester contribution; TUM and the universities in Baden-Württemberg charge tuition too. Where a page only showed another semester, or did not show the contribution at all, the card says so. The data was last checked in ${DATA_CHECKED}. Contributions change every semester.`,
    firstYear: 'Two semesters of tuition (where charged) plus two semester contributions (student services, student union, and usually a transport ticket). The application fee, where we found one, is shown separately; uni-assist charges €75 for the first programme. Living costs, health insurance and the blocked account for the visa are extra.',
    programmes: "German universities have named programmes rather than departments. We list the engineering and computing master's we could read on each university's programme pages, linked on the card, so a list may be partial; many lists cover only the English-taught programmes, and the language is shown where a list mixes both. The course categories (Aerospace, Computer Science…) are worked out from those programme names.",
    search: 'Type a university name or nickname ("TUM", "RWTH", "KIT"), a course ("aerospace", "computer science", "civil"), a word from a programme name ("automotive", "robotics", "embedded"), or a mix like "munich informatics". Every word has to match, and each result shows which programmes matched.',
  },
};

const ADMISSIONS_FAQ: Record<CountryId, Item[]> = {
  japan: JAPAN_ADMISSIONS_FAQ,
  ireland: IRELAND_ADMISSIONS_FAQ,
  sweden: SWEDEN_ADMISSIONS_FAQ,
  germany: GERMANY_ADMISSIONS_FAQ,
};

function siteFaq(country: Country): Item[] {
  const isJapan = country.id === 'japan';
  const other = country.id === 'japan' ? null : PROGRAMME_COUNTRY_TEXT[country.id];
  return [
    {
      q: 'Is a "Strong fit" a guarantee I will get in?',
      a: "No. The tags only compare your grades with a rough range for each university's selectivity. They are an estimate, not a prediction of admission.",
    },
    ...(isJapan
      ? [
          {
            q: "Why can't grades alone decide it in Japan?",
            a: "Japanese master's admissions are largely project- and research-based. Most programmes look at your research plan, whether a professor agrees to supervise you, an entrance exam or interview, and English (TOEFL/IELTS) or Japanese (JLPT) scores. Grades are only one part, and many universities never publish a GPA cutoff.",
          },
          {
            q: 'What should I do before applying?',
            a: "Pick a lab whose research matches yours, read the professor's recent papers, and email them with a short research proposal. Many programmes expect this contact before you apply. Check the exact requirements in the programme's application guidelines (募集要項).",
          },
        ]
      : [
          {
            q: `How reliable are the tags for ${country.name}?`,
            a: other!.tags,
          },
        ]),
    {
      q: 'How are the fit levels worked out?',
      a: (
        <>
          Your grades are converted to a 10-point scale (4-point × 2.5, percentage ÷ 10). Each university is put in one of four selectivity tiers, our own estimate from rankings and
          reputation. Then:
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {Object.entries(country.bands).map(([tier, b]) => (
              <li key={tier}>
                {b.label}: <strong>Strong fit</strong> from {b.yes + STRONG_MARGIN}, <strong>Good fit</strong> from {b.yes}, <strong>Borderline</strong> from {b.maybe}, <strong>Reach</strong> below that.
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      q: 'Where do the fees come from, and are they current?',
      a: isJapan
        ? `From each university's official fee pages or PDFs, or, for national universities, the government standard that most of them charge. Every figure links to its source. The data was last checked in ${DATA_CHECKED}. Fees change most years and differ between graduate schools, so confirm with the university before you plan your budget.`
        : other!.fees,
    },
    {
      q: 'What do "first-year fees" include?',
      a: isJapan
        ? 'Tuition plus any compulsory yearly fees (facilities, registration, insurance) for the first year, not counting the one-time entrance fee. Living costs, health insurance and exam fees are extra.'
        : other!.firstYear,
    },
    {
      q: 'Where are the reviews?',
      a: "We don't copy student reviews from other sites. Each university has a short summary we wrote ourselves and a link to search for student opinions.",
    },
    {
      q: isJapan ? 'Where do the departments and courses come from?' : 'Where do the programmes and courses come from?',
      a: isJapan
        ? "Each university's master's departments in its engineering-related graduate schools come from its official pages, linked on the card. Names are the university's English names or our translations of the Japanese ones. The course categories (Aerospace, Computer Science…) are worked out from those department names, so a search for \"aerospace\" only shows universities that actually have an aerospace department. English-programme flags are less certain: confirm them on the university site."
        : other!.programmes,
    },
    {
      q: 'How are the computer science specializations worked out?',
      a: "Computer science is too broad on its own, so for each university we read its official pages for research fields, laboratory themes, courses, majors or programmes in computing and mapped each name to one of nine categories (software engineering, AI and machine learning, data science, networks and distributed systems, cybersecurity, systems and architecture, graphics/vision/HCI, theory and algorithms, bioinformatics and health informatics). The card shows the university's own names under each category, so you can judge the match yourself. Detail varies: some universities list laboratories, others only department names (marked partial), and a few pages could not be read at all. When you filter by a specialization, universities with no readable data are left out and the page says how many.",
    },
    {
      q: 'How does the search work?',
      a: isJapan
        ? 'Type a university name or nickname ("Todai", "Tokyo Tech"), a course ("aerospace", "computer science", "civil"), a word from a department name ("robotics", "nuclear", "naval"), or a mix like "tokyo aerospace". Every word has to match, and each result shows which departments matched.'
        : other!.search,
    },
    {
      q: 'I found a mistake. What now?',
      a: 'Use "Report a mistake" on the university’s card. Corrections with a link to an official source are added quickly.',
    },
  ];
}

function Group({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">{title}</h3>
      <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
        {items.map((item) => (
          <details key={item.q} className="group px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {item.q}
              <span className="text-stone-400 transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <div className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{item.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function Faq({ country }: { country: Country }) {
  return (
    <section aria-labelledby="faq-title" className="space-y-5">
      <h2 id="faq-title" className="text-xl font-semibold">
        Frequently asked questions
      </h2>
      <Group title={`How ${country.adjective} master's admissions work`} items={ADMISSIONS_FAQ[country.id]} />
      <Group title="About this site" items={siteFaq(country)} />
    </section>
  );
}
