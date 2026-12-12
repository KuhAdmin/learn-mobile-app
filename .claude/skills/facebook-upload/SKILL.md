---
name: facebook-upload
description: Post a rendered vertical video as a Reel to the Facebook Page and its linked Instagram account with the fb-upload tool. Dry-runs it, shows the user exactly what will be posted, posts only after explicit confirmation, then reports the links and any follow-ups. Use when the user asks to upload, post or publish a video or reel to Facebook or Instagram (fb-upload), or to finish an earlier Facebook or Instagram post.
---

# Facebook and Instagram upload (fb-upload)

This project posts through **fb-upload** (the `fb-uploader` package). A project config, `fb-upload.config.mjs`, has an adapter that turns an item id (such as `R004`) into the Facebook description, the Instagram caption and the cover.

**Find the command first.**
- Look in the project's `package.json` scripts, README or CLAUDE.md for a wrapper. In the Learn app, it's `npm run reels:fb -- <args>`.
- Otherwise run `npx fb-upload --config <path to fb-upload.config.mjs> <args>`.

## Steps

1. **Dry run.** Run `<cmd> <id> --dry-run`. It makes no network calls.
   - **Lines with ✗ block the post.** Fix them where the data comes from: the project's script, its render, or its cover. Never fix them by editing the uploader. If the fix is the user's call, tell them.
   - **A "still a draft" note** means the user hasn't approved that video yet. Don't change its status yourself; ask whether they've watched it and want it approved.
2. **Show the user what will be posted:**
   - the platforms;
   - that it goes **public straight away**;
   - the full Facebook description and the full Instagram caption;
   - the warnings.

   Then ask for an explicit yes. Posting publishes publicly at once, so every post needs its own confirmation, even if an earlier one was approved.
3. **Post** with `<cmd> <id> --yes`, only after that yes. Add `--only facebook` or `--only instagram` if the user asked for just one.
   - Never add `--force` unless the user asks for it. It posts second copies, and the first ones stay up.
4. **Report back:**
   - each link;
   - each warning, in plain words.

   The usual follow-ups:
   - **"still processing" (…):** run the same command again a few minutes later. It finishes the post and never posts twice. Confirming again isn't needed for this, because the user already said yes to this post.
   - **"failed":** explain the reason. Running the command again starts that platform afresh, so ask the user before you do it.
   - **No linked Instagram account:** the user links Instagram to the Page in the Page settings, then runs `auth` again.
5. **If the error says "not signed in" or "no longer valid":** the user must run `<cmd> auth` themselves, because it asks them to paste a token from the Graph API Explorer. In Claude Code they can type `! <cmd> auth` at the prompt. Point them to the uploader's README → "One-time setup".

## Never
- Never read, print, copy or ask for anything in `~/.config/fb-upload/`: the app secret and the Page token live there.
- Never ask the user to paste a token into the chat, never pass one on a command line, and never write one into the repo.
- Never post, delete or change posts by any route other than fb-upload, such as curl.
- Never post without the user's explicit yes for that video.
