# GitHub activity report

Reads one developer's recent GitHub activity, has a model write a short report, and
prints it or posts it to Slack. It is a job, not a chat: nobody is there when it runs.

Everything except the Slack post goes through a Dome gateway. The program holds an agent
key, and no GitHub or model credential. It may use two GitHub tools, and a rule in
[dome/dome.tf](./dome/dome.tf) refuses the rest.

Follow the [tutorial](https://developer.domesystems.ai/tutorials/examples/noninteractive-agent)
for every step. In short:

```bash
dome import dome/dome.tf ../models/anthropic.tf
dome agents create-key github-activity-report --name local
cp .env.example .env   # then fill it in

python3 -m venv .venv && .venv/bin/pip install -r python/requirements.txt
source .env && .venv/bin/python python/main.py
```

`typescript/` and `go/` hold the same program, with the same settings:

```bash
npm --prefix typescript install
source .env && typescript/node_modules/.bin/tsx typescript/main.ts
source .env && go -C go run .
```

## Tests

Run them from `python/`, which is where their caches belong:

```bash
cd python
.venv/bin/pip install pytest ruff
.venv/bin/python -m pytest
.venv/bin/ruff check .
.venv/bin/ruff format --check .
```

The window arithmetic, the GitHub search grammar, the reply parsing and the
prompt are all importable and covered. Only the gateway is faked, and only at the
SDK boundary: the fake hands back real `dome.ToolCallResult` objects carrying the
JSON GitHub's MCP server actually returns.

## Things that bite

- **The agent key must be exchanged, not sent raw.** A key minted through the API
  or CLI arrives as a base64 envelope wrapping a `dome_…` key, and the gateway
  rejects that inner key as a bearer token with `401 invalid or expired token`.
  It has to be exchanged at the control plane first, which is why `DOME_API_URL`
  is required. The SDK's `auto` mode resolves to raw whenever a gateway URL is
  set, so this program names `exchange` explicitly.
- **A check on a tool the connection does not publish does not pass — it does not
  resolve.** Checks resolve against the observed catalog, so an unpublished
  resource is reported as `Unresolved`. This is why the connection uses the plain
  MCP endpoint rather than the `/readonly` variant GitHub also offers: on a
  read-only endpoint the mutating tools would be absent, and the deny-checks that
  prove the guardrail would have nothing to resolve against.
- **`search_issues` is no longer a search.** GitHub's MCP server now documents it
  as natural-language semantic matching, which cannot be trusted to return every
  issue opened in a window. The issues section therefore uses `list_issues` per
  repository instead. Its `since` filter is *last updated*, not *created*, so it
  returns a superset — an old issue someone commented on today comes back too —
  and each runtime filters to genuinely new issues itself.
- **The two GitHub tools answer in two different envelopes.** `search_pull_requests`
  is REST-backed and returns `{total_count, items}`; `list_issues` is
  GraphQL-backed and returns `{totalCount, issues}`. Both are read through the
  same helper, which is why it takes the key as an argument.
- **Both tools cap at 100 results per call and this program does not paginate.**
  Each reply carries its own total, and a run that overflows warns on stderr
  naming the count it missed rather than silently reporting a partial window. A
  busy monorepo over a long `--lookback-hours` is the case that hits it.
- **Search has its own, much lower rate limit.** GitHub allows roughly 30
  search requests per minute against 5,000 core requests per hour, and two of
  every run's calls are searches. One run per hour is nowhere near it; a retry
  loop around the whole program would find it quickly.
- **Give the PAT the smallest scope that works.** A fine-grained token needs only
  read access to Contents, Issues, Pull requests and Metadata on the repositories
  in `GITHUB_REPOS`. A classic token has no read-only equivalent for private
  repositories — `repo` grants write as well — which is the strongest practical
  argument for the fine-grained kind here. For public repositories `public_repo`
  alone is enough. Note that the guardrail constrains the *agent*, not the token:
  anything else holding that token still has whatever it grants.
- **Slack is the one ungoverned hop.** The bot token lives in `.env` and the
  post goes straight to Slack. Routing it through the Gateway's
  `slack_send_message` tool would put it under the same policy as everything else.
- **The report carries private repository content.** Pull request and issue titles
  from private repositories go into whatever channel you point it at, so pick the
  channel as deliberately as you picked the token's scope.
