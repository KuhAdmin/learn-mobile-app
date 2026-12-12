# Facebook + Instagram upload: commands

## Every reel (1 command)

```sh
npm run reels:fb -- R004   # posts to the Facebook Page and Instagram (shows everything and asks first)
```

If it says something is still processing, run the same command again a few minutes later. It never posts twice.

## Only when needed

```sh
npm run reels:fb -- auth                  # one-time sign-in
npm run reels:fb -- whoami                # check which Page and Instagram account posts go to
npm run reels:fb -- R004 --dry-run        # preview without sending anything
npm run reels:fb -- R004 --only instagram # post to just one platform
npm run reels:fb -- list                  # what has been posted
```

