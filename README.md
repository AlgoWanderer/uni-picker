# Japan University Picker

Compare Japanese universities for an engineering master's: fees with their sources, QS 2027 rankings, engineering courses, and a rough **Yes / Maybe / No** fit for your grades.

- **Search** by English or Japanese name, or a nickname ("Todai", "Tokyo Tech").
- **Filter** by course, region, university type, first-year budget and English-taught options.
- **Enter your grades** as a 10-point CGPA, a 4-point GPA or a percentage.
- **Every fee and ranking links to its source**, with the month it was checked. Figures the sources don't show say "Not found" instead of a guess.

The tags are an estimate of grade fit only. Japanese master's admissions are mostly project-based (research plan, supervisor, exams, language scores). The FAQ on the page explains how the tags are worked out.

## Data

50 universities (33 national, 4 public, 13 private), checked November 2026, in `src/data/`.

- **Fees** come from each university's official fee pages or PDFs. National universities that charge the government standard (¥282,000 entrance, ¥535,800 a year) cite that standard.
- **Rankings** are from the QS World University Rankings 2027.
- **Checks:** tests in `src/data/data.test.ts` fail if a figure has no source.

Found a mistake? Open an issue with a link to an official source.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

Built with React, TypeScript, Vite and Tailwind CSS.

## Author

Built by [Arnav M](https://github.com/AlgoWanderer).
