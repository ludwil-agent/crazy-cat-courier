# Crazy Cat Courier 🐱🏍️

**Mio is a single-dad cat courier in New York. Every delivery buys milk for his baby.**

A free voxel 3D delivery game for the browser, built block by block — everything is cubes,
from Mio's helmet to the taxis. English first, with a PT/EN button (🇧🇷 português brasileiro).

▶️ **Play:** https://ludwil-agent.github.io/crazy-cat-courier/

## Level 1 — Mio's first delivery

- Morning at Mio's little house: baby sleeping in the crib, his wife's photo on the wall,
  a nearly empty fridge — helmet on, thumbs up, out the door.
- His phone rings: pick up a hot package at the bakery, ride a huge, living voxel New York
  (612×612, taxis, traffic lights, critters on skateboards and bikes — nobody repeats),
  grab coins, charge the turbo, hide from the comic police behind a truck and swap to a
  red jacket and helmet, hop on the elevated train roof, and deliver it to Mrs. Rabbit.
- Get paid on his phone, buy milk at the market stand, ride home and feed the baby…
  then the phone rings again. Level 2 is coming.
- Square 3D speech bubbles with cute critter chatter (no spoken voice), a mini-map in the
  top-left corner plus a big GPS map on Mio's phone (tap either: pause, zoom, alleys,
  train and police marked), and a discreet golden arrow.

## Controls

- **Phone:** round joystick (front/back/sides, hold to keep riding) + round glossy GAS and TURBO buttons.
- **Keyboard:** WASD / arrows, Shift = turbo, M = GPS map.
- Generous timer, never a fail: late still delivers, just with a smaller tip.

## About this project

A small, humble first level of a 10-delivery story, designed piece by piece with its creator:
10 neighborhoods, a new critter friend in each, the little house growing with every paycheck —
and a wedding waiting at Level 10. 💚

Made with AI assistance, openly declared. Source code is open for noncommercial use
(see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md)). The name, character and branding are
Wilson de Jesus (Ludwil Unity), © 2026.

💚 Support the creator: https://ko-fi.com/ludwilunity

## Run it locally

Open `index.html` in a browser, or serve the folder: `npx serve .`
Tests: `node tests/headless.mjs` (25 checks: i18n parity, 6× city, chunk streaming,
coins, turbo, police hide/disguise, train roof, GPS pause, full delivery flow, collision).
