# TIPStudio — Build the Bag

Independent mobile-first product preview by The Irish Par. V0.2B — The Equipment Education Library.

- **Understand:** 24 searchable lessons in four categories, with practical explanations, related lessons and cited further reading. The six original specification explanations are retained. The old `#/equipment` route remains an alias to `#/understand`. See [the education library](docs/education-library.md) for editorial and route details. Interactive tools are a subsequent phase.
- **My Bag:** record, edit, remove and export clubs and specifications on this device. No account, back end or shared storage. Storage key `tipstudio.bag.v1`; unreadable data is preserved and editing blocked. Existing JSON exports and club data remain unchanged.
- **The Workshop:** four existing service categories and explicit email draft to the existing Studio contact. Nothing transmitted automatically. Existing user-owned workshop illustration retained and labelled; no invented project photographs.
- **Universal product switcher:** locally pinned TIPCore 0.1.3 header/design, 0.1.4 focus, 0.1.5 Registry 1.2.0 and the shared Clubhouse return menu. GitHub Pages navigation routes TIPDaily to its preview and displays TIP Training. No changes to TIPCore, registry, shared assets, or other products.

The [proposed Bag Data Contract 1.0.0 draft](docs/bag-contract/README.md) and [example fixture](docs/bag-contract/fixtures/example-bag.json) are documentation only. No migration, import UI, API connection or account is introduced.

Serve this folder using `python3 -m http.server 8765`. Run `npm test` for data and pin integrity, `node tests/brand-015-source.mjs` for the current registry, and `npm run test:browser` with the CI-pinned Playwright version for browser regression. GitHub Pages is a preview only. No cPanel package or production link changes.

Design System V1.1: pinned header and approved identity, Heritage theme and mobile-first 560px max-width. Existing Irish Par artwork copied, not changed. No external assets loaded, no production endpoints called by the preview.
