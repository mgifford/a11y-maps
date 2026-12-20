# Lessons learned: directions that do not depend on the map

This note records what the Recipe 04 work in
[issue #20](https://github.com/mgifford/a11y-maps/issues/20) and
[pull request #22](https://github.com/mgifford/a11y-maps/pull/22) taught us.

## The problem

Recipe 04 called its directions text-first. The initial HTML, however, contained
an empty list. JavaScript created the steps only after Leaflet initialized.
With JavaScript disabled or the Leaflet script unavailable, the route text did
not exist. The hidden map still had focusable markup and a skip link.

## Lessons

### Put the primary content in the initial HTML

The text alternative is the primary experience. It must not wait for a mapping
library, a successful network request, or JavaScript. Render the complete route
as HTML first. A background map can then add context.

### Test each failure mode separately

Blocking map tiles is not the same as blocking Leaflet. Test two separate
conditions:

- JavaScript is disabled for the page.
- The Leaflet script request is blocked.

Both tests should confirm the directions remain in order and the map does not
remain in the keyboard path. Browser tests for both are in
[tests/04-directions.spec.js](tests/04-directions.spec.js).

### Hide the unavailable controls, not just the map

An unavailable map should not leave an empty application region, zoom buttons,
or a skip link in the Tab order. In Recipe 04, the map section and skip link are
hidden until the map initializes. The directions then take the full content
width. If map setup fails, the code restores that unavailable state.

### Enhance the existing content in place

Use the HTML steps as the only source of the instructions. Once Leaflet is
ready, replace each step's content wrapper with a native button that contains
the same nodes. This keeps focus, order, and text intact and avoids two copies
of the route that can drift apart.

### Test the keyboard path that users actually have

Hard-coded counts can pass the wrong behavior. A skip link and zoom controls
are real Tab stops. Start with the skip link, assert focus at important
boundaries, and use actual key presses. Do not use `.focus()` to bypass the
path you claim to test. Recipe 04's test now also checks the computed focus
outline.

### Report the limits of the verification

Automated axe scans cannot show that route text survives a failed script, that
a focus target is in a sensible order, or that a screen reader announces it
well. Record which browsers and checks were used and which were not. The
Recipe 04 work was checked in Chrome at 1100px, but not with a real screen
reader, at 200% zoom, or in forced-colors mode.

## Still open

- Other recipes still create their text alternatives in JavaScript. Recipe 04
  is the first to keep them in the initial HTML.
- Leaflet and the map tiles still load from external services. Hosting the
  library locally and testing with all external requests blocked remain
  follow-up work.
- The recipes are demonstrations. They are not a complete municipal service
  and must not be used for excavation decisions.
