# VihaRa API

Content API for VihaRa (Node, Express, MongoDB Atlas). The website reads districts, places and stories from it, and uses its bundled data when the API is not set up or not reachable.

## Setup

1. Node 20 or newer.
2. `npm install`
3. Copy `.env.example` to `.env` and fill it in.
4. Add your IP address to the Atlas access list.
5. `npm run db:check`
6. `npm run seed`, then `npm run dev`

To point the website at it, copy `client/.env.example` to `client/.env.local` and restart the client.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start and restart on changes |
| `npm start` | Start |
| `npm run seed` | Load `data/seed/` into the database (adds and updates, never deletes, refuses in production) |
| `npm run seed:dry` | Check the seed files without touching the database |
| `npm run db:check` | Connect, print the database name, exit |
| `npm test` | Tests, on an in-memory MongoDB |
| `npm run lint` | ESLint |

## Endpoints

All are `GET`, under `http://localhost:4000/api`.

| Endpoint | Example |
|---|---|
| `/health` | `/health` |
| `/districts` | `/districts` |
| `/districts/:id` | `/districts/kinnaur` |
| `/places?district=&q=&page=&limit=` | `/places?district=kinnaur&limit=10` |
| `/places/:id` | `/places/gobind-sagar` |
| `/stories` | `/stories` |
| `/stories/:id` | `/stories/spiti-monasteries` |
| `/stories/:id/related` | `/stories/spiti-monasteries/related` |
| `/search?q=` | `/search?q=kalpa` |
| `/safety?district=` | `/safety?district=kinnaur` |
| `/villages?district=&page=&limit=` | `/villages?district=shimla` |
| `/gi-products` | `/gi-products` |
| `/programmes?district=` | `/programmes?district=kinnaur` |

- `/places` and `/villages` answer `{ data, page, limit, total }`. `limit` is 20 by default and at most 100.
- Errors are `{ "error": { "code": "NOT_FOUND", "message": "..." } }`. Unknown or invalid query parameters give 400.
- While the database is down, everything except `/health` answers 503.
- Limit: 300 requests per 15 minutes per IP. Write routes, when added, also get `writeRateLimit` (20 per 15 minutes).

## Status words

Every record has a `status` and a `source`.

- `demo`: placeholder text written for the website, not checked.
- `research`: measured by the research paper. Internal only.
- `to-verify`: from a list or a plan, not yet checked.
- `official`: copied from a government page on the date in `lastChecked`.
- `verified`: checked in the field or against two sources. Nothing is at this level yet.

## Adding a record

1. Add it to the matching file in `data/seed/`, with a new `id`, an `order`, a `status` and a `source`. Never invent data.
2. `npm run seed:dry`
3. `npm run seed`
4. Restart the website tab to see it.

Image fields hold a file name from `client/src/assets/Images/` without the extension, a full web address, or `null`. Details are in `data/seed/README.md`.

The website keeps its own copy of districts and stories in `client/src/data/`. The tests check that the two match, so change both.

## Internal data

`data/seed/*.internal.json` holds unpublished research data. **It is never committed.** Git ignores it, and the API never returns internal rows, `networkKm` or `relativeDistance`.

## If the connection fails with `querySrv ECONNREFUSED`

Node could not look up the Atlas address with the system's DNS settings. Add this to `.env`:

```
DNS_SERVERS=1.1.1.1,8.8.8.8
```

Leave it unset if connecting already works.

## Deployment

The API ships as a container (`Dockerfile`) to Azure Container Apps, with the site on Vercel and the data on Atlas. Steps, variables, costs and rollback are in [docs/deployment.md](../docs/deployment.md). Nothing is deployed yet.

## Known issues

**A test worker sometimes crashes on Windows.** `npm test` fails with `Worker forks emitted error` and `Worker exited unexpectedly with exit code 3221226505` (`0xC0000409`). It names whichever test file was running, and no assertion has failed. Run the tests again: they pass. The cause is not known.

Measured on Node 24.15.0, Vitest 5.1.2 and mongodb-memory-server 12.1.0, 20 runs each:

| Setup | Crashed runs |
|---|---|
| Default (`forks` pool) | 1 |
| One fork shared by all files (`--maxWorkers=1 --no-isolate`) | 6 |
| One MongoDB started in `globalSetup`, none started by the workers | 2 |

Closing connections was also checked: every test file already disconnects and stops its MongoDB.
