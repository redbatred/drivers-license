![Four screens from Teoria: the home screen with today's practice round, the lesson list, the road-sign gallery and a timed exam question](docs/media/app-screens.jpg)

# drivers-license

Teoria is a study app for the Albanian driving theory exam, category B. It covers the ten official exam themes with short lessons, a gallery of 112 road signs, memory tricks and a glossary, and it practises with a bank of 2,699 true/false questions, each with a one-sentence explanation. Learners can take short rounds, drill their mistakes, review questions on a spaced-repetition schedule or sit a timed 40-question exam simulation. Everything runs in the browser and progress stays on the device. The interface is in Albanian.

Live: [drivers-license-seven.vercel.app](https://drivers-license-seven.vercel.app)

## Features

- **Lessons.** 14 lessons grouped under the ten exam themes, each with a reading time, with a button to practise that theme's questions straight afterwards.
- **Road signs.** A searchable gallery of 112 signs in five categories (danger, prohibition, mandatory, priority, information), a detail view for each, and a flashcard mode.
- **Tricks, glossary and dashboard lights.** 22 memory tricks, a glossary of 24 terms, and a reference for dashboard warning lights grouped by colour.
- **Practice rounds.** A round is 10 questions with no timer. After each answer the app explains why it is right or wrong, and the summary offers a retry of the ones you missed.
- **Other practice modes.** Quizzes per theme, a sequential mode that walks the whole bank and remembers where you stopped, a drill of the questions you got wrong, saved questions, and a daily review set.
- **Exam simulation.** 40 questions, 40 minutes and a pass with at most 4 wrong answers, with a question grid for jumping around and a summary at the end. Questions are spread across all ten themes.
- **Progress.** A readiness score, accuracy per theme, the history of past exams, a daily goal you can set (10, 20, 30 or 40 questions), a streak calendar and ten achievements.
- **Search.** One search box over signs and questions.
- **Listen mode.** Questions can be read aloud with the browser's speech synthesis.
- **Offline and installable.** A service worker caches the app and its data, and the app installs as a PWA. Light, dark and system themes.

## Stack

- **UI:** React 18, TypeScript, React Router 6, Framer Motion, Radix UI Dialog and lucide-react icons.
- **Styling:** Tailwind CSS 4 and hand-written CSS, with Bricolage Grotesque and Hanken Grotesk from Google Fonts.
- **State:** Zustand with the persist middleware, saving to `localStorage`.
- **Build:** Vite 6 and vite-plugin-pwa (Workbox).
- **Tests:** 21 Playwright end-to-end tests in `tests/` for the lessons, signs, learning rounds and study screens.
- **Hosting:** Vercel, with a rewrite rule so every route serves the single-page app.

## How it's built

```
src/
  pages/        one component per route: Home, Learn, Lesson, Signs, Tests, Quiz, Practice, Exam, Progress, ...
  components/   question view, flashcards, gauges, road diagrams, onboarding, achievement toasts
  data/         lessons, topics, signs, tricks, glossary, dashboard lights and the question bank
  lib/          question selection, spaced repetition, readiness score, achievements, the progress store
public/
  signs/        road-sign SVGs and their mapping
  figures/      exam figures, one PNG per question that needs one
  explanations.json
research/       notes and scripts used to check the question bank against the official questionnaire
tests/          Playwright specs
```

- **No backend.** Questions, lessons and signs ship as static files. Progress, exam history and settings live in one persisted store, so nothing leaves the device.
- **Code splitting.** Each route is a lazy chunk, so the 2,699-question bank is only downloaded when a test or practice page first opens. Explanations and the sign mapping are fetched separately and cached in memory.
- **Spaced repetition.** Each question has a Leitner box from 0 to 5. A correct answer moves it up a box and schedules the next review 1, 3, 7, 16 or 30 days out, and a wrong answer sends it back to box 0.
- **Balanced exams.** `buildStratified` sizes each theme's share of a test by the square root of its pool, so the large signs pool does not crowd out the others, and no figure appears more than twice in one test.
- **Readiness score.** A weighted mix of recent exam results, overall accuracy and the number of questions answered. Until the first exam it is capped at 45 so it nudges you to take one.
- **Offline cache.** Workbox precaches the app shell, sign SVGs and JSON data, and caches the exam figures and dashboard icons the first time they are viewed.

## Run locally

You need Node.js and npm.

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # type-check, then a production build in dist/
npm run preview    # serve the build
npm run test:e2e   # Playwright tests (install a browser first: npx playwright install chromium)
```

## Data and sources

The question texts and exam figures come from the official DPSHTRR questionnaire (the Albanian road transport authority, updated January 2026) and belong to DPSHTRR. They are included so the app works for study; the licence below covers the code, not that material. The official questionnaire PDF and the road-safety booklet are not included: the questionnaire is available from DPSHTRR at `https://www.dpshtrr.al/sites/default/files/downloads/dokumente/Pyetësor për kontrollin e njohurive teorike të kandidatëve për lejedrejtimi të kategorive A1, A2, B1, B.pdf` and the booklet at `https://lejedrejtimi.dpshtrr.al/assets/images/liberth.pdf`.

The 40-question simulation is an approximation of the official exam, not a copy: the local bank does not cover every official question group, and the notes in `research/` record what is missing. Road-sign images come from Wikimedia Commons, with attribution for the CC BY-SA files in `public/signs/credits.json`.

## Licence

Copyright © 2026 Redjon Mezani. All rights reserved. The source is published so it can be read and evaluated; no licence to use, copy, modify or distribute it is granted. The licence covers the code written for this project, not the DPSHTRR material described above. See [LICENSE](LICENSE).
