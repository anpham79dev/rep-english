# Rep English architecture

How the code is split, where data lives and which steps it goes through. For running the app and the file list see [README.md](README.md). Vietnamese words in `code` or in quotes are UI text or data values.

## 1. Overview

```text
┌──────────────────────────── Browser ─────────────────────────┐
│  App.svelte                                                  │
│   ├─ screens/   screens         ┐ read state, call methods   │
│   └─ overlays/  overlays        ┘        │                   │
│                                          ▼                   │
│                          app.svelte.js (one app object)      │
│                           │         │              │         │
│                      core.js     store.js     recorder.js    │
│                   rules, grading IndexedDB    voice.js       │
└──────┬──────────────────────────────────────────────┬────────┘
       │ reads static files                           │ user copies and pastes
       ▼                                              ▼
  public/content/ (Vercel)                       Gemini web or app

Signed in only:
  cloud.js ──► /api/sync (Vercel function) ──► private Blob store

Only under npm run dev:
  crawl buttons ──► /api/crawl, /api/exams, /api/tasks ──► tools/crawler/
```

- **No server of its own.** The build is static files only. Study data lives in the browser's IndexedDB, optionally synced through one Vercel function and Blob store.
- **The app never calls an AI.** It writes the prompt, the user sends it to Gemini and pastes the answer back.
- **One user.** One account, set by environment variables, for that user's devices. Until signed in, `app.locked` shows only `Login.svelte` (not in the personal build). The lock is in the browser; the server protects the synced data.

## 2. Layers

| Layer | May | May not |
| --- | --- | --- |
| `src/screens/`, `src/overlays/`, `src/components/` | Read `app`, call its methods, keep small local state such as filters | Write IndexedDB, invent scoring rules |
| `src/app.svelte.js`, `src/state/` | Hold all state and actions, connect the layers below | Contain calculations that can live in `core.js` |
| `src/lib/core.js` | Pure computation: schedule, grading, stats, writing and parsing Gemini prompts, merging backups | Touch the DOM, network or IndexedDB |
| `src/lib/store.js` | Read and write IndexedDB, export and open backups, share files | Know anything about screens |
| `src/lib/cloud.js` | Sign in, move data to and from the server | Know anything about screens |
| `api/` | Check the account, keep and return synced files | Import from `src/` |
| `src/lib/recorder.js`, `voice.js`, `marks.js` | Record and join WAV. Speak and listen to English. Highlight text | Store data |

`core.js` is where the running app's unit-tested rules are, so new rules go there.

`app` is one object built from `Base` in `app.svelte.js` plus the mixins in `src/state/`: `withExams`, `withTasks`, `withGrammar`, `withSync`, `withErrorLog`, `withPractice`, `withAI`.

## 3. Screens and overlays

`app.screen` is the open screen: `home`, `exams`, `topics`, `grammar`, `stats`, `sentences`. Desktop has a foldable sidebar with all 6. Phones show 5 bottom tabs; `sentences` opens from the 15-topics screen. `Topbar` has the fold, light or dark, profile and text size buttons. Every screen starts with `PageHead`.

`app.overlay` is the open overlay, only one at a time. `Overlay.svelte` picks the component by this name.

| Group | Overlays |
| --- | --- |
| Speaking session | `step`, `speak`, `send`, `review`, `finished` |
| Reading tests | `examSetup`, `exam`, `testForm` |
| TOEIC speaking and writing | `speaking`, `writing`, `taskResult` |
| Other | `calendar`, `topic`, `handsFree`, `profile`, `guide` |

`app.close()` is the common way out: it stops audio, saves the test in progress and drops an unfinished speaking exam. A new overlay that needs cleanup adds it there.

## 4. Data

### 4.1. IndexedDB `englishgym`

| Store | One record is | Main fields |
| --- | --- | --- |
| `topics` | The content of one speaking topic | `name`, `en`, `passage`, `questions`, `words`, `stuckSentences`, `listenAnswers` |
| `takes` | One talk | `topicId`, `kind` (1, 2, 3 or `recheck`), `date`, `seconds`, `stuckCount`, `transcript`, `mistakes`, `sentences` |
| `sentences` | One sentence to review | `kind` (`stuck`, `grammar`, `word`, `phrase`), `topicId`, `vi`, `en`, `level`, `dueDate`, `hidden` |
| `questions` | Answer history of one grammar question | `lesson`, `attempts`, `correctCount`, `lastCorrect`, `history` by day |
| `tests` | One test | `name`, `key`, `items`, `script`, `answers`, `done`, `spent`, `past`, `flags`, `marks` |
| `tasks` | One speaking or writing attempt, or one crawled question set. `dictation` records come from an older version and still count as study days | `kind` (`speaking`, `writing`, `dictation`, `set`), `setId`, `numbers`, `texts`, `review`, `date` |
| `drills` | One answered drill | `point`, `via`, `ok`, `date` |
| `listens` | One listening session outside the app | `date`, `minutes` |
| `plays` | One played task type, test or Gemini round | `type`, `date`, `createdAt`, `mistakes`, `title`, `correct`, `total` |
| `audio` | Files, not part of backups | See below |

Sentences met in tests have `topicId` 0 because they belong to no speaking topic.

| Key in `audio` | Content |
| --- | --- |
| `<takeId>` | Recording of one talk; each topic keeps the first and the last |
| `draft` | Draft saved every 5 seconds while recording |
| `<testId>:pdf` | PDF of a test. `<testId>:audio` is the listening file of an older version, no longer used |
| `task-<taskId>:<number>` | Recording of each speaking exam question |

### 4.2. localStorage

Keys are prefixed `eg:`. Losing them is harmless and they are not in backups: `stepsDone` (steps finished today), `choice` (session chosen by hand), `quizDraft`, `draft:<setId>` (writing in progress), `guideSeen`, `lastBackup`, `look` (theme, text size, folded sidebar), `account` (email, token, last sync), `resetSeen`, `examCatalog` and `examCatalogETag` (which personal test catalog is already loaded).

### 4.3. Rules

- **Write through `app.save({ tests: [...] })`.** It writes every store in one transaction, then replaces the whole array in `app`. The arrays are `$state.raw`, so mutating an item does not update the screen.
- **Do not store what can be derived.** Topic status, pass date, streak, scores and stats are recomputed from `takes`, `tests`, `tasks`, `questions`.
- **Do not delete.** Removing a record sets `discarded`, so an old backup cannot revive it. Files in `audio` are really deleted. The only exception is deleting all data from the profile.
- **`updatedAt` is the last change.** Opening a backup compares record by record and the newer one wins.
- **Adding a store:** add its name to `STORES` in `core.js` and `store.js` creates it. Give it a default in `mergeBackup` so old backups still open.

### 4.4. Bundled content

`public/content/` is read-only and ships with the build: `schedule.json`, `samples.json` (sample passages of the 15 topics), `lessons/`, `questions/`, `tasks.json` (speaking and writing sets), `credits.txt` (sources). When Gemini has not written a passage for a topic yet, `topicOf()` uses the sample.

### 4.5. Sync

The browser (`src/lib/cloud.js`) talks to one Vercel function, `/api/sync` (`api/sync.js`, logic in `api/_sync.js`). `POST ?op=login` checks email and password against `api/_account.js`, which keeps only a hash, and returns the key derived from the password as the token; changing the password signs every device out. Files are kept in a private Vercel Blob store (`api/_blob.js`), split into 3 MB parts to stay under the request size limit; a file counts only after `?op=commit`.

1. **Records:** one file `store-<name>.json` per store, its description holding `stampOf()` of the content. A store whose stamp differs is downloaded and merged with the same rule as opening a backup, then uploaded if the merged result differs from the server.
2. **Files:** `file-<key>` for each key of `syncFiles()`: the first and last recording of every topic, speaking exam recordings, test PDFs. Missing ones are uploaded or downloaded; files no record needs are deleted from the server. `test.pdfSize` decides which side holds a replaced PDF.
3. **Clearing all data:** the server is emptied and a `reset` file holds the time. A device that has not applied it yet (`resetSeen`) deletes what was saved before that time.

Automatic sync runs on open and when the app is hidden, never with an overlay open. There is no rate limit beyond a delay on a wrong password, and the hash is in git, so use a long password and keep the repository private.

## 5. Main flows

### 5.1. Today screen

`app.skills` builds three cards, one task each:

| Card | Comes from |
| --- | --- |
| Read | `nextBlock()`: the next unfinished reading block |
| Speak | `todayPlan()`: the next unstudied session in the 15-topic schedule |
| Write | `nextTask()`: the next unfinished writing task type |

The task is always "the next unfinished one", not tied to a date, so a missed day does not pile up. `studyDays()` tells which skills were studied on which day. A week with 4 study days extends the streak by one.

### 5.2. Speaking session

```text
startSession ─► unfinished step ─► finishStep ─► next step ─► ... ─► finished
                    │
        speak ─► send (Gemini) ─► parseFeedback ─► takes, topics, sentences
```

Each topic takes three days; the steps of each day are in `STEP_KEYS`. The reading step includes two comprehension questions (`ReadingQuestion`); the score is still stored in `listenAnswers` and `listenScore` as in the older version. If `parseFeedback` finds a section missing it reports it and saves nothing.

### 5.3. Reading tests

```text
openExamSetup ─► startExam ─► mergeBlocks ─► openExam ─► submitExam ─► gradeBlock
 pick blocks,     on redo,     join blocks    exam room    doneTimes splits
 time, mode       move old     into one                    time back per block
                  result to past
```

- A 200-question test has 8 blocks (`BLOCKS`). Tests with `format: 'toeic-lr'` and the `gym-mock-*` mocks use the 7 Parts (`MOCK_PARTS`), 120 minutes in total. `blocksOf()` returns reading blocks only; paper tests, meaning tests without `items` and `script`, also get listening blocks for typing answers. Listening results from the older version still count in stats and study days. The exam room always runs on one block, even for several blocks or a whole test. Results are still stored per block in `done`.
- **Practice mode:** you can save words, and leaving lets you continue later.
- **Mock mode:** the whole test, submitted automatically when time is up.
- **Redoing wrong questions** (`retry`) is practice only and is not written to the results.
- **Highlights and notes:** `marks` holds character positions inside an element with `data-mark`. `marks.js` paints them with CSS Highlight without inserting elements into content Svelte owns. On browsers without support there is no colour, but notes are still saved.
- Loaded tests go through `textOnly()` to drop pictures. Explanations are in `explanation`.
- `level` (basic, intermediate or advanced) is estimated from the word count of passages and scripts, and filters the list.

### 5.4. TOEIC speaking and writing

Every set, self-written or crawled, has one shape:

```text
{ id, kind: 'speaking' | 'writing', name,
  items: { <number>: { text, intro, info, words, task, scene } } }
```

Items with `scene` are picture questions from the older version, with the picture described in words. `taskGroups()` skips them and missing items. They stay in the data so past work can be opened.

- **Speaking:** `startSpeaking()` walks each question through the stages `read`, `listen`, `prepare`, `talk`. Timing comes from `speakingTimes()`. Each question is one recording; at the end `mergeToWav()` joins them into one WAV file so it is sent only once. Leaving halfway deletes that attempt's recordings.
- **Writing:** text is saved to `localStorage` as you type and goes into `tasks` on submit.
- **Grading:** `promptReview()` writes the prompt, `parseReview()` splits the answer into scores, corrections, a model answer and sentences to review. A score out of range or a missing section is rejected.

### 5.5. Error log

`errorLog()` in `src/lib/errorlog.js` turns quiz history, test answers, corrections in takes and tasks, drill results and Gemini round mistakes into events, then scores each point with `src/core/levels.ts`. Nothing about it is stored. Points are `grammar:<lesson>`, `part:<n>`, `speaking`, `writing`; a speaking mistake of topic n counts towards grammar lesson n. `makeDrill()` builds up to 5 exercises from the learner's corrected sentences in four frames (choose, tap, order, type), graded by `src/core/grade.ts`.

### 5.6. Extra practice

`app.drill` is one run of exercises, played by `Player.svelte` for the error log, the task types and the smart cards. Items follow `src/contracts/item.ts`; checking one saves a drill (`point`), a play (`typeId`) or a sentence review (`card`). Samples are in `public/content/items.json`; `BANK_TYPES` and `CHECKS` in `src/lib/practice.js` build runs from `public/content/questions`; a type with neither opens a Gemini prompt, and the pasted `LOI:` lines go to `plays`.

### 5.6. Sentence review

A new sentence is due the next day. Each correct recall pushes it out by 1, 3, 7, 16, 35 days; a miss goes back to the start. At most 25 sentences a day.

## 6. Crawling

`POST /api/ai` (`api/ai.js`, in dev `tools/dev-sync.mjs`) takes `{ prompt, audio }` with the sign-in token, calls Gemini with `GEMINI_API_KEY` and returns `{ text }`.

`tools/crawler/vite-plugin.mjs` adds routes to the Vite server. The plugin has `apply: 'serve'`, so the build does not contain them. Running a crawl needs the `x-englishgym` header, so other sites cannot trigger it.

| Route | Runs | Result |
| --- | --- | --- |
| `/api/crawl` | Steps `1-download` to `7-export` | Grammar questions, written to `public/content/questions/` |
| `/api/exams` | `exams.mjs`, `full-tests.mjs` (mock tests), `papers.mjs` (990English) | Tests, returned straight to the browser |
| `/api/tasks` | `tasks.mjs` | ETS speaking and writing sample, text only, returned straight to the browser |

**Two kinds of source, two treatments:**

- VOA and Tatoeba allow republishing, so grammar questions are in the repo.
- Practice tests are copyrighted, so they only live in IndexedDB and `tools/crawler/raw/` (ignored by git). Never write them to `public/`, git or a deployed build.

`npm run exams:sync` writes the crawled tests to `raw/exams.json`. With that file `npm run dev` loads the tests when the app opens (`loadPersonalExams()`). The file is fetched by URL, not compiled into the JS. `npm run build:personal` bundles the tests into `dist/`, so **use it only on your own machine and never deploy it**.

## 7. Build and offline use

- `vite.config.js` builds into `dist/`, then writes the file list and a content hash into `sw.js`.
- `vite.config.js` loads the crawler plugin only for the dev server, so a build needs neither `tools/` (left out by `.vercelignore`) nor the crawler libraries.
- Vercel serves `api/sync.js` as a function; `npm run dev` serves the same code through `tools/dev-sync.mjs`.
- `sw.js` serves the app from cache first, so it opens at once on a slow or missing network. A new version downloads in the background and waits. When `watchForUpdate()` in `main.js` sees it, it sets `app.waitingUpdate` and the screen shows a new-version notice. Tapping its button swaps versions and reloads. It is hidden while an overlay is open, so work is not interrupted.
- Under `npm run dev` the service worker is removed.
- Vercel runs `npm run build` as set in `vercel.json`. Recording needs HTTPS or `localhost`.
- Keep port 3000 locally, because IndexedDB belongs to the address. Changing it hides the old data. `localhost` and the Vercel copy are also separate stores; move between them by signing in on both, or with a backup.

## 8. Checks

| Command | Checks |
| --- | --- |
| `npm test` | Rules in `core.js`, the TypeScript base, and syncing (client against the real API with storage in memory) |
| `npm run check` | Types, layer rules, then `npm test` |
| `cd tools/crawler && npm test` | Lesson extraction, question filtering, ETS test reading |
| `npm run build` | Compile errors |

`.github/workflows/check.yml` runs the build, `npm run check` and the crawler tests on every push. UI, recording and speech have no automated tests. After a UI change, check at 360px and 1280px, in light and dark.

## 9. Why it is this way

| Decision | Reason |
| --- | --- |
| Almost no server | One user and no AI calls from the app; the only function is the one that syncs |
| One account in the code | No user database or environment variables; only a hash is stored and it never reaches the browser bundle |
| Copy and paste with Gemini | No API cost, at the price of a few taps per grading |
| Prompts use `a => b` lines, not JSON | JSON copied on a phone easily loses brackets and is hard to fix by hand |
| One `app` object | Screens share nearly all state, several stores would have to be wired back together |
| Fixed review schedule | A few hundred sentences do not need a complex algorithm |
| No conversion to the 990 scale | Conversion differs per test, and a home-made number misleads |

## 10. TypeScript base of the next version

Tested, but no screen uses it yet. The app still runs on `app.svelte.js` and the `englishgym` database. The new database is `englishgym4`, fully separate; the new code never alters or deletes the old one.

| Folder | Job |
| --- | --- |
| `src/contracts/` | Shared data shapes: items, events, jobs |
| `src/core/` | Pure rules: grading answers, grouping mistakes, levels, quota |
| `src/data/` | The `englishgym4` database. `record()` writes an event and updates the totals in one transaction, `rebuild()` recomputes from scratch |
| `src/jobs/` | Background job queue with retry on failure |
| `src/ai/` | Calling Gemini, checking the answer, caching results |
| `src/worker.ts`, `src/calc.ts` | Heavy computation on a worker thread |
| `src/ui/`, `src/app/` | Long lists, a shell that contains errors per room. `ROOMS` is empty for now |

`tools/check-imports.ts` enforces which layer may import which. Events are append-only; to cancel one, record a `void` event.
