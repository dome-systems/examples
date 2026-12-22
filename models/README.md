# Models

Each demo leaves its model out of `dome.tf`, so you choose the provider. Pass one
of these next to the demo's file:

```bash
dome import dome/dome.tf ../models/anthropic.tf
```

| File | Provider | You need |
| --- | --- | --- |
| `anthropic.tf` | Anthropic | An API key |
| `openai.tf` | OpenAI | An API key |
| `gemini.tf` | Gemini on Vertex AI | A Google Cloud project and a service account key |

To use another model, change `model` in the file. `dome models providers` lists
the model IDs Dome knows.

All three create a connection named `demo-model`. Dome does not change the
provider of an existing connection, so to switch provider, first remove it:

```bash
dome models rm demo-model
```
