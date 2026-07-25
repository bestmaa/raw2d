# Product Mobile Viewport Check

This check protects the small-screen product experience for `/`, `/doc`, `/readme`, `/studio`, `/examples/`, and `/examples/react-basic/`.

## What It Verifies

- all product, docs, Studio, examples, and React routes return browser-loadable HTML through Vite
- homepage navigation stays visible and swipe-safe instead of disappearing
- docs and readme layouts collapse to one column below `760px`
- sticky sidebars become normal document flow on mobile
- search input can shrink without overflowing
- code blocks use horizontal scrolling instead of breaking the page
- live example panels stack below the topic content
- React canvas preserves its logical aspect ratio inside a narrow container
- Studio app panels collapse to one column, keep primary actions scroll-safe, and keep the artboard inside the viewport

## Run

```bash
npm run test:browser:mobile
```

`test:browser:mobile-docs` remains as a compatibility alias. The check starts a local Vite server, opens every protected route through HTTP, and audits the mobile CSS contracts that make the product usable on a phone-width viewport.

## Manual Browser Check

Open DevTools device mode at `390px` width and check:

- sidebar appears above content and remains readable
- search input and button fit the width
- long code blocks scroll horizontally
- next/previous buttons stack cleanly
- live control panels do not overlap content
- homepage Docs and Examples links remain reachable
- React Canvas and WebGL modes keep the same aspect ratio
- Studio grid stacks and panels remain scrollable
