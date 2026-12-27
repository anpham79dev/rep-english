# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

EnglishGym is a single-user static web app for practising four equal skills over 12 weeks (4 Jan to 28 Mar 2027): listening and reading with ETS TOEIC tests, speaking with 15 topics (three sessions per topic) and TOEIC Speaking tasks, writing with TOEIC Writing tasks. Svelte 5 with Vite, built to a static site. No server, no login; all data lives in IndexedDB on the device. UI text and code comments are in Vietnamese; file names, identifiers, data keys and CSS classes are in English. The earlier Nuxt app is in git history (last commit with it: `c3f8c75`).

## Commands

```sh
npm run dev                      # http://localhost:3000, localhost only, never bind to the LAN
npm test                         # logic tests
npm run build                    # static site in dist/
cd tools/crawler && npm test     # crawler tests (npm install once)
```

Node 24+. Vercel reads `vercel.json`. Recording on a phone needs HTTPS. Keep port 3000: IndexedDB data belongs to that address.

## Architecture

The file map and quiz-crawling steps are in `README.md`; layers, data model and main flows are in `ARCHITECTURE.md`. Update both when a store, screen, overlay, endpoint or flow changes. Key points:

- `src/lib/core.js` is pure logic and the only file with unit tests; put new rules there. `src/app.svelte.js` holds all state and actions in one `app` object; components only read it and call its methods. `src/lib/store.js` wraps IndexedDB.
- The data stores in `app` (`STORES` in `core.js`) are `$state.raw` and replaced as whole arrays through `app.save()`; never mutate an item in place.
- Reuse `src/components/` (`Button`, `Panel`, `Icon`, `Thumb`, `Pips`, `LinkRow`, `Pair`, `StepPage`...) before writing new markup. Keep comments short and delete anything unused, including icons and CSS.
- A session is a chain of overlays: `startSession()` opens a step, `finishStep()` marks it done and opens the next, `finished` closes it. Each step has one title, one hint and one main button; finished steps of the day live in localStorage (`stepsDone`), not in backups.
- Skipping a step marks it done for the flow but also lists it in `stepsDone.skipped`, so the list shows "Đã bỏ qua" instead of a tick.
- `topicOf()` falls back to `public/content/samples.json` when Gemini has not written a passage yet; save with `savedTopic()` so the sample never reaches IndexedDB.
- Trial recordings (`openSpeak(..., { persist: false, trial: true })`) save nothing. A take shorter than half the target asks before it counts.
- Topic status and pass date are derived from `takes`; streak and study days from `takes`, `tests` and `tasks`; exam scores from `tests`, speaking and writing scores from `tasks` (`taskScore`). Never store them.
- A TOEIC test is split into 8 blocks (`BLOCKS` in `core.js`); crawled 200-question tests (`format: 'toeic-lr'`, `gym-mock-*`) use the 7 Parts instead (`MOCK_PARTS`). Home offers the next unfinished listening and reading block, so a missed day loses nothing. `restartBlock()` moves the old result into `past`. The exam room always works on one block; several parts or the whole test are joined with `mergeBlocks()` and stored back per block.
- Speaking and writing sets share one shape: `{ id, kind, name, items: { <number>: { text, intro, info, words, task, image | stored, scene } } }`. `scene` describes the picture for Gemini. Own sets are in `public/content/tasks.json`; crawled ones are `tasks` items of kind `set`. Speaking answers are saved in the `audio` store as `task-<id>:<number>`.
- Highlights and notes are `test.marks`: character offsets inside an element with `data-mark`, painted by `src/lib/marks.js`. Never wrap the text in new elements.
- Exam content is copyrighted: it lives only in IndexedDB. Never write it to `public/`, git or the normal build. `npm run build:personal` bundles `tools/crawler/raw/exams.json` into `dist/`, so that output must never be deployed. Audio and PDF blobs sit in the `audio` store as `<testId>:audio` and `<testId>:pdf` and are not in backups.
- `tools/crawler/vite-plugin.mjs` serves `/api/crawl` (grammar questions), `/api/exams` (tests) and `/api/tasks` (ETS speaking and writing sample) in dev only; all need the `x-englishgym` header. Before adding a site, check its robots.txt and terms.
- Removing a take or question sets `discarded`; nothing is deleted, so importing an old backup can't revive it.
- The app never calls an AI. The user shares the recording to the Gemini app and pastes the answer back; `parseFeedback` (15 topics) and `parseReview` (TOEIC tasks) in `src/lib/core.js` parse it and nothing is saved if a section is missing.
- `navigator.share()` must run inside the tap, with no `await` before it.
- The version shown in the app comes from `package.json`; release with `npm version patch|minor|major`, which also tags and pushes. Never edit the number or tag by hand.
- `src/lib/tour.js` points at real elements by CSS selector (driver.js). When you rename a class or move a panel, update `STEPS`.
- `vite.config.js` fills `src/sw.js` with the built file list and a content hash, so there is nothing to bump by hand.

## UI

- The home screen starts with four equal cards (`Skills.svelte`): Nghe, Đọc, Nói, Viết. Below them: the speaking session on the left, week, progress and extras on the right, one column on phones. Phones show 5 tabs; "Câu đã lưu" opens from the speaking screen. Content sits in `.panel` on a neutral page.
- One meaning per colour: `--accent` is clickable or current, `--ok` is done, `--alert` is wrong or needs attention. Never use them as decoration.
- Topic illustrations (`#poster-1` to `#poster-15` in `public/assets/posters.svg`) appear only as small `.thumb` tiles coloured by the `Thumb` component; those colours carry no status.
- `.pips` (three bars) always means the three days of a topic. `DAYS` in `src/lib/labels.js` names each day's purpose; new jargon belongs in the `guide` overlay.
- The look follows Tabler, same as `D:\Code\Fe\ai-testcase-generator-poc-fe`: grey page, white cards with an 8px radius and a ruled title, 6px controls, orange `#c2410c`, menu bar on top (bottom tabs on phones). No web font: `Inter` if installed, else the system font.
- Six text sizes only, as variables in `style.css`: `--xs` 12, `--sm` 14 (body), `--md` 16 (card titles, English text to read), `--lg` 20 (page titles), `--xl` 24, `--huge` 48 (clock). Never write a raw `font-size`.
- `--accent` is for text and borders, `--fill` with `--on-fill` for solid backgrounds.
- Lucide icons from `public/assets/icons.svg` only: no emoji or symbol characters as icons. Icon-only buttons need `aria-label`; touch targets are at least 44px (40px with a mouse on wide screens).
- Use `ask()` instead of `confirm()` and `notify()` for toasts.
- Check changes at 360px and 1280px, in light and dark.
