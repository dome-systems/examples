# ds-demos (temporary shared copy)

The compiled output of `@dome-systems/ds-demos` 0.3.1, shared by the demos in
this repository so they install without access to Dome's private registry.

**Do not edit `dist/`.** The source is the Dome design system. To update, replace
`dist/` with the next released build and change `version` in `package.json`.

Demos depend on it by path. Their `.npmrc` sets `install-links=true` so npm
copies the package and installs its dependencies, rather than symlinking to it:

```json
"@dome-systems/ds-demos": "file:../packages/ds-demos"
```

This folder goes away once the package is published publicly. At that point a
demo changes one line in `package.json` and drops its `.npmrc`.
