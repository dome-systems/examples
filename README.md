# Examples

Runnable agents that show how Dome governs real workloads.

| Example | Mode | Identity | What it does |
|---|---|---|---|
| [HR desk](./demo-hr-desk) | [Get started](https://developer.domesystems.ai/tutorials/get-started/build-a-governed-app) | Standing, then delegated | A chat and tools app for the get started tutorials. Same buttons, different answers for each person. |
| [Chess Coach](./demo-chess) | [Interactive](https://docs.domesystems.ai/tutorials/examples/interactive-agent) | Delegated coach + standing opponent | A playable chess app with two governed agents. The coach acts for the signed-in player; the opponent acts as itself. Both discover Stockfish through the Gateway, and model pools change independently of app code. |
| [GitHub activity report](./github-activity-report) | [Noninteractive](https://docs.domesystems.ai/tutorials/examples/noninteractive-agent) | Standing | On a schedule or an ad-hoc run, reads one developer's recent GitHub activity through governed MCP tools, has a model write a short report, and posts it (or prints it). Python, TypeScript, and Go are interchangeable runtimes for the same Blueprint. Nobody is chatting with the agent. |
| [Therapy notes](./demo-therapy-notes) | Interactive | Delegated | A therapy practice where fields, roles, and approvals decide what each person gets. |
| [Borrow Bot](./demo-borrow-bot) | Managed by Dome | Standing | A Slack bot that answers mentions, posts each morning, and stays in one channel. |
| [Running coach](./demo-running-coach) | [Interactive](https://developer.domesystems.ai/tutorials/examples/act-for-each-person) | Delegated | A coach that opens your training log and nobody else's. |
| [Library desk](./demo-library-desk) | [Interactive](https://developer.domesystems.ai/tutorials/examples/limit-what-people-can-do) | Delegated | A desk where members, librarians, and nobody at all get different tools. |
| [Trip planner](./demo-trip-planner) | [Interactive](https://developer.domesystems.ai/tutorials/examples/hand-off-to-another-agent) | Delegated, two agents | A planner that asks a second agent to hold the room. |
| [Festival planner](./demo-festival-planner) | [Interactive](https://developer.domesystems.ai/tutorials/examples/run-agents-in-parallel) | Standing, four agents | Three scouts at once, one tool each. |
| [Greenhouse keeper](./demo-greenhouse-keeper) | [Managed by Dome](https://developer.domesystems.ai/tutorials/examples/run-an-agent-every-morning) | Standing | Waters the plants at 7am and knows when to stop. |
| [Recipe studio](./demo-recipe-studio) | [Interactive](https://developer.domesystems.ai/tutorials/examples/choose-models-by-person) | Delegated | Picks the model from the cook's role. |
| [Story studio](./demo-story-studio) | [Interactive](https://developer.domesystems.ai/tutorials/examples/set-a-budget-per-person) | Delegated | Stops when your budget for the day does. |
| [Game lore keeper](./demo-lore-keeper) | [Interactive](https://developer.domesystems.ai/tutorials/examples/block-spoilers) | Standing | Cannot give away the ending. |
| [Museum loans](./demo-museum-loans) | [Interactive](https://developer.domesystems.ai/tutorials/examples/approve-a-sensitive-action) | Standing | Waits for the curator before it lends anything. |
| [Dinner planner](./demo-dinner-planner) | [Interactive](https://developer.domesystems.ai/tutorials/examples/connect-your-own-account) | Delegated | Reads your calendar, once you connect it. |
| [Bakery helper](./demo-bakery-helper) | [Interactive](https://developer.domesystems.ai/tutorials/examples/search-shared-and-personal-documents) | Delegated | Searches the handbook and your own file. |
| [Box office](./demo-box-office) | [Interactive](https://developer.domesystems.ai/tutorials/examples/switch-when-a-model-fails) | Standing | Sends in the understudy when the lead model fails. |
| [Snack HQ](./demo-snack-hq) | [Your editor](https://developer.domesystems.ai/tutorials/examples/use-company-tools-from-your-editor) | Signed in to Dome | Checks the snack shelf from Cursor or Claude Code. |
| [Hotel front desk](./demo-hotel-front-desk) | [Interactive](https://developer.domesystems.ai/tutorials/role/developer) | Standing | Looks up bookings, and hands refunds to a person when Dome refuses. |
| [Hotel concierge](./demo-hotel-concierge) | [Interactive](https://developer.domesystems.ai/tutorials/examples/attack-your-own-agent) | Standing | Says yes to everything, on purpose. Attack it, then fix it. |

Building your own? [AGENTS.md](./AGENTS.md) has the patterns, written so a coding
agent can apply them. Every example from Therapy notes down shares
[demo-servers](./demo-servers) (MCP servers and mock sign-in) and
[models](./models) (one file per provider), and is set up with `dome import`. The
chat apps share [demo-kit](./packages/demo-kit).

## Host them all at one address

[vercel.json](./vercel.json) puts the apps, a [gallery](./demo-gallery), and the
shared sign-in and tool servers in one Vercel project. Each app gets its own path,
such as `/hotel`, and `/oidc` explains the sign-in. Borrow Bot is left out, because it needs your own Slack app.

- An app is built with `BASE_PATH=/hotel`. Leave it empty to run one app on its own.
- Settings are shared by the whole project, so each app looks for its own first:
  `HOTEL_DOME_AGENT_TOKEN`, then `DOME_AGENT_TOKEN`.
- The servers need `TOOLS_PATH=/api` and a fixed `OIDC_PRIVATE_JWK`. Leave
  `DEMO_ADMIN_KEY` unset to keep the user list closed. With it, whoever has the key can
  change the people for every visitor, until the server restarts.
- Leave `DEMO_MCP_TOKEN` unset too. The tutorials use the hosted servers with a
  placeholder token, so setting it refuses every reader. Anyone can then call the
  tools directly, which is fine only because all the data is invented.
- **Never upload secrets.** Local secrets live in `.env` files, `.dome`, and
  `.vercel-env-upload`. [.vercelignore](./.vercelignore) keeps them out. Add any new
  place to it before you deploy.
- Deploy with `vercel deploy --force` after you change `packages/demo-kit`. Vercel
  caches installed packages, and would otherwise build with the old kit.
- The first deployment of a new Vercel project becomes **Production**, even with
  `--target=preview`. Turn on sign-in for all deployments before you start.

Chess Coach is the **interactive** example: each coach request belongs to a
signed-in person. The GitHub activity report is the **noninteractive** example:
a job that runs because cron, CI, or a human invoked it, not because a user
asked a question in a session.

Chess Coach is set up with `dome import`, like the other demos; see its
[README](./demo-chess#dome-local-wiring). The GitHub report includes portable Blueprint
source plus a generated lockfile. Clone once and change into the one you want:

```bash
git clone https://github.com/dome-systems/examples.git
cd examples/demo-chess              # or: cd examples/github-activity-report
```

For the GitHub report, run `dome blueprint up` from its `dome/` directory. This needs a
Dome CLI that still has the `blueprint` command; version 1.20.0 does not. The CLI
discovers the nearest project `.env`; source files and lockfiles contain no credentials
or workspace bindings.

## License

The examples are available under the [MIT License](./LICENSE), except
[packages/ds-demos](./packages/ds-demos). That is a compiled copy of Dome's design
system, included so the examples run, and it is not covered by the MIT License.
Packages that npm installs keep their own licenses. For example, Stockfish in
`demo-chess` is GPL-3.0.
