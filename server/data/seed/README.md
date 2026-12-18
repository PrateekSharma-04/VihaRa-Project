# VihaRa seed data

These JSON files load into MongoDB with `npm run seed` (in `server/`). They go in `server/data/seed/`.

| File | Records | What it is | Goes to GitHub? |
|---|---|---|---|
| `districts.json` | 12 | The 12 districts, in the shape the website already uses (without places) | Yes |
| `places.json` | 30 | Places shown on district pages. 20 have no picture yet (`image: null`) | Yes |
| `stories.json` | 6 | Story pages, with content blocks and related stories | Yes |
| `safetyContacts.json` | 35 | State and national helplines, Shimla and Kinnaur police stations | Yes |
| `giProducts.json` | 10 | Geographical Indication products of Himachal | Yes |
| `programmes.json` | 12 | Villages in national tourism programmes | Yes |
| `villages.json` | 14 | Village catalogue rows (Shimla corridor, Kinnaur pilot and candidate villages). No coordinates yet | Yes |
| `villages.internal.json` | 27 | Rows from the research paper (Shimla and Mussoorie), with its distance figures | **No. Git ignores it** |

## Status words
Every record has a `status` and a `source`.

- `demo`: placeholder text written for the website. Not checked against any source.
- `research`: measured by the research paper. Internal only.
- `to-verify`: from a list or a plan, not yet checked.
- `official`: copied from a government page on the date in `lastChecked`.
- `verified`: checked in the field or against two sources. Nothing is at this level yet.

## Images
`heroImage`, `image` and `coverImage` hold a file name without the extension (for example `kalpa-kinnaur`), or `null`. The website finds the file in `client/src/assets/Images/`. Later a full web address (Cloudinary) can be used in the same field.

## Notes
- The research-paper rows are `visibility: "internal"`. The public API never returns them.
- Coordinates are blank on purpose. The India Post file is not used because many of its coordinates are wrong.
- Source for everything else: `VihaRa_starter_dataset.xlsx`, built 12 December 2026.
