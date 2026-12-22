# Greenhouse keeper

Let Dome run an agent on a schedule, with a limit on what it does alone.

Follow the tutorial: [Run an agent every morning](https://developer.domesystems.ai/tutorials/examples/run-an-agent-every-morning).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/greenhouse/route.ts` | Reads the beds and the journal, through Dome |
| `src/greenhouse.tsx` | The page |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented.
