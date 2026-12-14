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

## Known gap in the rebuild

`/sequences/*` (the scroll film's frame fallback, several sequences of ~400 WebP frames) is not
in `site/` yet. The pages still work because the film itself is served as video, but the frame
path 404s on the preview worker where it succeeds on live. Mirror those before treating the
rebuild as complete.

## Verify a deploy

    node scripts/verify.mjs <url> /tmp/cap/name 390 844 0 0.5 1

Screenshots at the given scroll fractions, plus console errors, failed requests and hydration
warnings. Needs `npm i puppeteer-core` and /usr/bin/google-chrome.
