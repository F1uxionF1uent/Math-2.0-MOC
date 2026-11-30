# Math 2.0 MOC

[Browse the knowledge atlas](https://f1uxionf1uent.github.io/Math-2.0-MOC/).

The original Obsidian notes are in `content/`. The site landing page is `content/index.md`.
`quartz-overlay/` configures Quartz 4.5.2 and supplies Estedad under the SIL Open Font License.

To build from a clean checkout, use the Node version in `.node-version` and run:

```sh
bash scripts/prepare-quartz.sh
cd .quartz-build
npm ci
npx quartz build
```

GitHub Actions publishes `.quartz-build/public/` to Pages.
