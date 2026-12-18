# Banner source

`banner.html` is the design for the two home-page slides. After editing it, run:

```bash
node design/render-banners.js
```

This writes desktop and mobile JPEGs directly into `public/images/banners/`.
Use `--first-only` to regenerate only the first slide. The renderer uses the
pinned Playwright development dependency. Install its Chromium with
`npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_CHANNEL=msedge`
to use an installed Microsoft Edge. Font downloads require internet access.
