# Learn — English Grammar & Vocabulary

React Native (Expo SDK 58 + Expo Router + TypeScript) app. Grammar is the primary track, vocabulary secondary.

**Phase 1 scope:** onboarding plus the Learning Path. Everything lives in memory: no persistence and no backend. Lesson screens are placeholders.

## Run it

```bash
npm install
npx expo start            # scan the QR code with Expo Go (Android / iPhone, same Wi-Fi)
npx expo start --tunnel   # if the phone can't reach the PC on the local network
```

## Checks

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
npm test            # jest (onboarding logic, curriculum integrity, progression rules, path rows)
```

## App flow

Splash (every launch, 3 s progress bar, auto-forwards; once onboarding is finished it goes straight to the Learning Path) → Welcome (Get started) → Level → Goals → Daily time → Reminder → Plan ready → What you'll get → Your name → **Learning Path** (tabs: Learn · Topics · Practice · Profile).

## Learning Path

- **Curriculum:** `src/data/curriculum.ts` has 5 stages, 25 sub-stages and 507 topics.
  - It was generated from `assets/Master_Grammar_Curriculum_Level_1_to_3.xlsx` and verified against `LEARN_Learning_Path_Claude_Code_Spec.md` §3.
  - Titles and order are approved curriculum. Don't hand-edit them; regenerate from the workbook instead.
- **Rules:** `src/learning-path/progression.ts` (`PROGRESSION_RULES`).
  - Progression is sequential and starts at 1.1.
  - Topic statuses and stage/sub-stage/overall progress are derived only from completion records.
- **Progress:** `src/state/progress-context.tsx` keeps completed topics on the device (see **Saved state**). Screens only use `useProgress()`, so a server-backed version can replace it later.
- **Path display (Duolingo-style):** topic titles are not shown on the path.
  - Each topic is a big round icon button; the title appears on the lesson screen and is read out by screen readers.
  - Icons are the mockup's six (star, puzzle, Aa, layers, magnifier, open book), redrawn as vectors in `src/components/learning-path/TopicIcon.tsx`. Which topic gets which icon is decided in `src/learning-path/topic-icons.ts`.
  - Stages are shown to learners as "Course N" (Course 1 · Grammar Foundations … Course 5).
  - Sub-stages are shown as "Chapter N", numbered across the whole path (1.1 → Chapter 1 … 5.5 → Chapter 25).
- **Lessons:** tapping an open topic goes to `/lesson/[topicId]`. Profile has **Reset learning progress** for testing.
  - Topics with lesson content play it: content pages → **Check Your Understanding** quiz → result. **Back to path** marks the topic complete.
  - Topics without content still show the placeholder with **Mark as complete**.

## Saved state

- Onboarding answers (and whether onboarding is finished) and completed lessons survive app restarts. After onboarding, launch goes splash -> Learn.
- Storage: `expo-sqlite` via `expo-sqlite/localStorage/install` (SQLite-backed, synchronous, included in Expo Go; the browser's localStorage on web). Only `src/state/storage.ts` touches it.
- Keys: `learn.onboarding.v1`, `learn.progress.v1`, `learn.devUnlock.v1`. Saved values are validated on load (`restoreOnboarding`, `restoreProgress`); anything invalid falls back to defaults.
- Profile: **Reset learning progress** and **Restart onboarding** also clear the saved state. In development builds only, **Unlock all lessons (dev)** opens every lesson so new content can be checked without replaying the path.

## Lesson content

- **Content JSON** lives in `src/lessons/content/<topic_id>.json`, copied verbatim from the content pipeline.
  - Schema 1.0 (`1.1.1.EP001`) and schema 2.0 (`1-1-2` to `1-1-6`, see `assets/Content generation/learn_lesson_schema_v2*`) are both supported.
  - `src/lessons/model.ts` validates either version (including the 2.0 cross-reference checks: IDs, answer keys, match pairs, check/final overlap, highlights) and converts it to one internal model. Bad files fail with the JSON path of the problem.
  - To add a lesson, drop in the JSON and add it to `LESSON_FILES` in `src/lessons/registry.ts`. `1.1.1.EP001` → `s1.1.01`, `1-1-2` → `s1.1.02`.
- **Blocks:** text, example, note (optional title), list, comparison, warning, rule, and in-page practice questions. Examples that repeat one sentence with different highlights (content words / function words) show it once, one chip tone per group, with a legend row naming each group's words. A multi-word highlight ("the wooden box") is one chip tone. Comparisons with 3+ items stack as rows (a row picture puts label, description and example in one column beside it).
  - Lists are drawn from their item shape (`src/lessons/list-items.ts`): "Label – detail" / "Label: examples" → icon tiles, "Question? Answer." → answer rows, short groups → chips, otherwise rows. Tile icons: `LIST_ICONS` in `presentation.ts`.
- **Questions:** multiple choice, true/false, identify (word-list answers like "small, dog, runs" match in any order), fill in the blank, sentence correction (typed; case and end punctuation ignored), match the pair (tap a slot, then a word), flash card. Grading: `src/lessons/answers.ts`.
- **Flow** (`src/lessons/lesson-flow.ts`): page screens → in-page practice → quick checks after their pages (2.0 dimension assessments) → final check → result. Continue is enabled once a question is answered. The button before an assessment names it ("Quick Check", "Take Final Check"); quick-check questions show "Check i/N" in the header and "Quick check - N questions" under the title.
- **Screens** (`src/lessons/screens.ts`): screen 1 = title + intro text + picture below it; remaining blocks are packed by estimated height for the phone's real window so no screen scrolls. The Key Takeaway is on the page's last screen and never alone if a block can join it; summary pages, and pages with no intro text, end with picture + takeaway. A comparison taller than a screen splits into its items, then its points + conclusion; a list taller than a screen continues on the next screen (between grid rows, numbering carried on).
- **Presentation** (page illustrations; example and comparison pictures per `block_id`, `null` for none; phrase labels) lives in `src/lessons/presentation.ts`, keyed by `page_id` / `block_id`, never in the content JSON. A lesson with no entry still renders, text-only.
- **Artwork:** `assets/lessons/<topic_id>/`, cut out of the lesson mockups. Served from the CDN (see **Lesson pictures on the CDN**).
- **Repetition check:** `npm run lesson:overlap -- <workbench .md or .json>` lists sentences, page titles and takeaways a new lesson repeats from lessons already in the app, pages that re-teach the parts of speech one per page, wrong identify answer keys, comparison examples missing their word, and assessment placement problems, then prints a fix list to paste into the lesson generator (`--strict` exits 1). `--write-brief` refreshes `assets/Content generation/Chapter1_Coverage_Brief.md`, the "already covered" list to give the lesson generator.

## Lesson pictures on the CDN

Lesson pictures (≈ 200 MB) aren't bundled. They're served from Cloudflare R2, which keeps the app download small. Lesson text stays in the app, so the path, lessons and practice work instantly and offline.

- **Where:** bucket `kuhedu-learn-media`. The public URL is in `app.json` → `expo.extra.artBaseUrl`. Switch it to a custom domain before heavy traffic: the r2.dev URL is rate-limited.
- **Addresses:** `lessons/<topic_id>/<name>.<hash8>.webp`, where `hash8` is a fingerprint of the file. A changed picture gets a new address, so phones never show a stale copy.
- **Bundled:** only lesson `1.1.1.EP001` keeps its pictures in the app, so a new learner sees them offline.
- **On the phone:** expo-image keeps downloaded pictures on disk. When a lesson opens, its pictures and the next 2 lessons' pictures download in the background (`src/lessons/art-prefetch.ts`). While a picture loads, or if it can't load offline, its space stays reserved.

```bash
npm run art:publish                # fingerprint pictures → dist/art/ + src/lessons/art-manifest.ts
npm run art:publish -- --upload    # the same, then copy new files to the bucket (never deletes)
npm run art:publish -- --check     # is art-manifest.ts up to date?
```

**Release order:** `art:publish -- --upload` → build → submit. Pictures must be in the bucket before the app that needs them ships.

**One-time upload setup:**
1. Install rclone: `brew install rclone`.
2. Create an R2 API token with Object Read & Write on the bucket only.
3. Run `rclone config` and add a remote named `r2`: provider Cloudflare, region `auto`, and the endpoint `https://<account-id>.us.r2.cloudflarestorage.com` (the bucket is in the **US jurisdiction**; the plain endpoint answers "bucket does not exist"). The token needs **Object Read & Write** on `kuhedu-learn-media`.

Keys stay in rclone's config, never in this repo.

## Vocabulary on the CDN (Words tab)

Word sets are downloaded by the app, not bundled, so a new set goes live without a store release.

- **Sources:** `content/vocab/<id>.json` (one set each; pictures in `content/vocab/art/<id>/`).
- **Sections:** the Words-tab headings (title, subtitle, icon, order) are in `content/vocab/_sections.json`; each set names its `section`. They're published with the index, so sections change without an app release.
- **Publish:** `npm run vocab:publish` checks every set with the app's own validators and builds `dist/vocab/`; add `-- --upload` to put it live. Sets and pictures are uploaded first, then `vocab/index.v1.json` (cached 5 minutes).
- **In the app:** the Words tab shows the last saved list at once and checks for a newer one in the background. A set is saved on the phone the first time it's opened (the next one is fetched too), and then works offline.
- **Web:** the browser build needs a CORS rule on the bucket (allow `GET` from the dev-server origin) to read the JSON. Android and iOS don't.

## Layout

```
src/app/                 routes: index (splash), intro, onboarding/*, (tabs)/learn|topics|practice|profile, lesson/[topicId]
src/components/          shared UI (Screen, buttons, option cards/pills, rows, Illustration, TextField, ComingSoon)
src/components/lesson/   LessonPlayer, LessonHeader, LessonPageView, LessonBlocks, QuizViews, Lightbulb
src/components/learning-path/  PathHeader, StageBanner, HierarchyLegend, SubStageHeading, TopicNode, TopicIcon, PathConnector
src/lessons/             lesson schema + validator, registry, presentation map, player reducer, content/*.json
src/learning-path/       progression rules, path row builder, topic icon mapping (pure, unit tested)
src/state/               onboarding model/context, learner progress context (mock)
src/onboarding/          onboarding step order + navigation hook
src/data/                curriculum.ts (generated), options.ts (onboarding copy and options)
src/theme/tokens.ts      colors, type, spacing, radii
```

Artwork is mapped in `src/components/Illustration.tsx`. Names without artwork (Learning Path stages 4–5) render a placeholder block until real art is added.
#   l e a r n - m o b i l e - a p p  
 