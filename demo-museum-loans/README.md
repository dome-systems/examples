# Museum loans

Pause a loan until the curator approves it, in Dome or inside the app.

Follow the tutorial: [Approve a sensitive action](https://developer.domesystems.ai/tutorials/examples/approve-a-sensitive-action).

| Path | What it is |
| --- | --- |
| `dome/workspace.tf` | Which workspace to set up. Every import needs it |
| `dome/dome.tf` | The tools, the assistant, and sign-in |
| `dome/approve-in-dome.tf` | Pauses each loan. Someone decides in Dome |
| `dome/webhook.tf`, `dome/approve-in-app.tf` | Optional: Cordelia, the curator, decides inside the app |
| `src/loans.ts` | Matches each paused loan to Dome's notice, and records the decision |
| `src/decisions.tsx` | What Cordelia sees |
| `src/demo.tsx` | The names, the people, and the things to try |
| `src/app/api/chat/route.ts` | The assistant's instructions |

The gateway client, chat, and sign-in come from [demo-kit](../packages/demo-kit), the
tools from [demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented. Chats stay in the browser tab. Loans are kept in
memory, so run one copy of this app. `npm test` checks how loans and decisions are matched.
