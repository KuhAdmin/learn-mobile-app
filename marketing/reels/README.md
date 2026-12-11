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
- **`scenes/R###.json`:** poses and the cutaway gag for each row of a script's Beats table (see Producing a reel).
- **`studio/`:** the renderer, a separate package (Remotion + local voices). It never ships in the app.
- **`out/`:** rendered videos (not committed).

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
8. **Write the scene file and render** (see Producing a reel). Watch the whole video, then approve it with `npm run reels:approve -- R###` (sets `status: approved` and refreshes the registry).
9. **Post it:**
   - **YouTube:** upload with `npm run reels:upload -- R###` (see Posting to YouTube), publish it in YouTube Studio, then run `npm run reels:upload -- sync`.
   - **Facebook and Instagram:** run `npm run reels:fb -- R###` (see Posting to Facebook and Instagram). It goes live straight away.

   The first platform to go live sets `status: posted` and `posted_on` and refreshes the registry. Fill in the Metrics table later.

## Producing a reel

Everything runs on this Mac except the voices, which come from ElevenLabs. The local Kokoro voices are a free fallback.

**One-time setup:**
- Run `npm --prefix marketing/reels/studio install`. It needs ffmpeg, which `art:cutout` already uses.
- Put your ElevenLabs API key in `marketing/reels/studio/.env.local` as `ELEVENLABS_API_KEY=sk_…`. That file is never committed.

**Render:**

```sh
npm run reels:render -- R001             # → marketing/reels/out/R001.mp4
npm run reels:render -- R001 --stills    # also writes one frame per row to out/stills/R001/ for a quick look
npm run reels:render -- --all            # every reel that has a scene file
```

**Output:** 1080×1920, 30 fps, H.264 with AAC at 48 kHz, loudness about −14 LUFS. Each render takes about 40 s.

**Steps in a render:**
1. **Read the script.** The Beats table is the timeline. Each row's Line is spoken, captions are burned in, and the fix card comes from the row whose On-screen text is `✗ wrong → ✓ right · Card: rule`.
2. **Voice the lines.** `studio/voices.json` picks the provider and the voices.
   - **ElevenLabs** (default): model `eleven_v3`, which performs audio tags such as `[excited]`, `[laughs]` and `[sighs]`. Voices: June `kvQSb3naDTi3sgHwwBC1`, Jay `P1bg08DkjqiVEzOn76yG`.
   - **Kokoro:** free and offline, but flat. Use it for a quick draft with `REEL_VOICES=kokoro npm run reels:render -- R001`.
   - Every line is cached in `studio/.cache/tts/`, so a re-render only pays for lines that changed.
3. **Time it.** Timing follows the audio, so the reel is as long as the lines take. The renderer warns outside 30–45 s.
4. **Animate.** The mouths move with the voice's loudness. June and Jay blink and breathe, and take the pose the scene file gives them.
5. **Lay out the text in one reading zone.** All on-screen text sits in a single column at the top. There's one card at a time (the hook banner, the cutaway bubble, or the fix card with its rule), with word-pop captions under it. When a card appears, the set (characters, desk, mics) slides down just far enough to clear it, and slides back up when the card goes. The mouths always stay above the platforms' bottom overlay. A countdown to the end card runs in the top-right corner.
6. **Add sound and music.** Sound effects are read from the SFX column: record scratch, ding, sting, boing, pop, whoosh, thud, chime, buzzer, beep and sad trombone. Labels with no match (a moo, a crowd) are listed and skipped. No music is baked in; add it from the platform's library when posting.

**Scene file:** `scenes/R###.json` has one entry per Beats row, in order, or `null` for the defaults (speaker talks, the other listens).

```json
{ "rows": [
  { "jay": "wave", "june": "freeze" },
  null,
  { "jay": "peek", "june": "eyebrow", "cutaway": {
      "bg": "#DDF5EC",
      "items": [
        { "emoji": "🪑", "x": 0.22, "y": 0.62, "size": 0.26 },
        { "character": "jay", "pose": "wave", "x": 0.55, "y": 0.6, "size": 0.38, "delay": 0.15, "bob": true }
      ] } }
] }
```

- **June's poses:** `talk`, `listen`, `smile`, `freeze` (mug in both hands), `eyebrow`, `point`, `lean-in`, `double-take`, `toast`, `look-around`, `laugh`, `shrug`, `wide`.
- **Jay's poses:** `talk`, `listen`, `wave`, `wide` (arms spread), `proud`, `thumbs-up`, `peek`, `double-take`, `spell`, `shrug`, `confused`, `count`.
- **Cutaway:** shows the literal meaning in a thought bubble that grows out of the speaker.
  - Items are Noto emoji, or a small June or Jay in any pose.
  - `x`, `y` and `size` are fractions of the bubble.
  - `delay` is in seconds.
  - Optional: `rotate`, `flip`, `label`.
- **`say`:** the line as the voice should perform it, with audio tags, e.g. `"say": "[excited] Hi everyone, myself Jay!"`.
  - Without `say`, the voice reads the script line as written.
  - Its words must match the script line, so captions and speech can't drift. The build stops if they don't.
  - Keep tags to one or two per line, at the start of a phrase.
- **Banners:** a row's On-screen text shows as a banner at the top. Override it with `"banner": "…"`, or hide it with `"banner": null`.
- **When it's required:** `reels:check` requires a scene file once a script's status is `approved` or `posted`.

**Licences:**

| Part | Licence |
|---|---|
| Remotion | Free for individuals and companies of up to 3 people. A larger team needs a [company licence](https://www.remotion.pro/license). |
| ElevenLabs voices | Commercial use needs a paid plan. The free plan is non-commercial and must credit ElevenLabs. |
| Kokoro-82M voices (fallback) | Apache-2.0 |
| Noto Emoji | Apache-2.0 |
| Nunito font | OFL |
| Sound effects | Synthesised with ffmpeg, so they're our own |

## Posting to YouTube

Reels go to YouTube Shorts through **yt-upload**. It's a separate, reusable repo, `../youtube-uploader` (a sibling of this app's folder), linked into the studio.

- **Adapter:** [yt-upload.config.mjs](yt-upload.config.mjs). It builds each upload from the reel's script:
  - **Title:** the Caption hook plus `#Shorts`.
  - **Description:** the Caption body, then the Play link with `utm_source=youtube&utm_medium=shorts&utm_campaign=<utm_campaign>`, the Follow-us links from `studio/.env.social`, the ElevenLabs credit (the free plan requires it) and the hashtags.
  - **Files:** the video `out/R###.mp4` and the cover `out/covers/R###.png` as the thumbnail.
  - **Playlist:** "Slip Happens".

```sh
npm run reels:upload -- R004 --dry-run   # exactly what would be posted; no network
npm run reels:upload -- R004             # upload (asks first)
npm run reels:upload -- sync             # after publishing in YouTube Studio: status → posted, posted_on, registry
npm run reels:upload -- finish R004      # retry the thumbnail or playlist
npm run reels:upload -- auth             # one-time Google sign-in (opens a browser)
```

- **Approved reels only.** A `draft` reel is refused; the dry run only warns. Approve it with `npm run reels:approve -- R###` once you've watched it.
- **Private until the audit.** Until YouTube audits our API project (`audited: false` in the config), uploads land **private**. Publish or schedule them in YouTube Studio, then run `sync`.
- **What an upload records.** It adds `youtube_url` to the script's frontmatter. `sync` sets `status: posted` and `posted_on` once the video is public.
- **Ledger.** `youtube-uploads.json` records what was uploaded, so a re-run never double-posts. It's committed and holds no secrets.
- **Credentials** live only in `~/.config/yt-upload/kuhedulearn/`, never in this repo. Setup is in `../youtube-uploader/README.md` → "One-time setup".
- **Claude.** The `youtube-upload` skill (`.claude/skills/youtube-upload/`) runs the same flow and always confirms before uploading.

## Posting to Facebook and Instagram

Reels go to the Facebook Page and the linked Instagram account through **fb-upload**. It's a separate, reusable repo, `../fb-uploader` (a sibling of this app's folder), linked into the studio. One command posts to both, **publicly and straight away**. There's no Studio step, so nothing like YouTube's `sync` is needed.

- **Adapter:** [fb-upload.config.mjs](fb-upload.config.mjs). It builds each post from the reel's script:
  - **Facebook description:** the Caption, with "Link in bio" replaced by the clickable Play link (`utm_source=facebook&utm_medium=reels&utm_campaign=<utm_campaign>`). Then the Follow-us links (all but Facebook), the ElevenLabs credit and the hashtags.
  - **Instagram caption:** the Caption as written, "Link in bio" included, because caption links aren't clickable there. Then the episode line, the ElevenLabs credit and the hashtags. The Play link must be in the Instagram bio.
  - **Files:** the video `out/R###.mp4`. On Facebook the cover `out/covers/R###.png` becomes the thumbnail. On Instagram the cover is frame 0, which is the same "EPISODE n" cover.

```sh
npm run reels:fb -- R004 --dry-run   # exactly what would be posted; no network
npm run reels:fb -- R004             # post to both (asks first); run it again to finish anything still processing
npm run reels:fb -- auth             # one-time Meta sign-in (paste a token from the Graph API Explorer)
```

- **Approved reels only**, as for YouTube.
- **What a post records.** It adds `facebook_url` and `instagram_url` to the script's frontmatter. The first platform to go live (YouTube or Facebook/Instagram) sets `status: posted` and `posted_on`, and the registry is refreshed.
- **Ledger.** `fb-uploads.json` records each step, so a re-run never double-posts. It's committed and holds no secrets.
- **Credentials** live only in `~/.config/fb-upload/kuhedulearn/`, never in this repo. Setup is in `../fb-uploader/README.md` → "One-time setup".
- **Claude.** The `facebook-upload` skill (`.claude/skills/facebook-upload/`) runs the same flow and always confirms before posting.

## Characters (model sheet)

Both are drawn in the app's lesson-art style: flat colours, clean outlines and the pale mint blob behind a figure. Colours come from the app itself (`src/theme/tokens.ts`), not the logo: pale aqua background (#EBF5F7), path teal (#2A9D8F) for the desk, pills and countdown, mint (#9FD3C7) and salmon (#F2A08B) accents, and the app's wrong-answer colour (#D9694F) for ✗, the slip squiggle and ON AIR. `studio/src/theme.ts` holds them; `pipeline/palette.test.ts` fails on the old logo lavender/purple.

**June (host)**
- Late twenties, curly hair in a high bun, round glasses.
- Salmon cardigan over a white tee; teal over-ear headphones.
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
- a podcast desk with two mics and pop filters, the full Kuhedu "Learn" logo on a white tile at the front (visible from frame 0, so it is on every cover);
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

- **Cover (frame 0):** every reel opens on an "EPISODE n" pill and the script's `title` (with a red squiggle), fully drawn on the first frame so it works as the thumbnail. It leaves after about 0.5 s while the first line is already playing, so no time is added. Every render also saves it as `out/covers/<id>.png` (1080×1920, no alpha) for platforms that take an uploaded cover (Instagram, YouTube). Episode numbers come from the id (R001 → 1); titles must be unique, which the tests check.
- **End card (3.2 s):** the Kuhedu "Learn" lockup (`assets/brand/learn-logo.png`) on the app's pale aqua, "Get the basics right.", "Grammar Made Easy by Kuhedu", our "Get it on Google Play" badge and the "Follow us" row. The usernames come from `studio/.env.social`; blank ones are hidden. See "End cards" in `marketing/creatives/README.md`.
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
