# Product marketing creatives

## Play Store screenshots (`play-store/`)

Eight phone screenshots for the Play Store product page (8 is the maximum). Each one is a real app screen in a drawn phone frame on a 1080×1920 (9:16) canvas, under a learning-outcome caption.

| Path | What it is |
|---|---|
| `slides.json` | The 8 slides in carousel order: raw file, which screen to capture, caption, sub-caption, background accent |
| `raw/` | Full-screen captures from the Android emulator (1080×2400). Committed. |
| `out/` | Finished 1080×1920 (9:16) opaque PNGs. **These get uploaded.** Committed. |
| `out-16x9/` | The same 8 slides as 1920×1080 (16:9) landscape: phone on the left, caption on the right. Play accepts landscape phone screenshots. Committed. |
| `preview/` | Layout previews with placeholder screens. Gitignored. |

### Capture the raws (Android emulator)
1. Boot `Medium_Phone_API_33` (1080×2400) and run the app: `npx expo run:android`.
2. Clean up the status bar with demo mode (9:41, full battery and signal, no notification icons):
   ```sh
   adb shell settings put global sysui_demo_allowed 1
   adb shell am broadcast -a com.android.systemui.demo -e command enter
   adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0941
   adb shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false
   adb shell am broadcast -a com.android.systemui.demo -e command network -e wifi show -e level 4 -e mobile show -e level 4
   adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false
   ```
3. Get a realistic learner. Go through onboarding with a sample name, then play a few lessons so the path shows progress. The dev-only "Unlock all lessons" (`__DEV__` builds) helps reach later lessons; it must never appear in a screenshot.
4. For each slide, open the screen named in `slides.json` and save it:
   `adb exec-out screencap -p > marketing/creatives/play-store/raw/01-path.png`
5. Leave demo mode: `adb shell am broadcast -a com.android.systemui.demo -e command exit`.

### Build
```sh
npm run creatives:store                 # all 8, both orientations → play-store/out/ and out-16x9/ (fails if a raw is missing)
npm run creatives:store -- --only=16x9  # just the landscape set (or --only=9x16)
npm run creatives:store -- 3 5          # just slides 3 and 5
npm run creatives:store -- --preview    # missing raws drawn as placeholders → play-store/preview/
```
The renderer is the `StoreShot` composition in the reel studio (`marketing/reels/studio/src/store/`). Run `npm --prefix marketing/reels/studio install` once first. `npm --prefix marketing/reels/studio test` checks the slide list:
- exactly 8 slides
- captions fit in 2 lines
- alternating accents
- each raw is portrait

### Caption rules
- Lead with what the learner gains, in plain English. *Highlight* one phrase with `*…*`.
- No rankings, prices, awards, "free", "download" or timed promises ("fluent in 30 days"). Google Play's policy forbids them in screenshot text, and the tests reject them.
- Keep captions true to the screen underneath them.

### Look
The app palette (`src/theme/tokens.ts`) does the work:
- pale aqua `#EBF5F7` background
- mint and salmon shapes, alternating slide to slide
- Fraunces captions with the highlight in path teal `#2A9D8F`
- Inter sub-captions

The phone is drawn in CSS rather than taken from branded device art.

## Explainer video (`explainer/`)

A 34-second video of the same 8 screens with a voiceover. It is rendered twice from one timeline, so both versions match:
- `out/learn-explainer-9x16.mp4` (1080×1920): Reels, Shorts and TikTok
- `out/learn-explainer-16x9.mp4` (1920×1080): the Play Store promo video. Upload it to YouTube and paste the link into the listing.

`script.json` holds one beat per row:
- the hook
- the 8 screens, each pointing at its slide in `play-store/slides.json`, so captions stay the same as the screenshots
- the end card

Each beat has its voice line (`say`, ElevenLabs tags such as `[warmly]` allowed). Screen beats also have a `focus` for the slow pan-and-zoom, in pixels of the raw capture, and an optional `tap` ripple.

Zoom stays at 1.12× or less, because more cuts the app's side margins; the tests enforce this.

```sh
npm run creatives:explainer               # both MP4s → explainer/out/
npm run creatives:explainer -- --stills   # plus one still per beat and a contact sheet per layout (out/stills/, gitignored)
```
- **Voice:** June's ElevenLabs voice from `marketing/reels/studio/voices.json`. Clips are cached, so re-renders cost nothing until a line changes.
- **Audio:** sound effects are synthesised, and the mix is loudness-normalised to about -14 LUFS.
- **Licensing:** Play Store content is advertising, so it is voiced only with the paid ElevenLabs key, `ELEVENLABS_API_KEY_PLAYSTORE` in `marketing/reels/studio/.env.local`.
  - The free key, `ELEVENLABS_API_KEY`, is for the Slip Happens reels only.
  - Clips made with one key are never reused for the other.
  - The paid key needs the **Text to Speech** permission in ElevenLabs.
- **End card:** the Learn lockup, "Grammar Made Easy by Kuhedu" and our "Get it on Google Play" badge, not Google's badge artwork. Google's official badge may only be used under its brand guidelines.

## Announcements (`announcements/`)
- **"We're live on Google Play":** `live-on-play-9x16.png` (1080×1920, for stories, statuses and reel covers) and `live-on-play-16x9.png` (1920×1080, for LinkedIn, X, Facebook and YouTube posts). No alpha, so every platform takes them.
- Shows the Learn logo, a "NOW LIVE" pill, "Easy English Grammar by Kuhedu", the learning-path screen in a phone, our Play badge and the Follow-us row from `reels/studio/.env.social`.
- Rebuild: `npm run creatives:announce` (`reels/studio/src/announce/LiveOnPlay.tsx`, `pipeline/announce.ts`).

## Brand
- **Names:** company **Kuhedu** → app series **Learn** → series item **English Grammar**.
  - Google Play title: **"Learn Easy English Grammar"** (the store listing only).
  - Tagline everywhere else (app, videos, graphics): **"Grammar Made Easy by Kuhedu"**. Spoken: "Learn Grammar, made easy by Kuhedu".
  - Label under the installed icon: **"English Grammar"** (`app.json` `name`). The Android package id stays `com.kuhedu.learnenglishbitbybit` (the app is published).
- **Logo files** (`assets/brand/`), made from the master `kuhedu-learn-logo-master.webp`:
  - `learn-logo.png`: full lockup (K mark, "Learn", swoosh) on transparency. It's teal, so don't put it on teal; use the mark on a white tile there.
  - `learn-mark.png`: the K mark alone, for small sizes.
  - Icons: `learn-icon.png` (1024, app + iOS), `learn-adaptive-foreground.png` + `learn-monochrome.png` (Android, background #EBF5F7), `learn-play-icon-512.png` (Play listing), `learn-favicon.png`.
- **Feature graphic:** `play-store/feature-graphic.png` (1024×500, no alpha), rendered by `npm run creatives:store` (`src/store/FeatureGraphic.tsx`).
- **Colours:** the app's own palette (`src/theme/tokens.ts`), which the logo's teal and salmon already match.
- **Discontinued:** the BitbyBit logo (`app-logo.png`, `ios-icon.png`, `android-icon-foreground.png`, `play-store-icon.png`, `assets/images/learn grammar bitbybit icon 512x512 final.png`), the name "Learn Grammar BitbyBit", and the older "Learn" wordmark (`logo-wordmark.png`, `splash-brand.png`). The studio tests fail if code, slides or the explainer script use them.

## End cards (every reel and explainer)
Every video ends with our **"Get it on Google Play" badge** and a **"Follow us" row**, both drawn in our branding.
- **Usernames:** fill them in at `marketing/reels/studio/.env.social` (`SOCIAL_INSTAGRAM`, `SOCIAL_YOUTUBE`, `SOCIAL_LINKEDIN`, `SOCIAL_X`, `SOCIAL_FACEBOOK`), username only.
  - A pasted "@name" or profile URL is cleaned up too.
  - Blank platforms are hidden. If all are blank, the whole row is hidden and the render prints a warning.
  - After editing, re-render: `npm run reels:render -- R001 …` and `npm run creatives:explainer`.
- **Handles:** if all platforms share one username, a row of icons shows with that "@handle" underneath. If they differ, each platform gets its own icon-and-handle line.
- **Badge:** an ink pill reading "GET IT ON / Google Play" beside our teal play glyph (`studio/src/brand/PlayBadge.tsx`). It is not Google's badge artwork, which may not be recoloured or restyled; a test rejects official badge files.
- **Icons:** Font Awesome Free brand icons by Fonticons, Inc. ([CC BY 4.0](https://fontawesome.com/license/free)), in our colours (`studio/src/brand/socialIcons.ts`).
  - Reels use white chips with teal glyphs on the app's pale aqua.
  - Explainers use teal chips with white glyphs on aqua.
