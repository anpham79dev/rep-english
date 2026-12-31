<div align="center">

<img src="docs/banner.png" width="220" alt="A gentleman lifting a barbell made of English books" />

# Rep English

**Twelve weeks of English reps: read, speak and write a little every day.**

[![check](https://github.com/anpham79dev/rep-english/actions/workflows/check.yml/badge.svg)](https://github.com/anpham79dev/rep-english/actions/workflows/check.yml)
![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Graded by Gemini](https://img.shields.io/badge/Graded%20by-Gemini-8E75B2?logo=googlegemini&logoColor=white)
![Works offline](https://img.shields.io/badge/Works-offline-2F7D32)

[![Get started](https://img.shields.io/badge/GET%20STARTED-RUN%20IT%20LOCALLY-2563EB?style=for-the-badge)](#get-started)

<picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/home-dark.png" />
    <img src="docs/home-light.png" width="860" alt="Rep English home page with reading, speaking and writing cards" />
</picture>

</div>

Rep English is a static web app for a 12-week plan, from 4 January to 28 March 2027. Reading uses ETS tests, speaking uses 15 topics of your own, and TOEIC-style speaking and writing tasks are graded by Gemini. Listening is practised outside the app with books and podcasts.

It is built with Svelte 5 and Vite. Data lives in IndexedDB on the device, and signing in syncs it between devices through a private Vercel Blob store. The UI is in Vietnamese; code comments and documentation are in English.

## Screenshots

| Grammar | Practice |
| :---: | :---: |
| ![Grammar](docs/grammar.png) | ![Practice](docs/practice.png) |

## Features

| Screen | What you can do |
| --- | --- |
| Today | Three cards, read, speak and write, each with the next task. The steps of the speaking session, this week, the 15 topics |
| Test practice: reading | Pick reading blocks, set a time limit or sit a full mock test. Filter tests by estimated level. Flag, highlight, take notes, save words, redo wrong questions. Your own paper tests also get a sheet for typing listening answers |
| Test practice: speaking | 9 TOEIC Speaking questions (no picture description), timed and recorded, graded by Gemini |
| Test practice: writing | 3 long TOEIC Writing questions: 2 emails and 1 opinion essay. Saved as you type, graded by Gemini |
| 15 topics | 3 days per topic: first talk, read the sample passage, talk for the full time |
| Grammar | 32 lessons, 479 multiple-choice questions, including 8 lessons on grammar in TOEIC workplace contexts |
| Stats | Right and wrong by day, weakest Parts, speaking and writing scores, most missed grammar lessons, stuck points. The error log tab: mistakes from tests, quizzes and Gemini corrections grouped by weak point, with drills made from them. The listening tab: minutes listened and missed phrases |
| Practice | 100 task types (56 play in the app, the rest through a Gemini prompt), tests of any time, a mix that includes your own mistakes, smart cards from due sentences, the 52-week plan with Quillport episodes, interview questions, pronunciation |
| Saved sentences | Spaced review, search, edit |
| Profile (top bar) | Sign in and sync, save and open backups, delete all data |

## Get started

Requires [Node.js](https://nodejs.org) 24 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Keep port 3000, because the data belongs to the address. The copy on Vercel has its own data; move between the two by signing in on both, or with a backup from the profile.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app on http://localhost:3000 |
| `npm test` | Run the logic tests |
| `npm run check` | Type check, layer rules, then tests |
| `npm run build` | Write the static site to `dist/` |
| `npm version patch` | Release (or `minor`, `major`): checks, builds, bumps the version, commits, tags and pushes. Commit everything first |

The crawl buttons under `npm run dev` need one more install: `(cd tools/crawler && npm install)`.

**Gemini:** copy `.env.example` to `.env.local`, set `GEMINI_API_KEY` (from https://aistudio.google.com/apikey) and restart `npm run dev`. Without a key the copy and paste flow still works.

## Deploy to Vercel

1. Create a project from this repository; `vercel.json` already has the build command.
2. Connect a **private Blob** store, which adds `BLOB_READ_WRITE_TOKEN`.
3. Set `GEMINI_API_KEY`.

To deploy from GitHub Actions instead of the Git integration, add the secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`. Recording on a phone needs HTTPS, so test it on the Vercel copy.

## Documentation

[ARCHITECTURE.md](ARCHITECTURE.md) covers how the code is split, where data lives and the main flows. [CLAUDE.md](CLAUDE.md) holds the rules for Claude Code when editing the repo.

<details>
<summary><b>Sign-in and sync</b></summary>

One account, checked by the `/api/sync` function on Vercel. Its email and a hash of its password are in `api/_account.js`. Set up once: in the Vercel project open Storage, create a **private Blob** store, connect it to the project and redeploy. Under `npm run dev` synced files go to `.sync/` on this machine, or to the Blob store when `BLOB_READ_WRITE_TOKEN` is in `.env.local`.

To change the password, put a new hash in `api/_account.js`: `salt` is any random text, `hash` is SHA-256 of `scrypt(password, salt, 32, { N: 2 ** 17 })`. Keep the repository private.

The app opens on a sign-in screen (except `build:personal`, which has no server). The session stays on the device, so it also works offline after the first sign-in. Study records, added tests, recordings and test PDFs then sync when the app opens or goes to the background, or with the sync-now button. Finished steps of today and writing drafts stay on the device. The delete-all button in the profile empties the device and the server, and the other devices clear theirs at their next sync.

</details>

<details>
<summary><b>File map</b></summary>

| File | Job |
| --- | --- |
| `index.html` | The page and the loading screen, drawn before any script runs; `src/lib/splash.js` hides it |
| `src/App.svelte` | Frame: sidebar, top bar, screens, overlays, dialog, toasts |
| `src/app.svelte.js` | State and actions, the whole app shares one `app` object |
| `src/state/` | Parts of `app` mixed in: reading tests, speaking and writing, grammar bank, sync |
| `src/lib/cloud.js`, `api/` | Sign-in and syncing: the client and the Vercel function |
| `tools/dev-sync.mjs` | Serves `/api/sync` under `npm run dev` |
| `.github/workflows/check.yml` | On every push: build, check and crawler tests |
| `src/screens/` | Screens: sign-in, today, test practice, 15 topics, grammar, stats, saved sentences |
| `src/overlays/` | Overlays: guide, choosing parts and taking a test, adding a test, speaking exam, writing, speaking and writing scores, the steps of a speaking session, speaking, sentence review, sending to Gemini, hands-free, calendar, topic details, profile |
| `src/components/` | Shared parts: `Menu`, `Topbar`, `PageHead`, `Button`, `Panel`, `Icon`, `Thumb`, `Pips`, `DayStrip`, `StepPage`, `TaskPrompt`, `Wave`, `Corrections`... |
| `src/lib/core.js` | Pure logic: splitting and grading tests, stats, picking the session, review schedule, progress, streak, parsing Gemini answers, grading speaking and writing, filtering questions, comparing words, merging backups |
| `src/lib/errorlog.js` | The error log and the drills made from your own mistakes |
| `src/lib/practice.js` | Exercise mix, smart cards, week of the plan, Gemini prompts |
| `public/content/plan.json`, `items.json` | The 100 task types and 52 weeks; sample exercises by type number |
| `src/lib/store.js` | IndexedDB, saving and opening backups, sharing files |
| `src/lib/recorder.js`, `voice.js` | Recording, joining recordings into one WAV file. Reading aloud, speech recognition, hands-free |
| `src/lib/grammar.js`, `labels.js`, `format.js` | 15 cards and 60 speaking drill sentences. Fixed text. Date and time formatting |
| `src/lib/marks.js` | Highlighting in passages with CSS Highlight |
| `src/lib/tour.js` | A tour pointing at elements on screen, using driver.js. Add or edit steps in `STEPS` |
| `src/style.css` | All CSS and colours |
| `src/sw.js` | Serves the app from the device so it works offline. When a new version is ready the app shows a button to switch to it. `vite.config.js` fills in the file list at build time |
| `src/contracts/`, `core/`, `data/`, `jobs/`, `ai/`, `ui/`, `app/`, `worker.ts`, `calc.ts` | TypeScript base of the next version, not wired to any screen yet. See section 10 of ARCHITECTURE |
| `tools/check-imports.ts` | Checks that each layer of the TypeScript base only imports the layers it may |
| `public/content/` | The 84-day schedule, sample passages and speaking prompts, the other 9 grammar cards (`lessons/`), quiz questions (`questions/`), speaking and writing sets (`tasks.json`). Read-only |
| `tools/crawler/` | The crawler. `vite-plugin.mjs` connects it to the crawl buttons under `npm run dev` |
| `public/assets/` | Hand-drawn art for the 15 topics, Lucide icons (ISC), one Tabler icon (MIT). The Be Vietnam Pro font (OFL) comes from `@fontsource` |

</details>

<details>
<summary><b>Practice tests</b></summary>

- **ETS tests you own:** on the test practice screen press the add-test button, choose the PDF and paste the answer key. If the key also covers questions 1 to 100, you get a listening answer sheet too.
- **Crawling:** the crawl-tests button exists only under `npm run dev`. It fetches the official ETS sample test (60 questions), Learn English Feel Good (28 questions), ESL Lounge (14 sets, 612 questions) and 990English (91 tests of 200 questions plus ETS 2016 Test 5 with 195). The app only uses their reading parts. The crawler also combines ESL Lounge exercises with self-written passages into 2 mock tests of 200 questions. The terms of 990English forbid automated downloading.
- **Preloading:** `npm run exams:sync` writes the crawled tests to `tools/crawler/raw/exams.json`, and `npm run dev` then loads them on start. `npm run build:personal` bundles the tests into `dist/`; use that only on your own machine and never deploy it.
- **Speaking and writing:** 36 self-written sets (12 speaking, 24 writing) are in `public/content/tasks.json`. Picture questions are skipped because the app has no pictures. The speaking and writing tabs have a button that crawls the ETS sample. When done, copy the prompt into Gemini and paste the answer back.
- **Never put tests into `public/` or git.** These sources do not allow republishing, so tests only live in the browser's IndexedDB.
- **Backups** hold answer keys and results, not PDFs, so after opening one on another device add the PDF again. Signing in syncs the PDFs too.

</details>

<details>
<summary><b>Rules easy to forget</b></summary>

- File, function, variable and CSS class names, comments and documentation are in English. Text on screen is in Vietnamese.
- Topic status, pass date and streak are derived from speaking takes (`takes`), submitted test blocks (`tests`) and speaking and writing attempts (`tasks`). They are not stored.
- Removing a take, question or test sets `discarded`. The record is kept, so opening an old backup does not bring it back.
- Every record has `updatedAt`, the time of the last change. When a backup is opened the newer record wins.
- `navigator.share()` must be called directly inside the tap, with no `await` before it.

</details>

<details>
<summary><b>Adding quiz questions</b></summary>

The quick way: run `npm run dev`, open the grammar screen, press the crawl-all button, then review each batch right there.

By hand, work in `tools/crawler`:

```sh
node 1-download.mjs          # download VOA and Tatoeba into raw/, existing files are skipped
node 2-extract.mjs           # extract the lessons
node 3-check-cards.mjs       # check the cards in public/content/lessons against the source
node 4-generate.mjs          # generate questions
node 5-filter.mjs            # filter
node 6-review.mjs export 5 6 # write review prompts for lessons 5 and 6 into work/review/
node 6-review.mjs import     # read the .answer.txt files, passing questions go into approved.json
node 7-export.mjs            # write to public/content/, with index.json counting the questions
npm test
```

Sources: VOA Learning English (public domain) and Tatoeba (CC BY 2.0 France).

</details>
