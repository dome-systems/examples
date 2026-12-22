# demo-servers

One small server that every demo in this repository can share. It holds the MCP
servers the demos connect to Dome, and a mock sign-in provider. No dependencies.

| Path | What it is |
| --- | --- |
| `/therapy-notes/mcp` | Invented therapy sessions, billing problems, and patient details, returned whole |
| `/tool-library/mcp` | A neighborhood tool library: items and house rules |
| `/running-club/mcp` | Two runners and their training logs |
| `/library-desk/mcp` | A library: books, members, and fees |
| `/trips/mcp` | Places, rooms, and holds |
| `/festival/mcp` | A lineup, a forecast, and food stalls |
| `/greenhouse/mcp` | Three beds that dry out, and a journal |
| `/pantry/mcp` | What is in the kitchen |
| `/lore/mcp` | A game's archive, with an unreleased ending |
| `/museum/mcp` | A collection, and its loans |
| `/calendar/mcp` | A calendar service with its own sign-in, at `/calendar/login` |
| `/bakery-docs/mcp` | A handbook, and a file for each person |
| `/box-office/mcp` | This week's shows |
| `/snacks/mcp` | An office snack shelf |
| `/hotel/mcp` | House facts, bookings, and a refund tool that refunds nothing |
| `/hr/mcp` | An invented company's HR, finance, IT, and sales records, for the get started tutorials |
| `/` | A page where you edit who can sign in |
| `/oidc` | A mock OpenID Connect provider. Each demo sees only its own invented people |
| `/greenhouse/reset`, `/calendar/reset` | `POST` here to undo what that server's tools changed |
| `/health` | What is running |

## Run it

Dome has to reach this server over public HTTPS, so start a tunnel first.
[cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)
needs no account:

```bash
cloudflared tunnel --url http://localhost:4000
```

Copy the `https://….trycloudflare.com` address it prints. In a second terminal:

```bash
cp .env.example .env
```

Set `PUBLIC_URL` to that address. Set `DEMO_MCP_TOKEN` and `DEMO_ADMIN_KEY` each to
their own output of `openssl rand -hex 32`. Then start the server:

```bash
npm start
```

A quick tunnel gets a new address each time it starts. When that happens, update
`PUBLIC_URL`, restart, and import the demo again with the new address.

## Change who can sign in

Open `http://localhost:4000` and enter your `DEMO_ADMIN_KEY`. You can:

- Add a user, and choose their apps by client ID. A new client ID adds a new app.
- Change a user's groups, roles, and email, or add other attributes.
- Reset the demos' own users to default, one at a time or all together. Users you
  added stay until you delete them.

A change applies the next time that person signs in. A token they already have
keeps its old values for up to an hour. To sign in as someone you added, open
`/api/auth/sign-in` in the demo app, which lists everyone who can sign in.

In a Dome rule, groups and roles are `principal.act_as.groups` and
`principal.act_as.roles`. Other attributes are in `principal.act_as.claims`.
Changing a demo user's groups can change what the demo lets them do.

Changes are saved in `.data/people.json`, which git ignores.

## Before you deploy it

- Keep `DEMO_MCP_TOKEN` set. Without it, anyone can call the MCP servers.
- Set `OIDC_PRIVATE_JWK`, so tokens survive a restart, and run one instance: the
  record of used sign-in codes is in memory.
- Use a long, random `DEMO_ADMIN_KEY`, or leave it out to turn the user page off.
  The page is served at your public address too, and five wrong keys in a minute
  make a visitor wait. On a host without a permanent disk, changes are lost when
  the server restarts, and two copies of the server can disagree until then.
- The mock provider has no passwords. Anyone can be any of its people. Trust it
  only from a throwaway Dome workspace with invented data.

## Add a server

Add a file to `servers/`, following `servers/tool-library.mjs`, and list it in
`server.mjs`. Return the data as a real system would. Hiding or refusing things
is Dome's job, and a server that does it first leaves the demo nothing to show.
