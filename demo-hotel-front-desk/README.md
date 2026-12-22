# Hotel front desk

Connect an app to Dome as its developer, when other teams own the tools and the rules.

Follow the tutorial: [Developer](https://developer.domesystems.ai/tutorials/role/developer).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | What the operator and security have already set up, except the model |
| `src/demo.tsx` | The names and the things to try |
| `src/app/api/chat/route.ts` | The assistant's instructions, and where you handle a refusal |
| `finished/route.ts` | The finished route, if you want to skip ahead |

This is the same hotel as [Hotel concierge](../demo-hotel-concierge), which is weak on
purpose. Copy this one instead.

The gateway client and chat come from [demo-kit](../packages/demo-kit), the tools from
[demo-servers](../demo-servers), and the model from [models](../models). Everything is
invented.
