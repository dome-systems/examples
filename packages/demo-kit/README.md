# demo-kit

What the chat demos have in common, so each demo is only its own people, voice,
colors, and Dome setup.

| Import | What it gives you |
| --- | --- |
| `@dome-demos/kit/server` | `gateway()` for tools, models, and other agents; `converse()`; `chatRoutes()`; `signIn()` |
| `@dome-demos/kit/ui` | `DemoApp` (chat), `DemoFrame` (your own screen), `FrontDoor` (sign-in), `Lost` (page not found) |
| `@dome-demos/kit/types` | `Demo`, and the steps shown in **See how** |
| `@dome-demos/kit/styles.css` | Everything except your four brand colors |

Every outcome on screen comes from the gateway's response, never from what the
model says. `npm test` checks how an earlier exchange is sent back to the model.

Nothing is stored. The chat lives in the browser tab, and the browser sends it with
every message. It is gone when the tab closes.

**Reset demo** clears every chat. If a demo keeps something outside the browser, set
`resets: true` in `src/demo.tsx` and add `app/api/reset/route.ts` to undo it.

Demos install a copy of this folder. After you change it, delete
`node_modules/@dome-demos` in the demo and run `npm install` again.
