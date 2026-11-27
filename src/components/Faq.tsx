import type { ReactNode } from 'react';
import { BANDS } from '../lib/match';
import { DATA_CHECKED } from '../data';

const FAQ: { q: string; a: ReactNode }[] = [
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
    q: 'Are the logos official?',
    a: 'Logos are each university’s own site icon and belong to them.',
  },
  {
    q: 'I found a mistake. What now?',
    a: 'Use "Report a mistake" on the university’s card. Corrections with a link to an official source are added quickly.',
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="space-y-3">
      <h2 id="faq-title" className="text-xl font-semibold">
        Frequently asked questions
      </h2>
      <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
        {FAQ.map((item) => (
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
    </section>
  );
}
