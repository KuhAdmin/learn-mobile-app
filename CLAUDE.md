# Learn: project rules

Tooling and Expo rules are in `AGENTS.md`. This file holds product rules that every lesson must follow.

## Lesson assessments

1. **Every taught learning dimension ends with its own short assessment.**
   - In schema 2.0 content, each applicable dimension in `learning_dimensions` has an `assessment_id`.
   - That dimension assessment's `after_page_id` is the dimension's **last** page.
   - The learner answers it before the next dimension's pages start.
2. **The lesson ends with one longer final assessment**, after the last page (usually the summary).
   - Its questions never repeat a dimension-assessment question.
3. **Never move assessments to the end.** Dimension checks stay interleaved with the pages they test.
4. **Each question is asked once**: as an in-page practice question, in one dimension check, or in the final assessment.
   - A page's practice question is never also in the check that follows it.
   - Question explanations shouldn't start with a verdict ("Correct."). The app adds "Correct!" or "Not quite." based on the learner's answer and strips an authored one.
5. **Make assessments visible:**
   - The footer button before a quick check reads **"Quick Check"** (clipboard-check icon). The one before the final check reads **"Take Final Check"** (bullseye icon).
   - On quick-check questions, the header pill shows **"Check i/N"**, and a line under the title says **"Quick check · N questions"**.
   - Final-check questions show **"Quiz i/N"**.
6. **The loader enforces rules 1, 2 and 4.** `loadLesson` (`src/lessons/model.ts`) rejects a lesson where:
   - a dimension has no check,
   - a check is placed anywhere other than after its dimension's last page,
   - the final assessment is missing, or
   - a question is used more than once.
   Fix the content JSON; don't relax the check.
7. **Answer options are shuffled on screen.** Generated lessons put the right answer first, so the player shows multiple-choice options, and match-the-pair answers, in a new order each attempt (`src/lessons/option-order.ts`). Letters follow the shown order.
   - The option order in the content doesn't matter, so don't reorder JSON to fix it.
   - Never write an option, prompt or explanation that depends on position ("all of the above", "both A and B", "option C"). `option-order.test.ts` fails on them.

Schema 1.0 lessons (`1.1.1.EP001`) have no learning dimensions, only a final quiz, so rules 1 and 3 can't apply to them.

## Lesson content

1. **Check new lessons before building them.** Run `npm run lesson:overlap` on the workbench file. It reports:
   - repeated sentences, titles and takeaways (including sentences in question prompts and answer options)
   - re-taught concept pages
   - words an earlier lesson already showed doing more than one job
   - wrong answer keys
   - examples that don't use the word they demonstrate
   - assessment placement problems

   It ends with a fix list to paste into the generator.
   - If it finds repeats, show the user the summary first and let them decide whether to regenerate.
   - Never silently ship a lesson that re-teaches an earlier one.
2. **Keep the coverage brief current.** After adding a lesson, run `npm run lesson:overlap -- --write-brief "assets/Content generation/Chapter1_Coverage_Brief.md"`. Only the part below the marker is regenerated.
3. **Fix content bugs in the app's copy and tell the user.** Examples: swapped answers, duplicate questions, a dimension check in the wrong place. Their source file (the workbench / generation prompt) is theirs to change.

## Lesson artwork

1. **Every lesson image has a transparent background.** Pictures cut from a mockup never keep the mockup's ivory page background.
   - Keep the drawing itself, including the pale mint blob behind a character and any white inside the drawing (a coat, a page, a speech bubble).
   - Save it as lossless WebP with alpha in `assets/lessons/<topic_id>/`.
2. **Make the cutout with `npm run art:cutout -- <crops…> --out assets/lessons/<topic_id>`** (needs ffmpeg).
   - It removes only the warm-ivory background connected to the image edge.
   - Look at the result over a dark or coloured background before using it.
3. **Lesson pictures are served from the CDN, not bundled** (Cloudflare R2, `app.json` → `expo.extra.artBaseUrl`). This keeps the app download small.
   - `presentation.ts` refers to them with `remoteArt('<lesson>/<file>.webp')`. Only the starter lesson `1.1.1.EP001` keeps `require(...)`, so a new learner sees pictures offline.
   - After adding or changing lesson art, run `npm run art:publish` (updates `src/lessons/art-manifest.ts`). Run `npm run art:publish -- --upload` **before** releasing an app that needs the pictures. The upload only adds files, so older app versions keep working.
   - `remote-art.test.ts` fails if the manifest is stale or a lesson-art `require` appears outside the starter lesson.
   - Never import a whole icon or font package (`@expo/vector-icons`, `@expo-google-fonts/<font>`). Import one file, e.g. `@expo/vector-icons/MaterialCommunityIcons`. `bundle-size.test.ts` enforces it.
4. **The tests enforce rule 1.** `lessons.test.ts` fails on any lesson image without transparency. `npm run art:cutout -- --check` lists them.
5. **Never cut a hole or notch into a picture.** Every lesson image is either a scene with its own rectangular frame (rounded corners are fine) or an outlined figure on transparency.
   - Never paint over a speech bubble, pill or label that sits *inside* a scene and let the cutout remove it.
   - If a speech bubble sits inside the scene, keep it: crop the whole scene as one rectangle, bubble included.
   - A bubble or pill that only touches the scene's edge may be left out by stopping the rectangle short of it.
   - `art:cutout` refuses to write a notched picture, and `npm run art:cutout -- --check` lists any that exist (both use `notchIn` in `scripts/art-cutout.js`).

## Vocabulary (Words tab)

1. **Vocabulary sets are not in the app.** The Words tab downloads them from the CDN (same bucket as lesson art), so adding a set needs no app release.
   - Sources: `content/vocab/<id>.json`, one set each. Pictures go in `content/vocab/art/<id>/` and follow the lesson-artwork rules.
   - Never import vocabulary JSON in app code.
2. **To add or change a set:** edit the JSON → `npm test` → `npm run vocab:publish -- --upload`.
   - Sets and pictures upload first, then the index, so learners never see a half-published set. Phones pick up the index within 5 minutes.
   - A published set file never changes: an edit publishes a new file (new hash), and the index points to it.
   - **Every expression is taught once.** An item's `term` (source only) names what it teaches. `vocab:publish` fails when a term is in two sets, and `-- --terms` lists everything already taught. The `/vocab` skill drops repeats before writing.
   - To hide a set without deleting it, add `"draft": true`. It's still checked but not published; a kind with no published sets has no section on the Words tab.
3. **Sections are content too.** The Words-tab headings (title, optional subtitle, icon, order) are in `content/vocab/_sections.json`, and every set names one with `"section"`.
   - Adding, renaming, reordering or re-iconing a section is upload-only. Icons must be MaterialCommunityIcons names (`vocab-content.test.ts` checks).
   - A section's sets can be of any kind; the kind decides the card layout, the section only the heading.
   - A set with a missing or unknown section falls back to a heading for its kind (`src/vocab/sections.ts`), so it's never hidden.
4. **Kinds:** `right_word`, `upgrade`, `dialogue` (`src/vocab/schema.ts`). The "Describe it" (`scene`) kind was removed. A new kind, or a new field the app should show, needs an app release; older apps skip kinds they don't know.
5. **`vocab-content.test.ts` must pass:** every set validates exactly as published (a misspelt field fails), and its Quick Check has unique questions.
   - The Quick Check is built from the items (`src/vocab/quiz.ts`) unless the set has `questions`. Only build questions with a single right answer.
   - The option-order rule applies: never write "all of the above", "option B" and the like.
6. **Saved vocabulary state** (index, opened sets, scores) goes through `storage.ts` like all learner state (`src/state/vocab-model.ts`).

## "Use it" (four skills after a lesson)

1. **A lesson can have a "Use it" unit:** read → listen → speak → write, in the lesson's own context. Units are not in the app: they download from the CDN (`skills/`, same bucket as lesson art), so adding one needs no app release.
   - Sources: `content/skills/<path topic id>.json` (e.g. `s1.1.02.json`; the id in `src/lessons/registry.ts`). Format: `src/skills/schema.ts`.
   - Never import unit JSON in app code. The `/use-it` skill writes units.
2. **Content rules:**
   - Same names and setting as the lesson, and only grammar taught up to that lesson.
   - Never copy a lesson sentence. `skills-content.test.ts` fails on one.
   - Every question is asked once (unique ids and prompts across the unit), and explanations never open with a verdict.
   - The option-order rule applies: never write "all of the above", "option B" and the like.
   - Every speaker is in the unit's `cast` ("female" or "male").
3. **To add or change a unit:** edit the JSON → `npm test` → `npm run skills:publish -- --audio --dry-run` (shows what will be paid for) → `-- --audio` → `-- --upload`.
   - Audio is made **only with the paid ElevenLabs key** (`ELEVENLABS_API_KEY_PLAYSTORE` in `marketing/reels/studio/.env.local`), in the brand voices in `content/skills/_voices.json`.
   - Recordings are named by a hash of the voice and text, so an unchanged line is never paid for twice. Ones already on R2 are downloaded, not remade. `content/skills/audio/` is not committed.
   - The upload refuses a unit with a line that has no recording. Units and audio upload first, then the index.
   - `"draft": true` keeps a unit checked but unpublished.
4. **"Use it" never blocks unlocking.** It's offered on the lesson's result screen and as a badge beside completed lessons on the path. Results are saved through `storage.ts` (`src/state/skills-model.ts`).
5. **Open tasks are marked, with highlighted feedback.** Every speaking prompt and the writing task list `requirements` (1–4).
   - Each requirement is a compromise pattern (`"match": "#Adjective"`) or a word list (`"words": ["because"]`).
   - `src/skills/check.ts` ticks or crosses each one, and highlights the words that count in the learner's answer and in the model, one colour per requirement.
   - The model answer must meet all its own requirements; `skills-content.test.ts` checks it.
6. **Speaking is speech to text, then the same check** (`src/skills/speech.ts`, expo-speech-recognition).
   - The answer ends with a ✓/✗ verdict, the heard text highlighted, and what to fix, with the model answer's word as an example (`advice` in `src/skills/check.ts`).
   - The native module isn't in Expo Go, so a new native build is needed. There, or without a recogniser or permission, the learner types what they said and it's checked the same way. The learner never marks their own answer.
   - The microphone is asked for on the first tap, never earlier.
   - The learner's recordings are never saved or uploaded.
7. **Speak starts with "Read aloud"** (`src/components/skills/ReadAloud.tsx`, alignment in `src/skills/reading.ts`).
   - The learner reads the unit's Read passage aloud. Each word is highlighted as it's heard. Skipped or unclear words are passed over, never blocking the highlight.
   - A 3-second pause ends the reading. The learner then gets a ✓/✗ (90% of words read right) and "Words to practise": what was missed or misheard, with the right pronunciation in the phone's voice (expo-speech) and the learner's own clip where the recogniser gives word timings.
   - Without speech to text, the step says so and isn't scored.
   - Listening rules live in `src/skills/listening.ts` (pure, tested); `src/skills/speech.ts` applies them. The pause is measured in the learner's voice (microphone level), not in the recogniser's text, which arrives in bursts. Where the phone reports no level, it's 6 s without new text.
   - On Android, Google's on-device engine is used when it has English. Otherwise the phone's default is used, and Read aloud offers the one-time model download. A new attempt waits for the last session to close, and a "busy" start is retried once.

## Learner state

- **Saved state goes through `src/state/storage.ts` only** (expo-sqlite `localStorage`). Never call storage from screens.
- **Every saved value has a pure `restore…` function that validates it.** Invalid data falls back to defaults, and those functions are unit tested.
- **Change a key's version when a value's shape changes incompatibly** (`learn.progress.v1` → `v2`).
- **"Unlock all lessons" is a development-only tool.** It's honoured only when `__DEV__`, and it must never ship as a learner feature. It's saved under `learn.devUnlock.v2` and starts off.

## Learning path

- **The path shows only lessons that exist.** `PATH_CURRICULUM` (`src/learning-path/progression.ts`) is the curriculum filtered to topics registered in `src/lessons/registry.ts`. Empty chapters and courses are dropped.
  - Registering a lesson there is all it takes to show it. Never add placeholder or "coming soon" topics.
  - Chapter numbers come from the full curriculum, so a chapter keeps its number as lessons are added.
- **Lessons unlock strictly in order** (`PROGRESSION_RULES`), along the shown path.
- **Lessons load on demand.** The registry lists a loader per lesson, and `lessonForTopic` keeps only the last few in memory. Never import lesson JSON statically in app code.
- `LessonPlayer` clears expo-image's memory cache when a lesson closes. Keep that, so memory doesn't grow lesson after lesson.

## Sharing

- **One "Share the app" entry, on the Profile tab, through `src/share/app-share.ts`.**
  - It opens the phone's own share sheet (React Native `Share`), so WhatsApp, Gmail and the rest need no code of their own.
  - The message is the invite plus the Play Store link (with its `app_share` referrer tag). It never carries learner data, and nothing is saved.

## Reminders

- **One daily local notification, scheduled only through `src/notifications/reminder.ts`.**
  - The preference lives in the onboarding state. `ReminderSync` (`src/app/_layout.tsx`) keeps the schedule in step with it.
  - Permission is asked only when the learner turns the reminder on (onboarding Continue, or the Profile toggle).
  - The scheduling rules are pure and unit tested (`reminder-plan.ts`).
