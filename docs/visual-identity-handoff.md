# Kuhedu "Learn" visual identity: handoff for a sibling app

> **For the assistant reading this:** this file describes the visual design of an existing app, *Learn · English Grammar* by Kuhedu (Expo / React Native). Rebuild **the same look** in this project: the colours, type, shapes, layouts, journey map and illustration style. Use the exact values below; don't approximate or "improve" them. Where this project's framework differs, translate the values faithfully (CSS, Flutter, SwiftUI…). When something isn't covered, extend in the same spirit: calm aqua page, white cards with a black outline, serif headings, black pill buttons, teal for progress and salmon for warmth.

---

## 1. Personality in one paragraph
Friendly, calm and bookish, never loud. A pale aqua page carries white cards with a crisp **1.5 px black outline** and generous rounded corners. Headings are a warm **serif (Fraunces)**; everything else is a clean **sans (Inter)**. The main action is always a **solid black pill** at the bottom of the screen. **Teal** means progress and "correct"; **salmon/peach** means warmth, emphasis and "not quite". Illustrations are flat and hand-drawn-looking, with thick dark outlines and soft fills, on transparent backgrounds. There are no gradients, no drop shadows on cards, no purple, and no neon.

---

## 2. Brand and logo
- **Hierarchy:** company **Kuhedu** → app series **"Learn"** → series item (here "English Grammar"). A sibling app is another series item, such as "Learn · <Subject>". It keeps the Kuhedu K mark and the teal "Learn" wordmark, and changes only the item name.
- **Logo:** a multicolour **K mark** above a **teal "Learn" wordmark** with a teal and salmon swoosh. Ask the owner for these files (they live in the Learn repo under `assets/brand/`):
  - `kuhedu-learn-logo-master.webp`: master artwork.
  - `learn-logo.png`: full lockup, K and wordmark, transparent.
  - `learn-mark.png`: K mark only.
  - `learn-icon.png`, `learn-adaptive-foreground.png`, `learn-monochrome.png`, `learn-play-icon-512.png`: app icons, the full K + "Learn" lockup (the adaptive and monochrome ones sized inside Android's safe circle). `learn-favicon.png` (web, 48 px) is the K mark alone.
- **Logo rules:**
  - Prefer the **full lockup** over the K alone wherever it fits.
  - On teal or busy backgrounds, place the lockup on a **white tile with tight padding** (~6 px).
  - Never recolour it, and never use purple or logo-derived purples anywhere in the UI.
  - Older marks ("BitbyBit", the old "Learn" wordmark) are discontinued. Never use them.
- **Tagline pattern:** "Grammar Made Easy by Kuhedu", that is "<Subject> Made Easy by Kuhedu", in footers, end cards and accessibility labels.
- **Splash:** background `#EBF5F7` with the lockup centred, 220 px wide (140 px on Android).
- **Adaptive icon background:** `#EBF5F7`.

---

## 3. Colour tokens (exact)

| Token | Hex | Use |
|---|---|---|
| `bg` | `#EBF5F7` | Every page background (pale aqua). Also the splash and icon background. |
| `surface` | `#FFFFFF` | Cards, tab bar, outline buttons, inputs. |
| `ink` | `#111111` | Text, outlines, primary button fill, icons. |
| `inkMuted` | `#48595C` | Body copy, captions, secondary labels. |
| `inkSubtle` | `#7A8C90` | Inactive tab icons, hairlines inside cards, idle option borders. |
| `onInk` | `#FFFFFF` | Text and icons on black or teal fills. |
| `selectedFill` | `#CDE9E1` | Selected cards, chapter pills, lesson-name pill, active tab pill, teal word chips. |
| `accentTeal` | `#9FD3C7` | Mint accent: decorative blobs, pulse ring, legend border. |
| `pathTeal` | `#2A9D8F` | **Progress**: current path node, travelled line, progress bars, checks, "correct" borders, solid tags, small action buttons. |
| `pathTealDeep` | `#1F7A6F` | The 3D base under completed path nodes. |
| `accentSalmon` | `#F2A08B` | Warm accent: decorative blobs, "wrong" borders, final-check icon. |
| `peachFill` | `#FAD6C9` | Salmon word chips, warm tiles, filled match slots. |
| `mintCard` | `#DDF0EA` | Emphasis cards (explanations), "correct" answer fill, example sentence boxes. |
| `wrongFill` | `#FDEBE4` | "Not quite" answer fill. |
| `wrong` | `#D9694F` | Warning and "wrong" icons (alert, close-circle). |
| `star` | `#F6D488` | Star and lightbulb fills in vector icons. |
| `peachIcon` | `#F8CDBE` | Peach fill inside vector topic icons. |
| `divider` | `#CFE0E4` | Hairline dividers, tab-bar top border. |
| `disabled` | `#B3C6CA` | Disabled button fill, locked node rim, the dashed untravelled path. |
| `switchOff` | `#CCDEE2` | Progress-bar track, switch off. |
| `lockedFace` | `#F4F8F9` | Locked node face; muted "paper". |
| `mutedFill` | `#DCE6E8` | Muted (locked) icon fills. |
| `badgeIdle` | `#E6ECEE` | Idle letter badge (A, B, C) on quiz options. |

**Meaning is never carried by colour alone:** state also shows as an icon or shape (check badge, lock badge, play glyph, ✓/✗ icons, legend rows).

---

## 4. Typography
Fonts (Google Fonts): **Fraunces** 600 and 700 (serif, headings, word chips, pills) · **Inter** 400, 500 and 600 (sans, everything else).

| Style | Font | Size / line height | Colour |
|---|---|---|---|
| display | Fraunces 700 | 56 / 64 | ink |
| h1 | Fraunces 600 | 28 / 34 | ink |
| page title (path, lesson pages) | Fraunces 700 | 30 / 37–38 | ink |
| card title (course banner) | Fraunces 700 | 19 / 24 | ink |
| key takeaway | Fraunces 700 | 20 / 26 | ink |
| title | Inter 600 | 16 / 22 | ink |
| label | Inter 500 | 15 / 20 | ink |
| body | Inter 400 | 15 / 22 | inkMuted |
| lesson body | Inter 400 | 16 / 25 | ink |
| caption | Inter 400 | 13 / 18 | inkMuted |
| button | Inter 600 | 17 / 22 | onInk |
| tab label | Inter 500 | 12 | ink (active) / inkSubtle |
| legend / overline | Inter 600 | 11, letter-spacing 0.8, UPPERCASE | ink |

- Serif goes on **content words**: page titles, word chips, the lesson-name pill, tile labels, counters such as "3 / 8".
- Sans goes on **interface**: buttons, labels, body, captions.
- Respect the OS font scaling. Cap it (×1.2–1.3) only on tight elements such as pills, banners and headers.

---

## 5. Shape, spacing and sizes
- **Spacing scale:** 4 · 8 · 12 · 16 · 24 · 32 (xs, sm, md, lg, xl, xxl).
- **Page gutter:** 24.
- **Corner radii:** card **18** · block/large card **24** · pill **999**. Small chips use 8–14; checkboxes use 5.
- **Outline:** **1.5 px solid ink** on cards, pills, option cards, outline buttons and selection indicators. Path nodes use 2 px.
- **Heights:** primary button **52** · option pill **50** · minimum touch target **44** · touch hit-slop **12**.
- **No shadows on cards.** Depth comes from the outline and, on path nodes only, a solid "lip" (§8).
- **Pressed feedback:** opacity 0.85–0.9 and scale 0.98–0.99. Path nodes sink onto their base instead.

---

## 6. Core components

**Screen shell**
- Page background `bg`, with the safe area respected.
- An optional header row (52 high, with a back chevron at 30 px, ink).
- A scrollable body with a 24 gutter, 16 top padding and no scrollbar.
- The **footer is pinned to the bottom**, also on `bg`, and holds the primary action. Its bottom padding is max(safe-area, 16) + 8.

**Primary button**
- A **black pill** (`ink`), 52 high, with white Inter 600 17 text.
- Optional leading art and an optional trailing white icon (e.g. arrow-right).
- Disabled: fill `#B3C6CA`.
- One per screen, always in the footer.

**Outline button:** white pill, 1.5 px ink border, Inter 500 15 label, optional 20 px ink icon. For secondary actions such as "Review lesson".

**Round icon button:** a black 56 px circle with a white 24 px icon. Used for the carousel "next".

**Option card**, for selectable choices:
- White, radius 18, 1.5 px ink border, 12–16 padding.
- Layout: icon (24, or 34 for large) · title / subtitle · selection indicator.
- **Selected = fill `#CDE9E1`.** Disabled = 45 % opacity.

**Option pill:** a single-line choice, 50 high, white, pill-shaped, with a radio on the right.

**Selection indicators**, all 1.5 px ink:
- check-circle: 24 round, filled ink with a white check when selected;
- checkbox: 22 square, radius 5;
- radio: 24 ring with a 12 px ink dot.

They pop in with a 160 ms zoom.

**Page dots:** 7 px dots. The active one stretches to a 20 px pill and follows the swipe; inactive dots are at 25 % opacity.

**Sparkle accent:** three short **teal strokes** (2.5 px, round caps) to the upper right of big headings ("Your Learning Path ✳"). Decorative only.

**Tab bar**
- White, with a hairline `divider` top border and 6 top padding. It sits in the layout flow, never floating over content.
- Icons are 24 px. The **active icon sits on a 56×30 pill filled `#CDE9E1`** and uses the filled glyph in ink. Inactive icons are outline glyphs in `inkSubtle`.
- Labels: Inter 500 12.
- Tabs: Learn (home-variant) · Practice (pencil) · Profile (account).

**Icons:** Material Community Icons. Use outline variants by default and filled ones for active or selected states.

---

## 7. Page layouts

**Onboarding / intro**
- A centred illustration, about 68 % of the screen width and at most 280 high.
- Below it, an h1 title (centred) and a body paragraph (centred).
- Footer: a black "Continue" or "Get started" pill. Questions use option cards or pills.

**Lesson top bar**
- Back chevron (32) · course illustration (34 high) · **1.5 px × 28 black vertical divider** · course name (Fraunces 700 17, one line).
- On the right, an **outlined counter pill** (Fraunces 700 15), such as "3 / 8", "Check 1/2" or "Quiz 1/4".

**Lesson page**, top to bottom, with gaps of 16:
1. **Lesson-name pill:** fill `#CDE9E1`, Fraunces 600 16.
2. **Page title:** Fraunces 700 30, with the sparkle.
3. Body text.
4. Then blocks:
   - **Card:** white, radius 24, ink outline, padding 16.
   - **Info card:** an icon column 52 wide, then a 1.5 px ink divider, then text. The emphasis version is filled `#DDF0EA`.
   - **Word chips:** Fraunces 700 on teal (`#CDE9E1`) or salmon (`#FAD6C9`) washes, radius 8–14, never outlined. A legend row with swatches names the groups.
   - **Tiles:** two per row, alternating mint (`#DDF0EA`, teal icon) and peach (`#FAD6C9`, `#D9694F` icon), radius 18.
   - **Solid tag:** a teal pill with white Inter 600 14 text.
   - **Soft tag:** a `#CDE9E1` pill with Fraunces 600 15 text.
   - **Warning card:** alert icon in `#D9694F`; wrong vs right lines.
   - **Key takeaway:** Fraunces 700 20.
   - **Art** sits centred under the text: panoramic art spans the page, square art is narrower.

**Footer CTA**
- Usually "Continue".
- Before a short quiz: **"Quick Check"** with a clipboard-check icon in `#CDE9E1`.
- Before the final quiz: **"Take Final Check"** with a bullseye icon in `#F2A08B`.
- At the end: "Finish".

**Question screen**
- Lesson pill, then the title, then a meta line ("Quick check · 2 questions") with a small teal clipboard icon.
- **Answer options:**

  | State | Fill | Border | Badge |
  |---|---|---|---|
  | idle | white | `inkSubtle` | `#E6ECEE` |
  | correct | `#DDF0EA` | `pathTeal` | `#CDE9E1` |
  | wrong | `#FDEBE4` | `accentSalmon` | `#FAD6C9` |
  | others, after answering | white | `divider` | `#E6ECEE` |

- Feedback reads **"Correct!"** or **"Not quite."**, followed by an emphasis info card titled "Explanation" with a lightbulb icon (`#F6D488`).
- Small action buttons, such as "Check", are teal pills.

**Result screen:** black "Back to path →" pill, with an outline "Review lesson" button under it.

---

## 8. The journey map ("Your Learning Path")

A single vertical, scrollable, **winding path** of round lesson nodes, in the style of popular language-learning apps. It has no titles on the path itself.

**Pinned header**
- "Your Learning Path" in Fraunces 700 30, with the sparkle.
- Under it, "Course N of M" in Inter 500 15, `inkMuted`.
- Then an **8 px progress track** (`#CCDEE2`, radius 4) with a **teal fill**, animated over 300 ms.
- A hairline divider underneath.
- The course number follows whichever course is scrolled into view.

**Hierarchy:** Course → Chapter → Lesson. A small centred legend chip near the top reads "COURSE → CHAPTER → LESSON". It's a white pill with a hairline `#9FD3C7` border, Inter 600 11 uppercase, and arrow icons between the words.

**Course banner**, at the start of each course:
- A white card, radius 24, ink outline, padding 16.
- Contents: illustration (76 high, in a 92-wide column) · hairline vertical divider · "Course N · Title" (Fraunces 700 19) · description (caption) · status.
- Status reads "3 of 12 topics · 25%", "Completed" (teal check-circle) or "Locked" (lock icon).
- **The current course's banner is filled `#CDE9E1`.**
- There's a 32 gap before each banner after the first.

**Chapter marker:**
- A centred pill, "Chapter N" (Inter 600 17), filled `#CDE9E1`, ink outline, on a row 84 high.
- The path line runs behind it.
- On every other chapter, a large faint **blob** (170×220, 35 % opacity) peeks in from the edge, alternating between salmon on the right and mint on the left. Keep these sparse on purpose.

**Lesson nodes**, on rows 100 high:
- Node diameter **68**, or **76** for the current lesson. Each node has a **solid "lip" 5 px deep** underneath, a darker circle offset downward, so it looks like a 3D button. Pressing sinks the face onto the lip.
- Horizontal zig-zag offsets from the centre, repeating every 8 lessons: **0, 44, 72, 44, 0, −44, −72, −44**.

  | State | Face | Rim (2 px) | Lip | Content |
  |---|---|---|---|---|
  | current | `#2A9D8F` | ink | ink | white **play** icon (40, nudged 4 px right), plus a **breathing pulse ring** in `#9FD3C7` |
  | completed | `#CDE9E1` | `#2A9D8F` | `#1F7A6F` | topic icon, plus a **teal check badge** |
  | available | white | ink | ink | topic icon |
  | locked | `#F4F8F9` | `#B3C6CA` | `#B3C6CA` | topic icon in muted greys, plus a **white lock badge** |

- **Badges:** 26 round with a 2 px border, at the bottom right of the node (right −4, bottom −2), with a 14 px icon.
- **Pulse ring:** 1.6 s loop, scale 1 → 1.35, opacity 0.45 → 0. If the OS asks for reduced motion, the ring is static instead, at scale 1.18 and opacity 0.35.
- **Topic icons:** custom vectors on a 48 grid, drawn at 40 px: star, puzzle, "Aa", layers, magnifier, open book. They have a thick ink outline and a soft accent fill (mint, salmon, peach, star yellow). Locked nodes use the muted palette.

**Connecting line:** smooth S-curves (cubic Béziers) between the node centres, meeting vertically at row boundaries.
- **Travelled:** solid `#2A9D8F`, 4 px, round caps.
- **Not yet reached:** dashed `#B3C6CA`, 3 px, dash 7 / 7.

**Behaviour**
- The map opens scrolled so the current lesson sits about 35 % down the screen.
- Lessons unlock strictly in order.
- Accessibility label for each node: "<lesson title>, <state>".
- After the last available lesson, a muted line reads "More lessons are on the way.", with a book-plus icon.

---

## 9. Illustration style
- **Flat colours, thick dark outlines (≈ `#2A2A35` / ink), simple shapes, dot eyes and rosy cheeks.** Cheerful but not childish.
- Use the palette above. A **pale mint blob** often sits behind a character or object.
- Every illustration has a **transparent background**: lossless WebP with alpha. Keep any white *inside* the drawing (a page, a coat, a speech bubble).
- Each picture is either a **scene in its own rounded rectangle** or an **outlined figure on transparency**. Never cut notches or holes into a picture.
- Recurring characters: **June** (skin `#D69B74`, salmon top `#F2A08B`, blush `#F09AA0`) and **Jay** (skin `#B77A52`, mint top `#9FD3C7`, blush `#E58C88`). Use them only if the sibling app is part of the same family, and ask the owner first.
- Placeholder art, when there's no picture yet: a soft square block in an accent colour holding an ink icon, with a soft oval shadow. Never a grey box.

---

## 10. Motion
- Keep it subtle and quick: selection pops 160 ms, progress fills 300 ms, the press scale is 0.98.
- One looping animation per screen at most (the current-node pulse).
- **Always honour reduced motion:** loops become static.

## 11. Accessibility (part of the look)
- Touch targets are at least 44, with a hit-slop of 12.
- Every interactive element has a role and a label. Decorative art is hidden from screen readers.
- Contrast: body text uses `inkMuted` on white or aqua; never put `inkSubtle` text on aqua for body copy.
- Answers are announced aloud ("Correct!" / "Not quite.").

---

## 12. Drop-in tokens

**React Native / TypeScript**
```ts
export const colors = {
  bg: '#EBF5F7', surface: '#FFFFFF', ink: '#111111', inkMuted: '#48595C', inkSubtle: '#7A8C90', onInk: '#FFFFFF',
  selectedFill: '#CDE9E1', accentTeal: '#9FD3C7', pathTeal: '#2A9D8F', pathTealDeep: '#1F7A6F',
  accentSalmon: '#F2A08B', peachFill: '#FAD6C9', mintCard: '#DDF0EA', wrongFill: '#FDEBE4', wrong: '#D9694F',
  star: '#F6D488', divider: '#CFE0E4', disabled: '#B3C6CA', switchOff: '#CCDEE2', lockedFace: '#F4F8F9',
} as const;
export const fonts = { serif: 'Fraunces_600SemiBold', serifBold: 'Fraunces_700Bold', sans: 'Inter_400Regular', sansMedium: 'Inter_500Medium', sansSemiBold: 'Inter_600SemiBold' } as const;
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radii = { card: 18, block: 24, pill: 999 } as const;
export const borderWidth = 1.5;
export const sizes = { buttonHeight: 52, pillHeight: 50, hitSlop: 12, minTouch: 44, gutter: 24 } as const;
```

**CSS custom properties**
```css
:root {
  --bg:#EBF5F7; --surface:#FFFFFF; --ink:#111111; --ink-muted:#48595C; --ink-subtle:#7A8C90; --on-ink:#FFFFFF;
  --selected-fill:#CDE9E1; --accent-teal:#9FD3C7; --path-teal:#2A9D8F; --path-teal-deep:#1F7A6F;
  --accent-salmon:#F2A08B; --peach-fill:#FAD6C9; --mint-card:#DDF0EA; --wrong-fill:#FDEBE4; --wrong:#D9694F;
  --star:#F6D488; --divider:#CFE0E4; --disabled:#B3C6CA; --switch-off:#CCDEE2; --locked-face:#F4F8F9;
  --font-serif:'Fraunces',serif; --font-sans:'Inter',sans-serif;
  --r-card:18px; --r-block:24px; --r-pill:999px; --outline:1.5px solid var(--ink);
  --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:24px; --s6:32px;
}
```

---

## 13. Checklist for every new screen
- [ ] Background `#EBF5F7`; cards white with a 1.5 px ink outline; radius 18 or 24; no shadows.
- [ ] Headings in Fraunces, interface text in Inter; sizes from §4.
- [ ] One black pill CTA, pinned in the footer.
- [ ] Teal for progress and correct; salmon or peach for warmth and not-quite; never purple.
- [ ] Selected = `#CDE9E1` fill; state is also shown by an icon or shape.
- [ ] Illustrations flat, outlined and transparent; no grey placeholders.
- [ ] 44 px touch targets, labels on everything, reduced motion respected.
