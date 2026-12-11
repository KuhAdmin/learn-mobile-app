// fb-upload config for the Slip Happens reels (fb-uploader, a separate repo at ../../../fb-uploader).
//   npm run reels:fb -- R004 --dry-run      show exactly what would be posted to Facebook and Instagram
//   npm run reels:fb -- R004                post both (asks first); run it again to finish anything still processing
//
// The adapter turns a reel id into a post from the reel's own script (its "## Caption"), out/R###.mp4 and its cover,
// the Play Store link (with UTM) and the Follow-us links in studio/.env.social.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  captionLines,
  frontmatter,
  scriptFile,
  setFrontmatter,
} from "./yt-upload.config.mjs";

const REELS = import.meta.dirname;
const ROOT = path.join(REELS, "..", "..");
const PACKAGE = "com.kuhedu.learnenglishbitbybit"; // app.json android.package (unchanged by the rebrand)
const PLAY_NAME = "Kuhedu Learn - Master English";
// The reels are voiced with the free ElevenLabs plan, whose terms require this credit.
const VOICE_CREDIT = "Voices: ElevenLabs (elevenlabs.io)";

export const playLink = (campaign) =>
  `https://play.google.com/store/apps/details?id=${PACKAGE}&referrer=${encodeURIComponent(`utm_source=facebook&utm_medium=reels&utm_campaign=${campaign}`)}`;

function socialLinks() {
  const env = readFileSync(path.join(REELS, "studio", ".env.social"), "utf8");
  const get = (k) => new RegExp(`^${k}=(.*)$`, "m").exec(env)?.[1]?.trim();
  // Facebook itself is left out: the viewer is already there.
  return [
    ["YouTube", "YOUTUBE"],
    ["Instagram", "INSTAGRAM"],
    ["LinkedIn", "LINKEDIN"],
    ["X", "X"],
  ]
    .map(([name, k]) => [name, get(`CLICKABLE_SOCIAL_${k}`)])
    .filter(([, url]) => url);
}

/** id → post manifest (generic options are in `defaults` below). */
export function reelPost(id, { dryRun = false } = {}) {
  const text = readFileSync(scriptFile(id), "utf8");
  const fm = frontmatter(text);
  const notes = [];
  if (fm.status === "draft") {
    const msg = `${id} is still a draft: watch out/${id}.mp4 and set status: approved in its script before posting`;
    if (!dryRun) throw new Error(msg);
    notes.push(msg);
  }
  const [hook, ...rest] = captionLines(text);
  const hashtags = rest.filter((l) => l.startsWith("#")).join(" ");
  const body = rest.filter((l) => !l.startsWith("#"));
  const episode = Number(id.slice(1));

  // Facebook: links are clickable, so the Play link goes in place of "Link in bio".
  const description = [
    hook,
    ...body.filter((l) => !/link in bio/i.test(l)),
    "",
    `Slip Happens, episode ${episode}: one everyday English slip, fixed in under a minute.`,
    `Get the basics right with ${PLAY_NAME} on Google Play:`,
    playLink(fm.utm_campaign || `slip_${id}`),
    "",
    "Follow us:",
    ...socialLinks().map(([name, url]) => `${name}: ${url}`),
    "",
    VOICE_CREDIT,
    "",
    hashtags,
  ]
    .join("\n")
    .trim();

  // Instagram: caption links aren't clickable, so the script's "Link in bio" line stays.
  const caption = [
    hook,
    ...body,
    "",
    `Slip Happens, episode ${episode}.`,
    VOICE_CREDIT,
    "",
    hashtags,
  ]
    .join("\n")
    .trim();

  return {
    file: `out/${id}.mp4`,
    cover: `out/covers/${id}.png`,
    facebook: { description },
    instagram: { caption },
    notes,
  };
}

export default {
  profile: "kuhedulearn",
  page: "Kuhedu Learn", // the Page name (its @username is not set in the API)
  platforms: ["facebook", "instagram"],
  ledger: "./fb-uploads.json",
  defaults: {
    // Frame 0 is the reel's "EPISODE n" cover, so Instagram's cover is the first frame.
    instagram: { shareToFeed: true, thumbOffsetMs: 0 },
  },
  resolve: (id, ctx) => reelPost(id, ctx),

  // Live on a platform: keep its link in the script. The first platform to go live marks the reel posted.
  onPublished(id, platform, rec) {
    const f = scriptFile(id);
    let text = setFrontmatter(
      readFileSync(f, "utf8"),
      `${platform}_url`,
      rec.url,
    );
    if (frontmatter(text).status !== "posted") {
      const day = new Date(rec.publishedAt).toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      });
      text = setFrontmatter(text, "status", "posted").replace(
        /^status: "posted"$/m,
        "status: posted",
      );
      text = setFrontmatter(text, "posted_on", day);
    }
    writeFileSync(f, text);
    execFileSync(
      "node",
      [path.join(ROOT, "scripts", "reel-check.js"), "--write-registry"],
      { cwd: ROOT, stdio: "inherit" },
    );
  },
};
