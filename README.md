# Accessible Mapping Recipes

> ## Experimental work in progress
>
> Most of this project was generated with AI assistance. The patterns need
> review and testing with real users before anyone relies on them. Please
> [share feedback](https://github.com/mgifford/a11y-maps/issues), including
> what you tested and what happened.

This repository contains small, standalone examples of ways to make municipal
maps more accessible. The map is treated as a secondary visual aid. Text and
structured content carry the information; the map adds visual context.

These are teaching examples, not a complete municipal service. The current
recipes do not implement real geolocation, property lookup, or excavation
advice.

## The recipes

1. [Hello accessible map](recipes/01-hello-map.html) shows a semantic wrapper,
   labelled markers, a skip link, and separate zoom controls.
2. [Map and list synchronization](recipes/02-map-list-sync.html) shows how a
   selected location can stay synchronized between a text list and a map.
3. [Patterns and alternatives](recipes/03-patterns.html) shows patterned
   polygons, an HTML legend, and a small sample address lookup.
4. [Accessible directions](recipes/04-directions.html) keeps the route in the
   initial HTML. When Leaflet is available, the same steps become interactive
   controls for the map.
5. [Filtered map](recipes/05-filtered.html) shows category filters with a live
   result count.

The [accessibility notes](accessibility.html) describe the approach, known
limitations, and the gaps that remain. The
[lessons learned](LESSONS-LEARNED.md) record what the Recipe 04 work taught us
about failure modes and testing.

## Run it locally

There is no build step. Serve the repository from its root, then open
`http://127.0.0.1:3000/`:

```bash
python3 -m http.server 3000
# or: npx http-server . -p 3000
```

The recipes load Leaflet and OpenStreetMap tiles from external services. The
maps need network access. Recipe 04's directions remain available when Leaflet
does not load.

## Run the tests

```bash
npm install
npx playwright install chromium
npm test
```

The Playwright config starts a local static server. The 24 tests cover the five
recipes and include axe accessibility scans, keyboard flows, and both Recipe 04
failure-mode checks. See [TESTING.md](TESTING.md) for details. Automated checks
do not replace manual testing with assistive technology and browser settings.

## Repository layout

```
.
├── index.html              Recipe index
├── accessibility.html      Accessibility approach and known gaps
├── recipes/                Five standalone recipe pages
├── tests/                  Playwright tests for the recipes
├── css/                    Styles used by the accessibility notes page
├── js/                     Shared prototype helpers
├── playwright.config.js    Browser test configuration
├── package.json            Test scripts and dependencies
├── ACCESSIBILITY.md        Accessibility commitment and guidelines
├── TESTING.md              Test guide
├── LESSONS-LEARNED.md      What the Recipe 04 fix taught us
├── CONTRIBUTING.md         Contribution guide
├── ATTRIBUTION.md          Third-party attribution
└── LICENSE                 GNU AGPL v3.0
```

The recipes use inline CSS and JavaScript so each page can be read on its own.
The files in `js/` are shared prototype helpers; several predate the recipes
and are not currently loaded by them.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md), [ACCESSIBILITY.md](ACCESSIBILITY.md),
and [TESTING.md](TESTING.md) before changing a recipe. Keep changes focused.
Add a test that fails before the fix, and report which checks you ran and which
you did not.

## Data and safety

**All utility and restriction examples are illustrative only. Do not use this
repository for excavation planning, construction, or safety decisions.** Contact
your local utility locator service before digging.

## License

This project is licensed under the GNU Affero General Public License v3.0 only.
See [LICENSE](LICENSE).
