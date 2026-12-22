# Lore keeper

Stop protected words before they reach the model, wherever they come from.

Follow the tutorial: [Block spoilers](https://developer.domesystems.ai/tutorials/examples/block-spoilers).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model. Dome runs the agent in it |
| `dome/app.tf` | Optional: a second agent, for the web app |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The web app's instructions for its agent |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats are kept in memory, so run one copy of this app.
