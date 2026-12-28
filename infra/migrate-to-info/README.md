# Move the marketing site from digilist.no to info.digilist.no

Decision: `digilist.no` becomes the marketplace (it redirects to `app.digilist.no`); this site moves to `info.digilist.no`.

DNS: `info.digilist.no  A  72.61.23.56` is already created (one.com).

## Order

1. **Phase 1 on the VPS** (additive, `digilist.no` is untouched):
   `bash infra/migrate-to-info/01-add-info-vhost.sh` (dry run), then `APPLY=1 bash ...`.
   It clones the live `digilist.no` server block to `info.digilist.no`, gets a certificate, tests nginx, reloads. Check `https://info.digilist.no/` loads.
2. **Merge this PR and deploy the site** (`./deploy.sh`). Canonicals, sitemap, robots, llms*.txt and JSON-LD now say `https://info.digilist.no`.
3. In Search Console add the `info.digilist.no` property, submit its sitemap, and use "Change of address" from `digilist.no` once Phase 2 is live.
4. **Phase 2 on the VPS** (the switch): `bash infra/migrate-to-info/02-apex-switch.sh` (dry run), then `APPLY=1 bash ...`.
   - marketing paths on `digilist.no` -> 301 to the same path on `info.digilist.no`
   - everything else -> 302 to `app.digilist.no`
   - `/.well-known/apple-app-site-association` and `assetlinks.json` stay on the apex (no redirect; the Vipps return link needs them)
   - Undo: `bash 02-apex-switch.sh rollback`.
5. After a week with no problems: change the 302 to 301 in the generated apex file.

## What this PR changes in the repo

Every absolute `https://digilist.no` / `https://www.digilist.no` in `src/`, `public/`, `scripts/`, `server/`, `infra/`, `index.html` (canonicals, hreflang, JSON-LD, sitemap, robots, llms.txt, the 301 targets in `server/nginx.snippet.conf`, tests) is now `https://info.digilist.no`. Hosts `app.`, `dashboard.`, `convex.` and e-mail addresses are not touched.

Not changed: `convex/`, `docs/`, `apps/docs/` (separate docs site).

## Not verified

The scripts were syntax-checked (`bash -n`) and the nginx block rewriting was tried on a sample config. They have not been run on the VPS. Read the dry-run output before applying.
