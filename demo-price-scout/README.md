# Price Scout

One agent checks what a product costs at six shops. Dome runs it once for each shop, each
time in a new sandbox in your own Tensorlake account. A rule lets its browser open five of
them, and refuses the sixth.

There is no app here. [dome/dome.tf](./dome/dome.tf) is the whole demo, and Dome runs the agent:

```bash
dome import dome/dome.tf ../models/anthropic.tf
dome triggers fire price-check
dome triggers runs price-check
```

You need a Tensorlake key, a TinyFish key, and an organization with public preview turned on.
Follow the [tutorial](https://developer.domesystems.ai/tutorials/examples/governed-sandboxes)
for every step.
