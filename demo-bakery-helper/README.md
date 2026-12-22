# Bakery helper

Answer from documents everyone shares and files only one person may see, in the same chat.

Follow the tutorial: [Search shared and personal documents](https://developer.domesystems.ai/tutorials/examples/search-shared-and-personal-documents).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Everything Dome needs, except the model |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The assistant's instructions |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools and practice sign-in from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats are kept in memory, so run one copy of this app.
