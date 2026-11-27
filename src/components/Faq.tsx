import type { ReactNode } from 'react';
import { BANDS } from '../lib/match';
import { DATA_CHECKED } from '../data';

type Item = { q: string; a: ReactNode };

const ADMISSIONS_FAQ: Item[] = [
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

const SITE_FAQ: Item[] = [
  {
    q: 'Is "Yes" a guarantee I will get in?',
    a: "No. The tags only compare your grades with a rough range for each university's selectivity. They are an estimate, not a prediction of admission.",
  },
  {
    q: "Why can't grades alone decide it in Japan?",
    a: "Japanese master's admissions are largely project- and research-based. Most programmes look at your research plan, whether a professor agrees to supervise you, an entrance exam or interview, and English (TOEFL/IELTS) or Japanese (JLPT) scores. Grades are only one part, and many universities never publish a GPA cutoff.",
  },
  {
    q: 'What should I do before applying?',
    a: "Pick a lab whose research matches yours, read the professor's recent papers, and email them with a short research proposal. Many programmes expect this contact before you apply. Check the exact requirements in the programme's application guidelines (募集要項).",
  },
  {
    q: 'How are the Yes / Maybe / No tags worked out?',
    a: (
      <>
        Your grades are converted to a 10-point scale (4-point × 2.5, percentage ÷ 10). Each university is put in one of four selectivity tiers, our own estimate from QS rankings and
        reputation. Then:
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {Object.entries(BANDS).map(([tier, b]) => (
            <li key={tier}>
              {b.label}: <strong>Yes</strong> from {b.yes}, <strong>Maybe</strong> from {b.maybe}, <strong>No</strong> below that.
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    q: 'Where do the fees come from, and are they current?',
    a: `From each university's official fee pages or PDFs, or, for national universities, the government standard that most of them charge. Every figure links to its source. The data was last checked in ${DATA_CHECKED}. Fees change most years and differ between graduate schools, so confirm with the university before you plan your budget.`,
  },
  {
    q: 'What do "first-year fees" include?',
    a: 'Tuition plus any compulsory yearly fees (facilities, registration, insurance) for the first year, not counting the one-time entrance fee. Living costs, health insurance and exam fees are extra.',
  },
  {
    q: 'Where are the reviews?',
    a: "We don't copy student reviews from other sites. Each university has a short summary we wrote ourselves and a link to search for student opinions.",
  },
  {
    q: 'Where do the departments and courses come from?',
    a: "Each university's master's departments in its engineering-related graduate schools come from its official pages, linked on the card. Names are the university's English names or our translations of the Japanese ones. The course categories (Aerospace, Computer Science…) are worked out from those department names, so a search for \"aerospace\" only shows universities that actually have an aerospace department. English-programme flags are less certain: confirm them on the university site.",
  },
  {
    q: 'How does the search work?',
    a: 'Type a university name or nickname ("Todai", "Tokyo Tech"), a course ("aerospace", "computer science", "civil"), a word from a department name ("robotics", "nuclear", "naval"), or a mix like "tokyo aerospace". Every word has to match, and each result shows which departments matched.',
  },
  {
    q: 'I found a mistake. What now?',
    a: 'Use "Report a mistake" on the university’s card. Corrections with a link to an official source are added quickly.',
  },
];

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

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="space-y-5">
      <h2 id="faq-title" className="text-xl font-semibold">
        Frequently asked questions
      </h2>
      <Group title="How Japanese master's admissions work" items={ADMISSIONS_FAQ} />
      <Group title="About this site" items={SITE_FAQ} />
    </section>
  );
}
