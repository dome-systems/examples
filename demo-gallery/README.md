# Gallery

The front page of the hosted demos. It links to every demo and its tutorial, and calls nothing.

Each demo is a separate app under its own path. [vercel.json](../vercel.json) says which is which. To
add one, add it there and in `src/demos.ts`, and copy its icon to `public`.

Each demo has a picture that shows when someone shares its link: the app's name, and an object from
that place with what Dome did. The objects are in `scripts/card-art.mjs`, and their names and numbers
come from `demo-servers/servers`. After a change, run `npm install` and `npm run cards` here to redraw
them. For a new demo, add its folder and name to `scripts/cards.mjs`, and draw its object.
