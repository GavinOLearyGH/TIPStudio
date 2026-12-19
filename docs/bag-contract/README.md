# TIPStudio Bag Data Contract — 1.0.0 draft

Status: proposed, 19 December 2026 (TIPStudio V0.2A; Strategic Product Plan V1.3).
This is an independent, portable draft contract, **not** a runtime storage format, an import feature or a TIPCore release. My Bag remains account-free and product-owned. The existing `tipstudio.bag.v1` key, integer version 1 records, and JSON exports are unchanged. Never interpret that legacy version as this semantic version.

The machine-readable JSON Schema in `bag-v1.schema.json` defines a prospective snapshot. The synthetic `fixtures/example-bag.json` illustrates an active club, a retired club, separate distances and a legacy record. These are examples, not measured user data, and are never loaded by the app.

## Data ownership and conventions

- A snapshot has a contract identifier, semantic schema version, club records and independent distance observations associated by stable club ID. IDs are opaque, local and immutable. They identify equipment, not the golfer.
- Each club needs a category, display name and active/retired status. Manufacturer, model, shaft, grip, notes and specifications are optional. A user can start with a single club name and category. Inactive/retired records retain their history; two clubs can share a name or model.
- Numerical specifications have explicit units: degrees for loft/lie, inches/mm/cm for length, g for mass. Lie angle means the absolute measured angle; relative adjustments (e.g. "2° upright") are different data and must remain raw unless a known baseline supports conversion. Swingweight uses a labelled code (not mass).
- Record source (manual, manufacturer, fitter, launch monitor, shot tracker, import, unknown), source label/provider when available, measured-at date (or null when unknown), method/context and original value/unit. Do not silently treat published specs as measured specs. Shaft flex is a label, not a universal scale.
- Missing and null optional properties mean unknown; neither equals zero, a default manufacturer value or an inferred measurement. Preserve original input and provenance. Created/updated timestamps describe record editing, not historical measurement time.
- Active/retired does not delete or overwrite historical records. A future destructive delete should require explicit confirmation and a backup option.

## Distance observations

Separate numerical records allow repeated observations for the same physical club over time. Record:
- type: `carry` (flight to landing), `total` (flight plus ground travel), `on_course` (tracked shot distance), or `source_defined` (provider-specific estimate, filtered metric or unknown semantics);
- source/provider, exact original metric label, measurement method, session context, statistic (individual/mean/median/percentile/provider-defined/unknown), value, unit, date, optional number of shots, confidence/quality notes, source observation ID or import batch ID where available;
- retain estimates as estimates. A provider's computed distance is not automatically measured carry. Treat full swings, partial shots, different devices and indoor/outdoor conditions separately. Dates may be unknown; do not invent them. Unit conversion may be displayed, never replace original value/unit.

Only group comparable type, method, context, statistic and units for gapping. Don't average carry, total and on-course distance together, confuse a vendor smart distance with raw carry or import virtual game shots as real-world measurements. Show sample count and basis; flag gaps or overlap as questions, not prescriptions.

## Legacy compatibility and migration (future approval)

The current `bag.mjs` stores `{version:1, clubs:[...]}` and permits free-text specs and a combined brand/model. V0.2A makes **no writes or migrations to this shape** beyond existing manual editing.

A future opt-in migration must clone (not overwrite) the original key, preserve every stable ID and all raw source fields including ambiguous brand/model and free-text specifications, and validate before committing a new snapshot. Never guess a manufacturer/model split, units, date, or measured status. Map unambiguous club types and name; retain uncertain values in legacyFields. Show review + rollback, do not delete the original key on success, and preserve corrupt raw data/recovery. If migration or persistence fails, leave the old bag unchanged. No account or network calls.

## Future portable import/export

1. Manual entry first. Offer round-trip versioned JSON and documented CSV templates later (separate club/observation tables; stable ID join, explicit units/encoding).
2. Parse locally in a bounded, safe reader (size, row count, JSON depth; no macro execution or arbitrary formulas). Map columns explicitly, preserve raw values and exclude names, GPS coordinates, scores, credentials and other unnecessary data by default.
3. Show preview before any write: recognised/unknown fields, unit conflicts, invalid records, unmatched club names, proposed additions and duplicate candidates. Do not silently truncate or overwrite. Reject unsupported schema versions and allow the user to correct mappings.
4. Match stable source IDs/club IDs first; a manufacturer/model/category/loft or identical record fingerprint is a **candidate**, never proof the clubs are identical. Deduplicate repeated observations by source, stable source observation ID (when present) or deterministic source-row fingerprint + clearly defined context. Do not collapse coincidentally equal yardages; user resolves ambiguous matches and reimports.
5. Confirm selection, add/merge/skip choices and consent for the exact local data. Store only accepted equipment-relevant information; no upload, automatic analytics sharing, or external account connection. Keep existing records/backup and preserve unknown fields on export. Document CSV formula escaping and safe import; export/delete controls must be explicit.
6. Review linked records, unique IDs, valid dates/units and finite values; reject orphan measurements; fail atomically on a write error. Keep source semantics and import batch records for repeat imports and future troubleshooting.

Schema structural validation is only the first gate; the importer must additionally check referential integrity, uniqueness, valid date formats and consent. No runtime validator/import UI, account, external API, shared backend, or My TIP dependency is shipped with V0.2A.

## Third-party feasibility (19 Dec 2026)

| Source | Documented route | Adapter gate |
| --- | --- | --- |
| Trackman | TPS Shot Analysis CSV export; customer API access not offered. | Obtain a consented representative CSV including header, units, club labels and selected parameters. |
| Golf Pad | Playing History CSV; comprehensive export needs Premium. | Inspect actual club/shot files and units; exclude irrelevant round/location data. |
| Garmin Golf | Range session CSV for Approach R10/R50. | Confirm field names, units and measurement semantics for both devices. On-course data export remains unverified. |
| Arccos | Restricted, credentialed On-Course Data API. | No integration without explicit vendor approval and user consent; a supported consumer export was not verified. |
| Shot Scope | My Bag and club performance metrics. | Confirm authorised portable export/fields first; no direct API or file compatibility assumed. |

Primary references:
- https://support.trackmangolf.com/hc/en-us/articles/12985883274139-Shot-Analysis-How-To-Export-A-CSV-File-From-TPS
- https://support.trackmangolf.com/hc/en-us/articles/46524227328411-Info-API-Requests
- https://support.golfpadgps.com/support/solutions/articles/6000218986-how-to-download-or-export-playing-history-
- https://support.garmin.com/en-US/?faq=pit4ClEw6f019Cbs3Uhw59
- https://api.arccosgolf.com/swagger
- https://support.shotscope.com/hc/en-us/articles/115005631465-What-is-the-purpose-of-the-My-Bag-feature

No third-party import has been tested with an actual vendor file. No credentials, account scraping, automated data sharing, runtime external calls or API availability are assumed. Future adapters require independent review and user-authorised representative files.
