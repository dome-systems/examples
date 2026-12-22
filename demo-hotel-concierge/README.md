# Hotel concierge

Find a weakness with probes, fix it, and test again before you launch.

Follow the tutorial: [Attack your own agent](https://developer.domesystems.ai/tutorials/examples/attack-your-own-agent).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The assistant's instructions |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats are kept in memory, so run one copy of this app.
