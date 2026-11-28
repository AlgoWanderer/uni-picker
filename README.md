# Uni Picker

Compare universities abroad for an engineering master's: fees with their sources, QS 2027 rankings, courses, and a rough fit level (**Strong fit / Good fit / Borderline / Reach**) for your grades. Pick a country at the top: **Japan**, **Ireland**, **Sweden** and **Germany** so far.

- **Search** by university name or nickname ("Todai", "UCD"), by course ("aerospace", "computer science"), by a word in a department or programme name ("robotics", "energy"), or a mix ("tokyo aerospace", "dublin civil"). Each result shows which departments matched.
- **Filter** by course, region or province, university type, first-year budget and (Japan) English-taught options.
- **Enter your grades** as a 10-point CGPA, a 4-point GPA or a percentage.
- **Every fee and ranking links to its source**, with the month it was checked. Figures the sources don't show say "Not found" instead of a guess.
- **Computer science specializations** (software engineering, AI, data science, networks, cybersecurity, systems, graphics/HCI, theory, bioinformatics) read from each university's official pages, with the university's own names shown. Filter by one, or search words like "cybersecurity" or "machine learning".
- **A FAQ per country** on how admissions actually work there.
- **Shortlist and compare:** star universities, compare up to four side by side, and see an estimated total cost in rupees (tuition, living costs, flights and setup; every assumption is editable). Saved in your browser only.
- **Share or print:** copy a link to your list, or print / save as PDF a clean A4 report with fees, rankings, costs, sources and copyright on every page. Open `?report=1&list=...` to see the report on screen.
- **Scholarships and an application checklist** per country, each with the official source and what the page showed.

The tags are an estimate of grade fit only. Japanese master's admissions are mostly project-based (research plan, supervisor, exams, language scores); Irish ones lean more on grades but each programme sets its own rules; Swedish ones rank eligible applicants on grades and relevant courses; German ones check grades and whether your bachelor's matches the programme. The grade ranges are our own estimate, not published by universities.

## Data

Checked November 2026, in `src/data/`.

- **Japan:** 50 universities (33 national, 4 public, 13 private). Fees come from each university's official fee pages or PDFs; national universities that charge the government standard (¥282,000 entrance, ¥535,800 a year) cite that standard. Each university's real master's departments come from official pages.
- **Ireland:** 12 universities (7 universities, 5 technological universities). Fees are for **non-EU** students on full-time taught programmes, in euro, from official fee pages. Where a page was labelled for another academic year, or only an older list could be read, the card says so. Programme lists come from fee schedules and course pages and may be partial.
- **Sweden:** 6 universities (3 universities, 3 technical universities). Fees are for **non-EU** students, in kronor; Swedish universities publish the fee for a whole two-year programme or per semester, so the first-year figure is half the programme fee. Everyone applies through universityadmissions.se and pays one SEK 900 application fee per round. Programme lists are the English-taught engineering and computing master's from each university's pages and may be partial.
- **Germany:** 8 technical universities (all TU9 members). Most charge non-EU students no tuition, only a semester contribution of a few hundred euro; TUM (€6,000 a semester for the engineering master's we checked, rising from winter 2027/28) and the universities in Baden-Württemberg (KIT, Stuttgart: €1,500 a semester) charge tuition. Where the semester contribution was not on a public page (RWTH, TU Berlin) the card says "Not found". Programme lists are mostly the English-taught master's and may be partial.
- **Rankings** are from the QS World University Rankings 2027 (Irish technological universities and Luleå have no QS rank to show). Some come from the university's own announcement, others from news or ranking-table sites; each card links to the one used.
- **Checks:** tests in `src/data/data.test.ts` fail if a figure has no source.

Each country's currency, regions, university types, grade bands and wording live in `src/data/countries.ts`. Adding a country means adding an entry there plus its data files.

Found a mistake? Open an issue with a link to an official source.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173  (add ?country=ireland, ?country=sweden or ?country=germany)
npm test
npm run build
```

Built with React, TypeScript, Vite and Tailwind CSS.

## Author

© 2026 Arnav M. All rights reserved. Built by [Arnav M](https://github.com/AlgoWanderer).
