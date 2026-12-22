# Festival planner

Send several agents out at once, each with one job and one tool.

Follow the tutorial: [Run agents in parallel](https://developer.domesystems.ai/tutorials/examples/run-agents-in-parallel).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | Three scouts at once, then the planner |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats are kept in memory, so run one copy of this app.
