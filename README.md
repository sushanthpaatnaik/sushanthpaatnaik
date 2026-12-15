# sushanthpaatnaik.com - deployable source

Running source of truth for sushanthpaatnaik.com, reconstructed 2026-12-15 from the live
Cloudflare Worker `sushanthpaatnaik`, because the original TypeScript tree was lost with a
sandbox and never pushed.

- `server/` - the Worker's module bundle as deployed: `orig.js` is the entry, the rest are
  its chunks. Compiled React/TanStack Start modules; they render every page and the
  prerendered homepage string (`home.js`).
- `site/` - static assets: client JS/CSS chunks, images, the scroll film, product videos.
- `wrangler.jsonc` - worker name, entry, compatibility flags, assets directory.

## Deploy

    export CLOUDFLARE_API_TOKEN=...      # Cloudflare Workers API token (Instinct deploys)
    export CLOUDFLARE_ACCOUNT_ID=7f3fbc9002e838e84dba8017cad9aabb
    npx wrangler deploy

Change `name` in `wrangler.jsonc` to deploy to a preview worker. Live is `sushanthpaatnaik`.

## Verified baseline

Rebuilt from live and redeployed to `sushanthpaatnaik-rebuild-preview` on 2026-12-15: 321 URLs
compared against live - status, content type and body identical apart from a per-request
router timestamp and the hostname.

Live rollback point at this commit: deployment `7105cd83-df8e-47ff-87fe-57494a0b79bd`,
version `460ca2b2-5acc-47d6-a181-2aa7f2e77ca0`.

## Rollback, one line

    npx wrangler rollback 7105cd83-df8e-47ff-87fe-57494a0b79bd

(with CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID set as above). That deployment id is the
site as it stood on 2026-12-14 15:54 IST, verified healthy. `npx wrangler deployments list`
shows later ones.

## What is proved, and what is not

Proved (2026-12-15):
- 321 URLs compared live vs `sushanthpaatnaik-rebuild-preview`: status, content type and body
  identical, apart from a per-request router timestamp and the hostname. Three files differ now
  and only because they carry the Part One tagline change.
- Runtime: one homepage load issues no failed requests except Cloudflare's own `/cdn-cgi/rum`
  beacon. `/__errlog` answers 200 as it does on live.
- `/sequences/inventor-story-sp15d-h/hd` (481 frames) and the closing city poster are mirrored.

Known and not a regression: the homepage throws React hydration warning #418 on live as well as on
the rebuild. It is pre-existing (the loader gate's own comment in the bundle says so). Leave it
alone unless it is being fixed deliberately.

Not proved:
- Dynamic SSR routes are not exercised by the static set. The entry is now `server/index.js`
  (the one the site actually runs), but no dynamic route has been compared against live.
- No visual comparison beyond screenshots at 390 and 1440 at chosen scroll positions.

## History of gaps found

1. `/sequences/*` frame fallback missing (about 1,200 failed requests on the preview). Fixed.
2. `/film/city-night-*.webp` closing poster missing. Fixed.
3. `/__errlog` 404 because the rebuild deployed `server/orig.js` as its entry instead of
   `server/index.js`, the wrapper the site actually runs. Fixed; the route now answers 200.

## Deploy rule (added 2026-12-15 after an incident)

Never deploy live from a snapshot. On 2026-12-15 between 04:06 and 09:43 IST live was served from a
tree mirrored at 03:19, which predated the tablet-chrome fix and carried no `site/_headers`, so the
chapter credit line sat under the fixed bottom bar again and every film frame and bundle revalidated
on load. The self-audit agent restored live to 99dd7137 at 09:43.

Before any live deploy:
1. Take the live asset manifest and the current live page first, and diff the deploy tree against it.
   Anything present on live and absent from the tree would be deleted by the deploy.
2. The tree must contain `site/_headers` (immutable caching for assets and frames).
3. Only deploy a change that has been approved, and report the version and the rollback point.
