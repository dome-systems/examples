# Box office

Keep answering when your main model fails, without changing the agent.

Follow the tutorial: [Switch when a model fails](https://developer.domesystems.ai/tutorials/examples/switch-when-a-model-fails).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model. Dome runs the agent in it |
| `dome/app.tf` | Optional: a second agent, for the web app |
| `dome/models/` | The two models, for each provider. Import one of these |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The web app's instructions for its agent |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools from [demo-servers](../demo-servers). Everything is
invented. Chats are kept in memory, so run one copy of this app.
