// yt-upload config for the Slip Happens reels (youtube-uploader, a separate repo at ../../../youtube-uploader).
//   npm run reels:upload -- R004 --dry-run      show exactly what would be uploaded
//   npm run reels:upload -- R004                upload (asks first)
//   npm run reels:upload -- sync                after you publish in YouTube Studio: marks the script posted
//
// The adapter turns a reel id into an upload manifest from the reel's own script (title hook and caption),
// out/R###.mp4 and its cover, the Play Store link (with UTM) and the Follow-us links in studio/.env.social.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const REELS = import.meta.dirname;
const ROOT = path.join(REELS, "..", "..");
const SCRIPTS = path.join(REELS, "scripts");
const PACKAGE = "com.kuhedu.learnenglishbitbybit"; // app.json android.package (unchanged by the rebrand)
const PLAY_NAME = "Kuhedu Learn - Master English";

export function scriptFile(id) {
  if (!/^R\d{3}$/.test(id))
    throw new Error(`"${id}" isn't a reel id (R001, R002, …)`);
  const f = readdirSync(SCRIPTS).find(
    (n) => n.startsWith(`${id}-`) && n.endsWith(".md"),
  );
  if (!f) throw new Error(`no script for ${id} in marketing/reels/scripts/`);
  return path.join(SCRIPTS, f);
}

/** Frontmatter as { key: value } (values unquoted), like scripts/reel-check.js reads it. */
export function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---/.exec(text);
  if (!m) throw new Error("script has no frontmatter");
  return Object.fromEntries(
    m[1]
      .split("\n")
      .filter((l) => /^\w+:/.test(l))
      .map((l) => {
        const i = l.indexOf(":");
        return [
          l.slice(0, i).trim(),
          l
            .slice(i + 1)
            .trim()
            .replace(/^"(.*)"$/, "$1"),
        ];
      }),
  );
}

/** Sets (or adds, after posted_on) a frontmatter key, keeping everything else byte-for-byte. */
export function setFrontmatter(text, key, value) {
  const line = `${key}: "${value}"`;
  const re = new RegExp(`^${key}:.*$`, "m");
  const end = text.indexOf("\n---", 4);
  if (re.test(text.slice(0, end))) return text.replace(re, line);
  return text.replace(/^posted_on:.*$/m, (l) => `${l}\n${line}`);
}

/** The script's "## Caption" lines. */
export function captionLines(text) {
  const start = text.search(/^## Caption$/m);
  if (start < 0) throw new Error('script has no "## Caption" section');
  const after = text.slice(start).split("\n").slice(1);
  const end = after.findIndex((l) => l.startsWith("## "));
  return (end < 0 ? after : after.slice(0, end))
    .map((l) => l.trim())
    .filter(Boolean);
}

function socialLinks() {
  const env = readFileSync(path.join(REELS, "studio", ".env.social"), "utf8");
  const get = (k) => new RegExp(`^${k}=(.*)$`, "m").exec(env)?.[1]?.trim();
  // YouTube itself is left out: the viewer is already there.
  return [
    ["Instagram", "INSTAGRAM"],
    ["LinkedIn", "LINKEDIN"],
    ["X", "X"],
    ["Facebook", "FACEBOOK"],
  ]
    .map(([name, k]) => [name, get(`CLICKABLE_SOCIAL_${k}`)])
    .filter(([, url]) => url);
}

export const playLink = (campaign) =>
  `https://play.google.com/store/apps/details?id=${PACKAGE}&referrer=${encodeURIComponent(`utm_source=youtube&utm_medium=shorts&utm_campaign=${campaign}`)}`;

/** id → manifest (the generic options are in `defaults` below). */
export function reelManifest(id, { dryRun = false } = {}) {
  const text = readFileSync(scriptFile(id), "utf8");
  const fm = frontmatter(text);
  const notes = [];
  if (fm.status === "draft") {
    const msg = `${id} is still a draft: watch out/${id}.mp4 and set status: approved in its script before uploading`;
    if (!dryRun) throw new Error(msg);
    notes.push(msg);
  }
  const [hook, ...rest] = captionLines(text);
  const hashtags = rest.filter((l) => l.startsWith("#")).join(" ");
  const body = rest.filter(
    (l) => !l.startsWith("#") && !/link in bio/i.test(l),
  );
  const episode = Number(id.slice(1));
  const description = [
    hook,
    ...body,
    "",
    `Slip Happens, episode ${episode}: one everyday English slip, fixed in under a minute.`,
    `Get the basics right with ${PLAY_NAME} on Google Play:`,
    playLink(fm.utm_campaign || `slip_${id}`),
    "",
    "Follow us:",
    ...socialLinks().map(([name, url]) => `${name}: ${url}`),
    "",
    // The reels are voiced with the free ElevenLabs plan, whose terms require this credit.
    "Voices: ElevenLabs (elevenlabs.io)",
    "",
    `${hashtags} #Shorts`.trim(),
  ].join("\n");
  const tags = [
    ...new Set(
      [
        ...hashtags
          .split(/\s+/)
          .filter(Boolean)
          .map((h) => h.replace(/^#/, "")),
        "English grammar",
        "spoken English",
        fm.lesson_title,
        "Kuhedu",
        PLAY_NAME,
      ].filter(Boolean),
    ),
  ];
  return {
    file: `out/${id}.mp4`,
    thumbnail: `out/covers/${id}.png`,
    title: `${hook} #Shorts`,
    description,
    tags,
    notes,
  };
}

export default {
  profile: "kuhedulearn",
  // Set to true once YouTube has audited the API project (then uploads can be public and scheduled directly).
  audited: false,
  ledger: "./youtube-uploads.json",
  defaults: {
    categoryId: "27", // Education
    defaultLanguage: "en",
    privacy: "public",
    madeForKids: false,
    syntheticMedia: false, // cartoon characters: not realistic altered content
    short: true,
    playlist: {
      title: "Slip Happens",
      description:
        "Everyday English slips, fixed in under a minute. By Kuhedu.",
      privacy: "public",
    },
  },
  resolve: (id, ctx) => reelManifest(id, ctx),

  // Uploaded (private until you publish it in Studio): remember the link in the script.
  afterUpload(id, entry) {
    const f = scriptFile(id);
    writeFileSync(
      f,
      setFrontmatter(readFileSync(f, "utf8"), "youtube_url", entry.url),
    );
  },

  // Public now (yt-upload sync): the reel is posted. Date in India time, then refresh the registry.
  onPublished(id, entry) {
    const f = scriptFile(id);
    const day = new Date(entry.publishedAt).toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });
    let text = readFileSync(f, "utf8");
    text = setFrontmatter(text, "status", "posted").replace(
      /^status: "posted"$/m,
      "status: posted",
    );
    text = setFrontmatter(text, "posted_on", day);
    writeFileSync(f, text);
    execFileSync(
      "node",
      [path.join(ROOT, "scripts", "reel-check.js"), "--write-registry"],
      { cwd: ROOT, stdio: "inherit" },
    );
  },
};
