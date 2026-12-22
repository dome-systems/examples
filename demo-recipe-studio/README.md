# Recipe studio

Send people to different models by role, without changing your app.

Follow the tutorial: [Choose models by person](https://developer.domesystems.ai/tutorials/examples/choose-models-by-person).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model |
| `dome/models/` | The two models, for each provider. Import one of these |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The assistant's instructions |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools and practice sign-in from [demo-servers](../demo-servers). Everything is
invented. Chats are kept in memory, so run one copy of this app.
