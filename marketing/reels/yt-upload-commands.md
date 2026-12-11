# YouTube upload: commands

## Every reel (2 commands)

```sh
npm run reels:upload -- R004   # upload (shows everything and asks first)
# → publish it in YouTube Studio
npm run reels:upload -- sync   # marks the script posted, refreshes the registry
```

## Only when needed

```sh
npm run reels:upload -- auth          # one-time sign-in, or after the token expires
npm run reels:upload -- whoami        # check which channel uploads go to
npm run reels:upload -- finish R004   # only if the upload warned that the thumbnail or playlist failed
npm run reels:upload -- R004 --dry-run   # preview without sending anything
```
