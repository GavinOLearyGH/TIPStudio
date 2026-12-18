# TIPStudio — Build the Bag

Independent mobile-first product preview by The Irish Par. V0.1.0 / Phase 5A.

- **My Bag:** record, edit, remove and export clubs and specifications on this device. No account, back end or shared storage. Storage key `tipstudio.bag.v1`; unreadable data is preserved and editing blocked.
- **Club Workshop:** services and explicit email draft to the existing Studio contact. Nothing transmitted automatically.
- **Equipment:** practical reference glossary (not a fitting recommendation).
- **Universal product switcher:** versioned TIPCore 0.1.2 header, styles and routing, canonical Registry 1.0.1 and a local-only seven-product projection for the proposed Phase 5B menu. GitHub Pages navigation routes TIPDaily to its preview. This does not revise the master Registry or any other app yet.

Serve this folder using `python3 -m http.server 8765`. Run `npm test` for data and pin integrity. Install the pinned Playwright version used by CI and run `npm run test:browser` for browser regression. GitHub Pages is a preview only. No cPanel package or production link changes.

Design System V1.1: use the pinned header and approved identity, Heritage theme and mobile-first 560px max-width. Existing Irish Par artwork copied, not changed. No external assets loaded, no production endpoints called by the preview.
