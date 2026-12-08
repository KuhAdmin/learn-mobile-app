---
name: youtube-upload
description: Upload a rendered video to YouTube (a Short or a regular video) with the yt-upload tool. Dry-runs it, shows the user exactly what will be posted, uploads only after explicit confirmation, then reports the link and any follow-ups. Use when the user asks to upload, post or publish a video, reel or Short to YouTube, or to sync or finish an earlier YouTube upload.
---

# YouTube upload (yt-upload)

This project uploads through **yt-upload** (the `youtube-uploader` package), driven by a project config, `yt-upload.config.mjs`, whose adapter turns an item id (such as `R004`) into the title, description, tags, thumbnail and playlist.

**Find the command first.**
- Look in the project's `package.json` scripts, README or CLAUDE.md for a wrapper. In the Learn app, it's `npm run reels:upload -- <args>`.
- Otherwise run `npx yt-upload --config <path to yt-upload.config.mjs> <args>`.

## Steps

1. **Dry run.** Run `<cmd> <id> --dry-run`. It makes no network calls.
   - **Lines with ✗ block the upload.** Fix them where the data comes from: the project's script, its render, or its cover. Never fix them by editing the uploader. If the fix is the user's call, tell them.
   - **A "still a draft" note** means the user hasn't approved that video yet. Don't change its status yourself; ask whether they've watched it and want it approved.
2. **Show the user what will be posted:**
   - the title;
   - the privacy it uploads as;
   - the playlist and thumbnail;
   - the full description;
   - the warnings.
   
   Then ask for an explicit yes. Uploading publishes to the user's channel, so every upload needs its own confirmation, even if an earlier one was approved.
3. **Upload** with `<cmd> <id> --yes`, only after that yes.
   - Never add `--force` unless the user asks for it. It uploads a second copy, and the first stays on YouTube.
4. **Report back:**
   - the link and the privacy;
   - each warning, in plain words.
   
   The usual follow-ups:
   - **Private because the API project isn't audited:** the user publishes the video in YouTube Studio (or schedules it there), then you run `<cmd> sync`. Sync notices the video is public and runs the project's write-back, such as marking the script posted.
   - **Thumbnail pending** (YouTube still processing): run `<cmd> finish <id>` a few minutes later.
   - **Thumbnail refused (403):** the channel needs phone verification at youtube.com/verify, then run `<cmd> finish <id>`.
5. **If the error says "not signed in" or "sign-in expired":** the user must run `<cmd> auth` themselves, because it opens a browser for Google sign-in. In Claude Code they can type `! <cmd> auth` at the prompt. Point them to the uploader's README → "One-time setup".

## Never
- Never read, print, copy or ask for anything in `~/.config/yt-upload/`: the OAuth client secret and the refresh token live there.
- Never pass a token or secret on a command line, or write one into the repo.
- Never upload, delete or change videos by any route other than yt-upload, such as curl or the Studio UI.
- Never upload without the user's explicit yes for that video.
