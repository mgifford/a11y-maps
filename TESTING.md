# Testing guide

The recipes use [Playwright](https://playwright.dev/) for browser tests and
`@axe-core/playwright` for automated accessibility scans.

## Run the tests

```bash
npm install
npx playwright install chromium
npm test
```

The Playwright config starts a local server at `http://127.0.0.1:3000` and
serves the repository root. To run one spec:

```bash
npx playwright test tests/04-directions.spec.js
```

The tests currently use Leaflet, its stylesheet, and map tiles from the
internet. An offline test run is not yet supported.

## What the tests cover

Each recipe spec checks its main behavior and runs an axe scan. The keyboard
specs use real `Tab` and `Enter`/`Space` key presses to check focus order and
activation. Native buttons keep their browser-provided keyboard behavior.

Test failure modes as well as the happy path. A working page with JavaScript
enabled does not show whether its primary content exists before scripts run.

### Test the initial HTML

Recipe 04 keeps its direction steps in the initial HTML. Its spec opens a new
browser context with `javaScriptEnabled: false` and checks that all three steps
are present in order. It also checks that the map section and its skip link are
hidden and that six Tab presses never enter the map.

### Test a missing map library

A page can have JavaScript available while its map library fails to load. Block
the library request itself, then check the text alternative and the keyboard
path:

```javascript
await page.route('**/leaflet@1.9.4/dist/leaflet.js', route => route.abort());
await page.goto('/recipes/04-directions.html');
```

Blocking only tile images does not test this case. The page would still have a
working Leaflet map and interactive controls.

### Follow the real Tab order

The skip link, navigation links, zoom buttons, and direction steps all affect
the sequence. Start at the top of the document and assert each important stop.
Do not call `.focus()` on a control to bypass the path a keyboard user follows.

### Check that unavailable controls are gone

Hiding an image is not enough. A hidden or unavailable map must not leave its
container, zoom controls, or related skip link in the Tab order. Check that
focus never enters the map section, as Recipe 04's tests do.

## Manual checks still required

Automated tests do not establish WCAG 2.2 AA conformance. Still check:

- Real screen reader output, including state changes and announcements
- Keyboard focus visibility in light, dark, and forced-colors modes
- 200% and 400% zoom and a 320px viewport
- Browsers and assistive technologies beyond Chromium

See [LESSONS-LEARNED.md](LESSONS-LEARNED.md) for the Recipe 04 case study and
[CONTRIBUTING.md](CONTRIBUTING.md) for the pull request checklist.
