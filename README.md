# Career Insight AI

Career Insight AI is a responsive career-readiness assessment for graduates and career changers. It replaces vague skill checklists with transparent weighted scoring, evidence levels and a focused 30-day action plan.

## Live demo

[Open Career Insight AI](https://janvipatel1910.github.io/career-insight-ai/)

## Why this project exists

Job seekers often know which tools they have studied but struggle to answer a more important question: **what can I prove?**

The application helps a user:

- choose a target role;
- rate each skill from learning through portfolio evidence;
- understand exactly how the readiness score was calculated;
- identify the three highest-impact evidence gaps; and
- turn each priority into practical next steps.

## Current roles

- Data & AI Graduate Analyst
- Data Analyst
- Business Analyst

## Product principles

- **Transparent:** all skill weights and evidence factors are visible.
- **Evidence-based:** portfolio proof receives more credit than an unsupported claim.
- **Actionable:** recommendations are ordered by weighted opportunity.
- **Responsible:** the score is guidance, not a hiring prediction.
- **Private by default:** prototype assessment data stays in the user's browser.

See [the scoring methodology](docs/scoring-methodology.md) for the complete formula and responsible-use boundaries.

## Technology

- React 19
- Vite 8
- JavaScript
- Responsive CSS
- Browser local storage
- Node's built-in test runner

## Run locally

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm test
npm run build
```

Every push to `main` runs the same checks and deploys the production build to GitHub Pages through GitHub Actions.

## Project structure

```text
src/
  components/              Reusable assessment and result views
  data/roles.js            Role weights, explanations and actions
  utils/calculateReadiness.js
  App.jsx                  State and page orchestration
tests/
  calculateReadiness.test.js
docs/
  scoring-methodology.md
```

## Next validation steps

1. Test the wording and evidence levels with five graduate job seekers.
2. Compare role weights against a documented sample of current job adverts.
3. Measure whether users complete at least one recommended evidence action.
4. Add accessible report export after validating the result format.

## Author

Janvi Patel
