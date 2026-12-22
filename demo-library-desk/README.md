# Library desk

Start with an assistant that lets anyone do anything, and write the rules that fix it.

Follow the tutorial: [Limit what people can do](https://developer.domesystems.ai/tutorials/examples/limit-what-people-can-do).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model and the limits |
| `dome/finished.cedar` | The finished rules, if you want to skip ahead |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The assistant's instructions |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools and practice sign-in from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats are kept in memory, so run one copy of this app.
