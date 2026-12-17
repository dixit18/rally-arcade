# Rally Arcade

A static browser arcade for Take or Trap and Cuecatch (/cuecatch/). Everyday tools link to Barjump (/barjump/), Threadshift (/threadshift/), LanePulse (/lanepulse/) and Foldback (/foldback/) on the same host. The homepage has a playable two-position chess warm-up and mode links. It uses plain HTML, CSS, JavaScript, and original SVG art. No third-party scripts, accounts, or build step are required.

## Local preview

Keep the published game files in a sibling directory named `take-or-trap`. Serve the parent directory with `python -m http.server 8080 --bind 127.0.0.1` and open the arcade directory from that server. Never serve a parent folder containing private files.

## Deployment

Publish this repository root on GitHub Pages. The game lives on the same host under `/take-or-trap/`. Its entry points use `#classic`, `#daily`, `#survival`, and `#blitz`. If moving either site, update these game links in both index.html and arcade.js.

## Verification

Check the desktop and mobile layouts, including 320 px width. Filter modes and confirm two 10-puzzle rounds and two arcade modes. Open the warm-up twice to try both positions. In one position White can play Rxd8 mate. In the other Nxg4 allows Rd1 mate. Check keyboard focus, Escape, reset, both game entry buttons, all four mode links, all four tool links, the printable practice.html sheet and threadshift.html demo, About, and Privacy.
