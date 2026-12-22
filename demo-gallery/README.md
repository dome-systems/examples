# Gallery

The front page of the hosted demos. It links to every demo and its tutorial, and calls nothing.

Each demo is a separate app under its own path. [vercel.json](../vercel.json) says which is which. To
add one, add it there and in `src/demos.ts`, and copy its icon to `public`.

Each demo has a picture that shows when someone shares its link. After you change a name, a
description, or an icon, run `npm install` and `npm run cards` here to redraw them. For a new demo,
add its folder to the list in `scripts/cards.mjs` first.
