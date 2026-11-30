# Slip Happens: series bible

**Slip Happens** is a comic, animated podcast for Instagram Reels, YouTube Shorts and Stories.

- **June** hosts.
- **Jay**, the guest, makes an everyday grammar slip without noticing.
- June takes the slip literally, the laugh lands, and she gives the one-line fix.

The viewer thinks "wait, I say that too". The reel never shows app features or a list of lessons. It only creates the need to get the basics right.

Every reel is tied to **one lesson the app ships today**. Its fix uses that lesson's own rule wording, so a viewer who installs finds the same rule in the app.

## Files

- **`scripts/R###-slug.md`:** one script per reel. Its frontmatter is the record.
- **`registry.md`:** the index of every reel, generated from the frontmatter, plus a hand-kept backlog of ideas.
- **`scripts/reel-check.js`** (repo root): the checker, run with `npm run reels:check`.

## Workflow for a new batch

1. **Read [registry.md](registry.md).** Don't repeat a slip, and don't reuse a lesson within 10 reels.
2. **Find unused shipped lessons** with `npm run reels:check -- --unused`.
   - Only lessons registered in `src/lessons/registry.ts` qualify.
   - Drafts in `assets/Content generation/` don't count until they're registered.
3. **Pick a slip people really say,** where the literal meaning is funny (see Comic devices).
4. **Check the bound lesson actually teaches it.**
   - Open `src/lessons/content/<id>.json`.
   - Copy its rule or takeaway wording into `rule_line`.
   - If another lesson owns the slip, bind it there instead.
5. **Write the script** from the template below. Pick a context and comic device that keeps the rotation rules.
6. **Run `npm run reels:check`** and fix every problem.
7. **Run `npm run reels:check -- --write-registry`** to refresh the index.
8. **After posting:** set `status: posted` and `posted_on`, fill in the Metrics table, and refresh the registry.

## Characters (model sheet)

Both are drawn in the app's lesson-art style: flat colours, clean outlines and the pale mint blob behind a figure. Brand colours are lavender (#F0F2FD, with the logo's purple for accents) and mint.

**June (host)**
- Late twenties, curly hair in a high bun, round glasses.
- Lavender cardigan over a white tee; mint over-ear headphones.
- Personality: warm, quick, a little theatrical. She is never smug.
- Signature moves:
  - the slow freeze (mid-sip, mug at her lips);
  - one eyebrow up;
  - the finger-point "wait, wait, wait";
  - leaning into the mic for the fix.

**Jay (guest)**
- Early twenties, messy hair, a mint hoodie, very expressive eyebrows.
- Personality: confident, likeable, smart, says everything with total conviction.
- Signature moves:
  - proud thumbs-up;
  - the double take;
  - peeking under the desk;
  - repeating the fix slowly, like a spell.

Jay is never the butt of the joke for who he is, only for the words.

**The set:**
- a podcast desk with two mics and pop filters;
- a glowing ON AIR sign;
- the brand logo on the back wall;
- a mint plant.

Cutaway gags (the literal meaning shown) use a "thought-bubble wipe" and return to the desk.

## Reel structure (30–40 s, 9:16)

| Time | Beat | What happens |
|---|---|---|
| 0–2 s | Hook | Jay's slip, burned in on screen. June freezes. |
| 2–12 s | Setup | Jay tells a confident everyday story with the slip in it. |
| 12–22 s | Literal turn | June takes the slip at face value; a cutaway shows the literal meaning. |
| 22–30 s | Fix | June's one-line rule (lower-third card), the ✗ wrong → ✓ right card, and Jay repeats it. |
| 30–36 s | Button | Jay over-corrects, slips again, or makes a callback, cutting back to the opening frame (a loop). |
| 36–38 s | End card | Logo + "Get the basics right." |

On-screen conventions:
- Captions are always burned in; most people watch muted.
- The slip is shown in red and struck through once the fix lands; the fix in green with a ✓.
- The rule card is the lesson's wording, in plain words.
- Never show lesson numbers, chapter names or app screens.

Sound conventions:
- a record scratch on the freeze;
- a soft "ding" on the fix;
- a light comic sting on the button;
- music only from the platform's library.

## Hooks (`hook_type`)

| Value | First frame and line |
|---|---|
| `slip-cold-open` | Open straight on Jay saying the slip. |
| `reaction-freeze` | Open on June's frozen face, then the slip. |
| `pov` | On-screen "POV: …" sets a relatable scene, then the slip. |
| `viewer-question` | On-screen "Do you say this?" over the slip. |
| `overheard` | "Things I heard this week:" then the slip. |

Each script has three hook variants. Post the one marked ★; the other two are ready-made ad variations.

## Comic devices (`comic_device`)

| Value | How it works |
|---|---|
| `literal-take` | June answers what the words literally say ("Myself Jay": who else is here?). |
| `meaning-flip` | The slip says the opposite or something embarrassing ("I'm so boring"). |
| `escalation` | Jay doubles down, and the slip snowballs. |
| `over-correction` | Jay fixes it, then applies the fix where it doesn't belong. |
| `mimic-back` | June talks the same way back until Jay hears it. |
| `sound-twist` | The rule depends on sound, not spelling, and trips Jay twice. |
| `role-play` | June plays the other person in Jay's story. |
| `parody` | A familiar format (talent-show judge, news anchor) without copying a real show. |
| `group-chat` | The joke plays out in a fictional chat on screen. |
| `callback` | The button pays off a line from the setup. |

## Life contexts (`context`)

`meeting-people`, `home-family`, `work-office`, `friends-social`, `love-dating`, `study-exams`, `travel-commute`, `messages-online`, `events-celebrations`, `shopping-money`, `health-fitness`, `entertainment`.

To add a value, add it here and to the list in `scripts/reel-check.js`.

## Redundancy rules (enforced by `npm run reels:check`)

- **No repeated slip.** A wrong sentence never repeats, or contains, another reel's wrong sentence. Case and punctuation are ignored.
- **Lesson reuse.** A lesson is reused only after 10 reels, and never again with the same context.
- **Rotation.** In any 5 consecutive reels, a context or a comic device appears at most twice.
- **Lesson must ship, title must match.** The lesson must be registered in the app, and `lesson_title` must match its title.

## Guardrails

- **Laugh with Jay, never at him.** June normalises the slip ("half the office says this").
- **Never mock** an accent, region, community, age or job.
- **Don't "correct" accepted forms.** Skip anything that is standard in Indian English or fine in casual speech. If in doubt, leave it out.
- **No promises** of fluency, scores or time ("fluent in 7 days").
- **No real people, brands, shows or apps.** Say "the chat", not a messaging app's name.
- **English only on screen and in dialogue.**
- **One slip per reel,** so the reel binds cleanly to one lesson. The button may reuse the same rule.

## End card and call to action

- **End card:** the brand logo (`assets/brand/app-logo.png`) on lavender, with "Get the basics right." and a small "On Google Play".
- **Caption call to action:** "Get the basics right. Link in bio."
- **Story link sticker:** the same line.
- **Play link per reel** (per-reel installs show in Play Console's acquisition reports):

  ```
  https://play.google.com/store/apps/details?id=com.kuhedu.learnenglishbitbybit&referrer=utm_source%3D{instagram|youtube}%26utm_medium%3D{reel|story}%26utm_campaign%3Dslip_R###
  ```

## Caption pattern

1. The hook again, in one line, with one emoji at most.
2. The rule in one sentence (the lesson's wording).
3. A comment prompt, e.g. "What's the slip your boss always makes? 👇"
4. "Get the basics right. Link in bio."
5. 5–8 hashtags: #SlipHappens #EnglishGrammar #SpokenEnglish #LearnEnglish #GrammarTips, plus 1–3 for the context (#OfficeLife, #WeddingSeason …).

## Story companion (3 frames, about 15 s)

1. **Quiz sticker:** "Which would you say?" with the slip and the fix as options. The quiz results show which slips people get wrong; use them to pick the next reels.
2. **June's answer card:** the fix + the rule line.
3. **Link sticker:** "Get the basics right", using the story UTM.

## Organic first, then paid

- **Check at 72 hours.** Promote a reel when it reaches:
  - 3-second hold ≥ 60%;
  - average watch ≥ 50%;
  - (saves + shares) ÷ reach ≥ 2%.
- **Where to run winners:** as creatives in a Meta app-install campaign, and as 9:16 video assets in a Google App Campaign (Shorts, Play, YouTube).
- **Test hooks with the two unposted variants.** Keep the winning hook type in mind for the next batch.
- **Track installs** per `utm_campaign` in Play Console.

## Script template

```markdown
---
id: R0XX
title: Short Name
lesson: 1.2.14
lesson_title: Noun Usage and Common Errors
slip_wrong: "Raju is one of my best friend."
slip_right: "Raju is one of my best friends."
rule_line: "After one of, use a plural noun."
context: events-celebrations
comic_device: escalation
hook_type: slip-cold-open
status: draft
posted_on: ""
utm_campaign: slip_R0XX
---

# R0XX · Short Name

## Hook variants
1. ★ …
2. …
3. …

## Beats
| Time | Who | Line | Animation | On-screen text | SFX |
|---|---|---|---|---|---|
| 0–2 | … | … | … | … | … |
| 36–38 | — | — | End card | Get the basics right. | sting |

## End card
## Caption
## Story
## Metrics
```
