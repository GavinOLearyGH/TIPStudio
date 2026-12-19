# TIPStudio V0.2B — Equipment Education Library

Catalog version 1.0.0, independent of the draft Bag Data Contract and TIPCore.

## Information architecture

Understand → category → lesson. Search across local titles, terms, descriptions and lesson text, with title and keyword matches ranked ahead of body text. Plain-text queries are not stored or sent. Clear restores the category listing; returning from a lesson preserves the query until the golfer returns Home.

- Club Specifications (8): loft, lie, length, swingweight, shaft and flex, grip, shaft weight, adjustable settings.
- Understanding Fitting (6): fitting process, static and dynamic fit, shot patterns, launch monitor readings, distance types, equipment versus technique.
- Build Your Bag (6): club roles, 14-club limit, gapping, wedge lofts, bounce and grind, long-game options.
- Care & Maintenance (4): grip condition, cleaning, storage, inspection and repair.

Each lesson answers four questions: what is it, why does it matter, how does it affect my golf, and what can I do? Related lessons and references are available at the end. A contextual link to an existing product destination is included only when useful. No automatic referral, commercial claims, product ranking or sales recommendation.

## Editorial boundaries

Original, beginner-friendly explanations informed by USGA rules and equipment standards, TrackMan parameter definitions, PING fitting documentation, GolfWorks clubmaking references, Vokey wedge fitting material and Golf Pride grip-care guidance. Source names and URLs live in the catalog and appear on relevant lessons. Manufacturer references explain concepts; they are not an endorsement or a universal prescription. Content is reference-checked introductory material, not an individual fitting prescription or professional certification. A qualified fitter's editorial review remains advisable before production release.

Distinguish stated versus measured specs, labelled flex versus shaft performance, and carry versus total versus observed on-course distances. No fixed yardages, universal loft gap, or universal fitting prescription. Do not infer missing distances. Retain all six original specification explanations and the existing fitting-first philosophy. Do not introduce third-party integrations or alter stored club records.

## Stable routes and data

- `#/understand` (legacy alias `#/equipment`)
- `#/understand/<category-id>`
- `#/understand/lesson/<lesson-id>`

Catalog: `education.mjs`, with stable category and lesson IDs, four ordered plain-text sections, keyword metadata, reference keys, related lesson and optional contextual action. Search is a pure function and does not fetch external content. Reference links are user-initiated. Unknown category/lesson routes show the library rather than a blank screen. Future interactive tools may reuse this metadata but are out of scope.

No changes to My Bag storage, Workshop, shared header or cross-product links. No backend, account, external API, new storage key, production deployment or cPanel changes.
