<p align="center">
  <img src="public/assets/readme-img.png" alt="rep-english" width="100%">
</p>


# rep-english

A static web app (shown as Rep English) for practising reading, speaking and writing over 12 weeks, from 4 January to 28 March 2027. Listening is practised outside the app with books and podcasts. Reading uses ETS tests, speaking uses 15 topics of your own, and TOEIC-style speaking and writing tasks are graded by Gemini. Built with Svelte 5 and Vite. No server of its own. Data lives in IndexedDB on the device, and signing in syncs it between devices through a private Vercel Blob store.

The UI is in Vietnamese. Code comments and documentation are in English.

| Document | Contents |
| --- | --- |
| README (this file) | How to run it, features, file list, how to add tests and questions |
| [ARCHITECTURE.md](ARCHITECTURE.md) | How the code is split, where data lives, the main flows |
| [CLAUDE.md](CLAUDE.md) | Rules for Claude Code when editing the repo |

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

**Deploy to Vercel:** import the repository, connect a private Blob store (it adds `BLOB_READ_WRITE_TOKEN`) and set `GEMINI_API_KEY`. To deploy from GitHub Actions instead of the Git integration, add the secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.

**Gemini in the app:** copy `.env.example` to `.env.local`, set `GEMINI_API_KEY` (from https://aistudio.google.com/apikey) and restart `npm run dev`. On Vercel set the same variables. Without a key the copy and paste flow still works.

## Running

```sh
npm install                          # once
(cd tools/crawler && npm install)    # once, only for the crawl buttons under npm run dev
npm run dev                          # opens http://localhost:3000
npm test                             # logic tests
npm run check                        # type check, layer rules, then tests
npm run build                        # writes dist/
```

Needs Node 24 or later.

Keep port 3000, because the data belongs to the address. The copy on Vercel has its own data; move between the two by signing in on both, or with a backup from the profile.

To release, commit everything, then run `npm version patch` (or `minor`, `major`). It runs `npm run check`, builds, bumps the number in `package.json`, commits, tags and pushes. The app shows that number.

To deploy on Vercel, create a project from this repo; `vercel.json` already has the build command. Recording on a phone needs HTTPS, so test it on the Vercel copy.

## Sign-in and sync

One account, checked by the `/api/sync` function on Vercel. Its email and a hash of its password are in `api/_account.js`. Set up once: in the Vercel project open Storage, create a **private Blob** store, connect it to the project and redeploy. Under `npm run dev` synced files go to `.sync/` on this machine, or to the Blob store when `BLOB_READ_WRITE_TOKEN` is in `.env.local`.

To change the password, put a new hash in `api/_account.js`: `salt` is any random text, `hash` is SHA-256 of `scrypt(password, salt, 32, { N: 2 ** 17 })`. Keep the repository private.

The app opens on a sign-in screen (except `build:personal`, which has no server). The session stays on the device, so it also works offline after the first sign-in. Study records, added tests, recordings and test PDFs then sync when the app opens or goes to the background, or with The sync-now button. Finished steps of today and writing drafts stay on the device. The delete-all button in the profile empties the device and the server, and the other devices clear theirs at their next sync.

## Files

| File | Job |
| --- | --- |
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

## Practice tests

- **ETS tests you own:** on the test practice screen press the add-test button, choose the PDF and paste the answer key. If the key also covers questions 1 to 100, you get a listening answer sheet too.
- **Crawling:** the crawl-tests button exists only under `npm run dev`. It fetches the official ETS sample test (60 questions), Learn English Feel Good (28 questions), ESL Lounge (14 sets, 612 questions) and 990English (91 tests of 200 questions plus ETS 2016 Test 5 with 195). The app only uses their reading parts. The crawler also combines ESL Lounge exercises with self-written passages into 2 mock tests of 200 questions. The terms of 990English forbid automated downloading.
- **Preloading:** `npm run exams:sync` writes the crawled tests to `tools/crawler/raw/exams.json`, and `npm run dev` then loads them on start. `npm run build:personal` bundles the tests into `dist/`; use that only on your own machine and never deploy it.
- **Speaking and writing:** 36 self-written sets (12 speaking, 24 writing) are in `public/content/tasks.json`. Picture questions are skipped because the app has no pictures. The speaking and writing tabs have a button that crawls the ETS sample. When done, copy the prompt into Gemini and paste the answer back.
- **Never put tests into `public/` or git.** These sources do not allow republishing, so tests only live in the browser's IndexedDB.
- **Backups** hold answer keys and results, not PDFs, so after opening one on another device add the PDF again. Signing in syncs the PDFs too.

## Rules easy to forget

- File, function, variable and CSS class names, comments and documentation are in English. Text on screen is in Vietnamese.
- Topic status, pass date and streak are derived from speaking takes (`takes`), submitted test blocks (`tests`) and speaking and writing attempts (`tasks`). They are not stored.
- Removing a take, question or test sets `discarded`. The record is kept, so opening an old backup does not bring it back.
- Every record has `updatedAt`, the time of the last change. When a backup is opened the newer record wins.
- `navigator.share()` must be called directly inside the tap, with no `await` before it.

## Adding quiz questions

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
