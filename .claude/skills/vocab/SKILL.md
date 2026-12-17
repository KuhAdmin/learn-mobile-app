---
name: vocab
description: Turn the user's raw vocabulary notes into Words-tab sets in content/vocab/, check them with the app's own validators, show what changed, and upload to the CDN only after explicit confirmation. Use when the user pastes vocabulary ideas, asks to add, change or remove words, phrases or a vocabulary set, or asks to publish vocabulary.
---

# Vocabulary sets (Words tab)

The Words tab downloads vocabulary from the CDN, so a new or changed set goes live without an app release. Rules are in CLAUDE.md → "Vocabulary (Words tab)"; the format is `src/vocab/schema.ts`.

## 1. Read before writing
- List `content/vocab/*.json`. Note each set's `id`, `kind`, `title`, `order`, and the words and lines it already teaches.
- Read one set of each kind you'll touch, and copy its shape exactly.

## 1b. Drop duplicates (always, before writing anything)
Every expression is taught once on the Words tab.
1. Run `npm run vocab:publish -- --terms`. It lists every expression already taught (drafts included) with its set id.
2. Compare each pasted entry with that list **and with the rest of the paste**: lists often repeat themselves, such as the same idiom in two images.
   - Ignore case, punctuation and a leading "a/the/to": "A blessing in disguise" is "blessing in disguise".
   - Treat small variants as the same: "Cry over spilled milk" is the same as "Don't cry over spilled milk".
3. Drop every match. Write each repeated item once.
4. Keep a list of what you dropped and why ("already in *Idioms: feelings*", "twice in the paste"). You show it in step 5.

Give each new item a `term`: the expression it teaches, such as "hit the books", "BTW" or "she'd".
- It's needed whenever `to` is a whole sentence: idioms, texting, contractions.
- It's removed on publish.
- Without it, the check uses `word` (right word), `to` (upgrade), or a corrected dialogue line.

`npm run vocab:publish` fails if any expression is in two sets, and names both. That's the safety net; don't rely on it instead of this step.

## 2. Sort the notes into kinds
| Kind | Use for | Item |
|---|---|---|
| `right_word` | a precise word instead of a plain one ("Not ‘moving’") | `{ sentence, word, meaning?, from? }`; the set has `insteadOf` |
| `upgrade` | plain or wrong → better ("Common vs Pro", office phrases, short answers) | `{ from, to, why?, context? }`; the set may have `fromLabel`, `toLabel`, `quizPrompt` |
| `dialogue` | a short exchange where a reply is often wrong | `{ title?, lines: [{ speaker, text, wrong?, note? }] }` |

- **The same idea as an existing set:** add the items to that set. Keep its `id` and `added` unchanged; a new `id` resets learners' scores.
- **Something new:** create `content/vocab/<id>.json`.
  - `id` is kebab-case and matches the file name.
  - `order` is the next multiple of 10 after the highest one used.
  - `added` is today's date.
  - Pick an `icon` from MaterialCommunityIcons; it must exist in `@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json`.
- **Section:** every set needs `"section"`, one of the ids in `content/vocab/_sections.json` (the Words-tab headings).
  - Put the set in the section that fits. The kind only decides the card layout, so an idiom set (kind `upgrade`) goes in `idioms`.
  - If no section fits, **propose** a new one to the user: `id`, `title`, optional `subtitle`, an `icon` from the same glyph map, and an `order`. Add it only once they agree. Sections need no app release.
- **A topic with no examples** (like "I prefer / I would prefer"): write a short `intro` and a few items. Tell the user which lines you wrote yourself.
- **A note that fits no kind:** don't invent a new kind. A new kind needs an app release; say so and ask.

## 3. Content rules
- **Fix typos and grammar slips in the app's copy,** and list every fix for the user. Their notes stay as they are.
- **right_word:** `word` must appear in `sentence`.
  - The app builds the struck-through line by swapping `word` for `insteadOf`. Read the result.
  - If it's ungrammatical ("I put salt to the soup"), give the item its own `from`.
- **`why`, `meaning`, `note`:** one short sentence each. Never start with a verdict ("Correct.").
- **Every check question needs exactly one right answer.** Don't write two items that could swap places in a matching question, and don't use near-synonyms as a "wrong" option.
- **Never write position words** ("all of the above", "option B"); options are shuffled.
- **Don't repeat** a sentence or item that's already in another set (step 1b).
- **Pictures:** put them in `content/vocab/art/<id>/<name>.webp`, made with `npm run art:cutout` (transparent background). Reference them as `"art": { "file": "<name>.webp", "label": "<what it shows>" }`.

## 4. Check
```sh
npx jest src/vocab
npm run vocab:publish            # builds dist/vocab/; nothing goes live
```
Fix anything that fails in the content. Never relax a validator or test to make content pass.

## 5. Show the user, then wait
Show the user:
- the sets added or changed, with item counts;
- every entry you dropped as a duplicate, and where it already is;
- every typo you fixed;
- every line you wrote yourself.

Then ask: "Upload these to the Words tab now?" **Don't upload until the user says yes.**

## 6. Upload and confirm
```sh
npm run vocab:publish -- --upload
curl -s https://pub-ef9b364bdc5b4fe6a6e9d6f6c75c7606.r2.dev/vocab/index.v1.json
```
- Check that the new or changed sets are in the live index, with the hashes the publish step printed.
- Tell the user phones pick it up within about 5 minutes, and that new sets show a "New" badge.
- Remind them nothing is committed to git.

## Hiding a set
Add `"draft": true` to its file (after `added`). It's still checked but not published; publish as in steps 4–6. Remove the flag to bring it back. A kind with no published sets has no section on the Words tab.

## Removing a set
Delete its file, check as in step 4, show the user, and upload once they agree. Phones drop the set from the list and delete their saved copy.
