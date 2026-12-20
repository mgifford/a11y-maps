ATTRIBUTION

This project uses and references the following third-party data, libraries, and resources.
Please keep this file up-to-date when adding or changing dependencies or data sources.

- Leaflet.js
  - URL: https://leafletjs.com/
  - License: BSD 2-Clause
  - Use: Client-side mapping library for interactive map display

- OpenStreetMap (OSM)
  - URL: https://www.openstreetmap.org/
  - Data License: Open Database License (ODbL)
  - Use: Base map tiles and community-contributed data
  - Note: Tile attribution is included in HTML pages (required by OSM)

- OpenInfraMap
  - URL: https://openinframap.org/
  - Use: Reference/inspiration for infrastructure symbology and extracts
  - License/attribution: Varies by underlying data and extracts; verify per dataset

- OpenStreetMap France (OSM France)
  - URL: https://www.openstreetmap.fr/
  - Use: French community tools and extracts (reference)
  - License: ODbL (OSM-derived)

- Statistics Canada (as referenced on OSM Wiki)
  - URL: https://wiki.openstreetmap.org/wiki/Statistics_Canada_(StatsCAN)
  - Use: Reference for Canada-specific imports and boundary reconciliation
  - License: Refer to original StatsCAN dataset licensing when used

- Data.gouv.fr — OSM extracts for France (example dataset)
  - URL: https://www.data.gouv.fr/datasets/open-street-map-2024-france-metropolitaine-et-departements-etrangers-limitrophe-format-gpkg-shp
  - Use: Example official extract (GPKG/SHP) — verify dataset date and license when used
  - License: ODbL (OSM-derived); check dataset metadata for provenance and date

## Development and testing dependencies

- Playwright and `@playwright/test`
  - URL: https://playwright.dev/
  - License: Apache-2.0
  - Use: Browser tests and local test runner

- `@axe-core/playwright` (and axe-core)
  - URL: https://github.com/dequelabs/axe-core-npm
  - License: MPL-2.0
  - Use: Automated accessibility scans

- `http-server`
  - URL: https://github.com/http-party/http-server
  - License: MIT
  - Use: Local static file server for Playwright

- Vitest
  - URL: https://vitest.dev/
  - License: MIT
  - Use: Declared unit-test dependency (currently unused)

Project license
---------------
- This repository is licensed under AGPL-3.0-only. See `LICENSE`.
- Keep all code and dependencies compatible with that license and add attribution when dependencies change.

How to update this file
-----------------------
- When adding a new data source or third-party library, add a short entry with URL and license.
- For OSM-derived extracts, include dataset name, retrieval date, and ODbL notice.

Contact
-------
If you have questions about attribution or licensing, open an issue on the project repository.
