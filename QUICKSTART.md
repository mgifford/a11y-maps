# Quick start

## View a recipe

You do not need to install dependencies to read the recipes. Serve the
repository from its root:

```bash
python3 -m http.server 3000
```

Open `http://127.0.0.1:3000/` and choose a recipe. Leaflet and the
OpenStreetMap tiles load from external services, so the maps need network
access. Recipe 04 keeps its directions in the page when Leaflet does not load.

If you prefer Node, run `npm install` and then
`npx http-server . -p 3000`.

## Run the browser tests

```bash
npm install
npx playwright install chromium
npm test
```

The test config starts a local server at `http://127.0.0.1:3000`. To run one
recipe's tests:

```bash
npx playwright test tests/04-directions.spec.js
```

The tests use real keyboard events and `@axe-core/playwright`. They do not
replace manual testing with assistive technology. See [TESTING.md](TESTING.md)
for coverage and manual checks.

## Make a change

1. Read [CONTRIBUTING.md](CONTRIBUTING.md), [ACCESSIBILITY.md](ACCESSIBILITY.md),
   and [TESTING.md](TESTING.md).
2. Create a focused branch and open an issue for larger changes.
3. Write a test that fails for the barrier before changing the recipe.
4. Keep the primary information in the initial HTML. Add the map only after
   the text is present.
5. Use native controls. When a control depends on JavaScript, make sure it is
   unavailable when its feature is unavailable.
6. Check the real Tab order, including skip links and map controls.
7. Report what you checked and what you could not check.

Recipe 04 is the current example of a text-first page that keeps working when
JavaScript is disabled or Leaflet fails. See
[LESSONS-LEARNED.md](LESSONS-LEARNED.md) for the details.

## Still open

- Other recipes still create some text alternatives in JavaScript.
- Leaflet and map tiles still come from external services.
- Manual screen reader, zoom, and forced-colors checks are incomplete.
- The recipes are demonstrations, not real municipal data or an excavation
  safety service.

## License

This project is licensed under the GNU Affero General Public License v3.0 only.
See [LICENSE](LICENSE).
