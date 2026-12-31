# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Rep English is a single-user static web app for practising three equal skills over 12 weeks (4 Jan to 28 Mar 2027): reading with ETS TOEIC tests, speaking with 15 topics (three sessions per topic) and TOEIC Speaking tasks, writing with TOEIC Writing tasks. Listening is practised outside the app; there is no audio playback of tests, dictation or photo. Svelte 5 with Vite, built to a static site. Data lives in IndexedDB on the device; one account (`api/_account.js`, password hash only) syncs it through `api/sync.js` and a private Vercel Blob store. Never write the password into code, tests or git. UI text is in Vietnamese; code comments, documentation, file names, identifiers, data keys and CSS classes are in English. The earlier Nuxt app is in git history (last commit with it: `c3f8c75`).

## Commands

```sh
npm run dev                      # http://localhost:3000, localhost only, never bind to the LAN
npm test                         # logic tests
npm run check                    # types, layer rules, then tests
npm run build                    # static site in dist/
cd tools/crawler && npm test     # crawler tests (npm install once; only dev uses these libraries)
```

Node 24+. Vercel reads `vercel.json`. Recording on a phone needs HTTPS. Keep port 3000: IndexedDB data belongs to that address.

## Architecture

The file map and quiz-crawling steps are in `README.md`; layers, data model and main flows are in `ARCHITECTURE.md`. Update both when a store, screen, overlay, endpoint or flow changes. Key points:

- The TypeScript base of the next version (`src/contracts`, `core`, `data`, `jobs`, `ai`, `ui`, `app`, `worker.ts`, `calc.ts`) is tested but not wired to any screen yet. `tools/check-imports.ts` enforces which layer may import which. The old store `englishgym` is read-only for the new code: never alter or delete it; the new store is `englishgym4`.
- `src/lib/core.js` is pure logic with unit tests; put new rules for the running app there. `src/app.svelte.js` plus the mixins in `src/state/` hold all state and actions in one `app` object; components only read it and call its methods. `src/lib/store.js` wraps IndexedDB.
- The data stores in `app` (`STORES` in `core.js`) are `$state.raw` and replaced as whole arrays through `app.save()`; never mutate an item in place.
- Reuse `src/components/` (`PageHead`, `Button`, `Panel`, `Icon`, `Thumb`, `Pips`, `LinkRow`, `Pair`, `StepPage`...) before writing new markup. Keep comments short and delete anything unused, including icons and CSS.
- A session is a chain of overlays: `startSession()` opens a step, `finishStep()` marks it done and opens the next, `finished` closes it. Each step has one title, one hint and one main button; finished steps of the day live in localStorage (`stepsDone`), not in backups.
- Skipping a step marks it done for the flow but also lists it in `stepsDone.skipped`, so the list shows it as skipped instead of a tick.
- `topicOf()` falls back to `public/content/samples.json` when Gemini has not written a passage yet; save with `savedTopic()` so the sample never reaches IndexedDB.
- Trial recordings (`openSpeak(..., { persist: false, trial: true })`) save nothing. A take shorter than half the target asks before it counts.
- Topic status and pass date are derived from `takes`; streak and study days from `takes`, `tests` and `tasks`; exam scores from `tests`, speaking and writing scores from `tasks` (`taskScore`). Never store them.
- A TOEIC test is split into 8 blocks (`BLOCKS` in `core.js`); crawled 200-question tests (`format: 'toeic-lr'`, `gym-mock-*`) use the 7 Parts instead (`MOCK_PARTS`). `blocksOf()` returns reading blocks only, plus listening blocks for paper tests (no `items` or `script`), where the user types answers. Old listening results still count in stats and study days. Home offers the next unfinished reading block, so a missed day loses nothing. `restartBlock()` moves the old result into `past`. The exam room always works on one block; several parts or the whole test are joined with `mergeBlocks()` and stored back per block.
- The task list shows unfinished sets first, six at a time.
- Speaking and writing sets share one shape: `{ id, kind, name, items: { <number>: { text, intro, info, words, task, scene } } }`. Items with `scene` are old picture tasks: `taskGroups()` skips them, but they stay so past answers can be opened. Own sets are in `public/content/tasks.json`; crawled ones are `tasks` items of kind `set`. Speaking answers are saved in the `audio` store as `task-<id>:<number>`.
- Highlights and notes are `test.marks`: character offsets inside an element with `data-mark`, painted by `src/lib/marks.js`. Never wrap the text in new elements.
- Exam content is copyrighted: it lives only in IndexedDB and the signed-in user's private sync store. Never write it to `public/`, git or the normal build. `npm run build:personal` bundles `tools/crawler/raw/exams.json` into `dist/`, so that output must never be deployed. PDF blobs sit in the `audio` store as `<testId>:pdf` and are not in backups.
- `tools/crawler/vite-plugin.mjs` serves `/api/crawl` (grammar questions), `/api/exams` (tests) and `/api/tasks` (ETS speaking and writing sample) in dev only; all need the `x-englishgym` header. Before adding a site, check its robots.txt and terms.
- Removing a take or question sets `discarded`; nothing is deleted, so importing an old backup can't revive it. The one exception is `clearAll()` from the profile.
- Signed in, the app calls Gemini through `/api/ai` (`api/_ai.js`, `src/state/ai.svelte.js`); `GEMINI_API_KEY` lives in `.env.local` and in Vercel, never in browser code. Copy and paste stays as the fallback. Speaking and task answers go through `parseFeedback` (15 topics) and `parseReview` (TOEIC tasks) in `src/lib/core.js`, and nothing is saved if a section is missing.
- The error log (`src/lib/errorlog.js`) is derived from the other stores; only `drills` results are saved.
- Exercises play in `Player.svelte` from `app.drill`. Add samples to `public/content/items.json` by type number; `tests/practice.test.js` validates them.
- The app opens on `Login.svelte` until signed in (`app.locked`); the personal build skips it.
- Sync (`src/lib/cloud.js`, `src/state/sync.svelte.js`, `api/`) merges by the backup rules. A new kind of audio key must be added to `syncFiles()` in `core.js`, or sync deletes it from the server.
- `navigator.share()` must run inside the tap, with no `await` before it.
- The version shown in the app comes from `package.json`; release with `npm version patch|minor|major`, which also tags and pushes. Never edit the number or tag by hand.
- `src/lib/tour.js` points at real elements by CSS selector (driver.js). When you rename a class or move a panel, update `STEPS`.
- `vite.config.js` fills `src/sw.js` with the built file list and a content hash, so there is nothing to bump by hand. The worker is cache first: a new build waits until the user taps the update button.

## UI

- The home screen starts with three equal cards (`Skills.svelte`): read, speak, write. Below them: the speaking session on the left, week, progress and extras on the right, one column on phones. `Menu.svelte` is the sidebar on wide screens (can fold to icons) and 5 bottom tabs on phones, where saved sentences open from the speaking screen. `Topbar.svelte` holds the fold, light/dark and text size buttons, saved in `app.look`, and the profile button (overlay `profile`: sign-in, backup, delete all data). Every screen starts with `PageHead`; rows in a list touch both edges of the card.
- One meaning per colour: `--accent` (blue) is clickable, `--pick` (sky) is the selected tab, chip or answer, `--ok` (green) is done, `--alert` (orange) is wrong or needs attention. Never use them as decoration.
- Topic illustrations (`#poster-1` to `#poster-15` in `public/assets/posters.svg`) appear only as small `.thumb` tiles coloured by the `Thumb` component; those colours carry no status.
- `.pips` (three bars) always means the three days of a topic. `DAYS` in `src/lib/labels.js` names each day's purpose; new jargon belongs in the `guide` overlay.
- The look follows `D:\Code\Fe\ai-testcase-generator-fe` (not the older `-poc-fe`): sidebar and 52px top bar, page `#f6f8fb`, white cards with a 14px radius and a ruled title, 10px controls, blue `#2563eb`, `Be Vietnam Pro` bundled from `@fontsource`. When unsure, read its `src/assets/scss`. Left out on purpose: the colour picker, which would break "one meaning per colour".
- Light or dark is `data-theme` on `<html>`. The build rewrites `light-dark()`, so setting `color-scheme` from JS has no effect.
- Eight text sizes only, as variables in `style.css`: `--xs` 12, `--btn` 13 (buttons, chips), `--sm` 14 (body), `--title` 15 (card titles), `--md` 16 (English text to read), `--lg` 20 (page titles), `--xl` 24, `--huge` 48 (clock). Never write a raw `font-size`.
- `--accent` is for text and borders, `--fill` with `--on-fill` for solid backgrounds.
- Lucide icons from `public/assets/icons.svg` only (`text-size` is from Tabler): no emoji or symbol characters as icons. Icon-only buttons need `aria-label`; touch targets are at least 44px (40px with a mouse on wide screens).
- Use `ask()` instead of `confirm()` and `notify()` for toasts.
- Check changes at 360px and 1280px, in light and dark.
