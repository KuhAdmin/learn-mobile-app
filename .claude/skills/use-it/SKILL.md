---
name: use-it
description: Write "Use it" units (read → listen → speak → write after a grammar lesson) in content/skills/, check them with the app's own validators, voice them with the paid ElevenLabs key, and upload to the CDN only after explicit confirmation. Use when the user asks to add, change, voice or publish a "Use it" unit, or four-skills practice for a lesson.
---

# "Use it" units

A unit follows one grammar lesson and practises it in all four skills, in the lesson's own context. Rules are in CLAUDE.md → "Use it"; the format is `src/skills/schema.ts`; a full example is `content/skills/s1.1.02.json`.

## 1. Read the lesson first
- Find the lesson's path id and file in `src/lessons/registry.ts` (`'s1.1.02': … './content/1-1-2.json'`). The unit file is `content/skills/<path id>.json`.
- Read the lesson JSON: its title, learning objectives, pages, names and places (Maya, Ravi, the park…), and every question.
- Note what grammar earlier lessons taught. Use nothing beyond it.

## 2. Write the unit
- **Scene:** one everyday situation using the lesson's names, e.g. "Maya’s class plans a picnic in the park." `cast` lists every speaker as "female" or "male".
- **Read:**
  - a message, note or short story of 80–150 words, using the lesson's target forms several times;
  - 3–4 questions: meaning first, then one or two that make the learner notice the grammar in the text.
- **Listen:**
  - a different short dialogue of 4–8 lines in the same scene;
  - 3 questions: what was said, and one on a form heard ("Which preposition did you hear?").
- **Speak:**
  - 2–3 prompts that need the target grammar ("Tell a friend what you will bring…"), naming what to use;
  - a model answer of 1–2 sentences for each;
  - `requirements`, matching what the prompt names.
- **Write:**
  - 1–2 controlled questions (`fill_blank`, `sentence_correction`) with every acceptable answer listed;
  - a free task with a model answer, `requirements` and `sentences` ([min, max]).
- **Requirements** (1–4 per task) are what the app marks and highlights:
  - `{ "label": "an adjective", "match": "#Adjective" }`: a compromise pattern (`#Adverb`, `#Preposition`, `#PastTense`, `(has|have) #PastTense`…);
  - `{ "label": "because, to give a reason", "words": ["because"] }`: an exact list, for connectors and set phrases.
  - The label reads after "Uses …" / "Add …", so start it with "a", "an" or the word itself.
  - Try each pattern on the model and on a weak answer: `node -e "const n=require('compromise/two'); console.log(n('…').match('#Adverb').out('array'))"`.
- Question shapes are the same as vocabulary's: `multiple_choice`, `true_false`, `fill_blank`, `sentence_correction`.
- `added` is today's date. Start with `"draft": true` until the user approves.

## 3. Content rules
- **Never copy a lesson sentence.** The test fails on one.
- **Every model answer meets all its own requirements.** The test fails otherwise; fix the model or the pattern.
- **Every question has exactly one right answer** and is asked once. Wrong options must be clearly wrong in this text.
- **Explanations** quote the text or say why; they never start with "Correct" or "Wrong".
- **Never write position words** ("all of the above", "option B"); options are shuffled.
- Keep the language plain: short sentences, everyday words, British spelling as in the lessons.

## 4. Check
```sh
npx jest src/skills
npm run skills:publish                          # builds dist/skills/; nothing goes live
npm run skills:publish -- --audio --dry-run     # what needs recording, and how many characters
```
Fix the content, never the validators.

## 5. Show the user, then wait
Show the user:
- each unit: scene, passage, dialogue, prompts and tasks;
- every line you wrote yourself (all of it, unless they gave you text);
- the characters to be voiced (from the dry run).

Then ask, separately:
1. "Make the recordings now (about N characters on the paid ElevenLabs key)?" Only after a yes: `npm run skills:publish -- --audio`.
2. "Upload these units now?" Only after a yes: remove `"draft": true`, then `npm run skills:publish -- --upload`.

## 6. Confirm
```sh
curl -s https://pub-ef9b364bdc5b4fe6a6e9d6f6c75c7606.r2.dev/skills/index.v1.json
```
- Check the units are listed with the hashes the publish step printed.
- Phones pick up the index within about 5 minutes. "Use it" appears on the lesson's result screen and beside the completed lesson on the path.
- **The app must be version 2.2 or later** to show units.
- Remind the user that nothing is committed to git.
