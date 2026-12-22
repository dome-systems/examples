# Therapy notes

Kettle & Couch is a small therapy practice where three people share one assistant.
Dome decides which fields come back, who can ask for them, and when a supervisor
has to approve.

Follow the tutorial: [Protect sensitive records](https://developer.domesystems.ai/tutorials/examples/protect-sensitive-records).

| Path | What it is |
| --- | --- |
| `dome/practice.tf` | Gateway, records, model, and the assistant. Import this first |
| `dome/redact.tf` | A filter that removes fields |
| `dome/roles.tf` | A rule about each person's job |
| `dome/approve.tf` | An escalation to a supervisor (preview) |
| `dome/workspace.tf` | Needed once in every import |
| `src/lib/dome.ts` | The app's only route to tools and models, and the assistant's loop |
| `src/lib/access.ts` | Asks for approval, then repeats the approved call once |
| `src/lib/approvals.ts` | Checks Dome's notices, and who may decide |
| `src/lib/scenarios.ts` | The four things to try, shown in the app's guide |

`npm test` checks the approval code. The records and the practice sign-in come
from [demo-servers](../demo-servers), and the model from [models](../models). All
people and records are invented.

After an approval, the result goes to the model, so your model provider receives
those details. A chat lives in the browser tab and is gone when the tab closes.
Requests are kept in `.data/approvals.json`, so run one copy of this app. Use a
database for them in anything more than a demo.
