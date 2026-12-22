# Borrow Bot

A neighborhood tool library's Slack bot. Mention it and it answers in the thread.
Each weekday morning it posts what is available. It posts as itself, in one
channel only.

Follow the tutorial: [Borrow Bot](https://developer.domesystems.ai/tutorials/examples/borrow-bot).

| Path | What it is |
| --- | --- |
| `dome/dome.tf` | Gateway, tools, managed agent, rules, and both triggers |
| `slack-manifest.yaml` | Creates the Slack app with the right settings |
| `assets/borrow-bot.png` | The Slack app's icon |
| `src/lib/relay.ts` | Checks Slack's signature and writes Dome's |
| `src/lib/post-tool.ts` | The post-message tool, which uses your bot token |

You run the post-message tool yourself, so your Slack bot token stays with you.
Without a token it does a dry run, and posts appear on the test page only.

`npm test` checks the relay and the tool. The library data comes from
[demo-servers](../demo-servers), and the model from [models](../models).
