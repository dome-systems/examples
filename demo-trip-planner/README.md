# Trip planner

Let one agent ask another for help, without sharing its access.

Follow the tutorial: [Hand off to another agent](https://developer.domesystems.ai/tutorials/examples/hand-off-to-another-agent).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The planner, and how it asks the stay booker |
| `src/stay-booker.ts` | The second agent: checks who is calling, then does the work |
| `src/proxy.ts` | Keeps everything but the stay booker off the public address |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools and practice sign-in from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats are kept in memory, so run one copy of this app.
