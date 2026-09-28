# ED Library UI revamp plan

## Outcome
Deliver a polished, responsive React landing page that can be shared as a visual revamp proposal for ED Library, without backend integration.

## Structure
- `src/main.jsx`: application shell, content data, interactive product and FAQ state.
- `src/styles.css`: complete responsive visual system, layout, component states, and motion.
- `public/manus-routes.json`: route manifest for the single-page home route.
- `app.config.ts`: project logo metadata.

## Product experience
1. Responsive navigation with brand, anchor links, Login, and a mobile menu.
2. Hero with product promise, dual CTA, proof chips, and a composed workspace mockup.
3. Product suite section with Courses, Library, Exams, Records cards and a live detail panel.
4. Audience section with six organisation use cases.
5. Benefits section using concise operational outcomes and a systems diagram.
6. Demo walkthrough with a frontend-only tabbed flow.
7. Pricing/subscription overview with three presentational plan cards.
8. FAQ accordion and final CTA/footer.

## Serving and delivery
This is a static frontend-only SPA. Vite builds to `dist`; no server, database, auth, or API integration is needed. In development the app listens on port 3000 and uses root-relative assets and anchors. Static publication should upload `dist` with a SPA fallback for `/`.

## Verification
Use the Vite production build, TypeScript/JS diagnostics where available, and an HTTP check against `/manus-routes.json` after starting the dev server. Responsive CSS covers desktop, tablet, and mobile breakpoints.
