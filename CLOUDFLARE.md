# NSS Unit 393 — Cloudflare Workers + Wrangler release setup

Target currently requested by the project owner: `https://switch.nssunit393.workers.dev/`.

## Critical deployment guardrails

1. This package is configured for the existing Worker name `switch` under the `nssunit393.workers.dev` account subdomain. In the Cloudflare dashboard, confirm the existing Worker is named exactly `switch` before any deploy. If the existing Worker has a different name, STOP and change only `wrangler.jsonc` after confirming the actual Worker; do not create a new Worker or change the public hostname by guesswork.
2. Keep the existing hostname, origin, root path, PWA scope and local storage key `nss393-unit-v1` unchanged. Do not deploy under a subfolder, a new Worker name, or a different domain for production.
3. Do not delete the existing Worker, old deployments, or browser storage. Do not add a database/KV/R2 binding for this static offline app. No server-side shared-data or cloud backup feature is enabled by this package.
4. Before production deployment, export a backup from the currently installed app and keep it somewhere safe. The deployment does not read or copy browser localStorage; it must not need to.
5. Do not put real volunteer records, exported backups, API tokens, `.dev.vars`, or `.env` files in a public Git repository.

## What is configured

- Wrangler v4 configuration (`wrangler.jsonc`) using Workers Static Assets; no deprecated Workers Sites configuration.
- Runtime assets are in `public/`; `sw.js` stays at the origin root as `/sw.js`.
- `_headers` gives the app shell, manifest and service worker revalidation/no-store behaviour and basic response hardening headers.
- `scripts/preflight.mjs` checks required files, stable storage key, manifest start URL, script references and service-worker precache entries.
- `npm` scripts for local preview, dry-run, upload-only preview, deployment history and rollback.
- GitHub Actions for validation, Android APK builds and manual production deployment. Automated deployment is opt-in until repository secrets are configured.

## Recommended release flow — preview first, production second

### A. Confirm the existing Worker in Cloudflare

1. Open Cloudflare Dashboard → Workers & Pages.
2. Find the existing Worker serving `switch.nssunit393.workers.dev`.
3. Confirm its Worker name is exactly `switch` and that the account's workers.dev subdomain is `nssunit393`.
4. If the worker is named differently, do not deploy this config unchanged. The `name` in `wrangler.jsonc` must match the existing Worker name for an existing-worker deployment / Git connection.

### B. Test locally (requires Node.js 26 LTS + internet for dependency installation)

From this project folder:

```sh
npm run check
npm run dev
```

Open the local URL printed by Wrangler. Check `/`, `/sw.js`, `/manifest.webmanifest`, `/icon-192.png`, and `/nss393-advanced-addon.js`. `localhost` is a secure context for service workers. Do not use a static preview server that returns 404 for `/sw.js`.

Then stop local preview and run:

```sh
npm run deploy:dry
```

This validates the Wrangler upload bundle; it does not deploy production.

### C. Upload a version without switching production traffic

Authenticate Wrangler using `npx wrangler login` (interactive browser login) or an account-owned API token. Then:

```sh
npm run preview:upload
```

This uploads a version but does not by itself switch the production deployment. Inspect the version/preview information printed by Wrangler and test it before deploying. Version preview URLs are not the permanent production URL. Confirm the exact behaviour shown by your Wrangler version and dashboard before proceeding.

### D. Deploy to the existing production Worker

Only after preview tests pass and the Worker identity is confirmed:

```sh
npm run deploy
```

This changes the active deployment for Worker `switch`. It should keep `https://switch.nssunit393.workers.dev/` when deployed to the existing Worker under the same account. Cloudflare propagation is not instantaneous.

### E. Verify after deployment

Check these URLs in an ordinary browser tab and in the installed PWA:

- `https://switch.nssunit393.workers.dev/`
- `https://switch.nssunit393.workers.dev/sw.js`
- `https://switch.nssunit393.workers.dev/manifest.webmanifest`
- `https://switch.nssunit393.workers.dev/icon-192.png`
- `https://switch.nssunit393.workers.dev/nss393-advanced-addon.js`
- `https://switch.nssunit393.workers.dev/nss393-knowledge-reminders.js`

`/sw.js` must return JavaScript, not an HTML 404 page. In Settings, check app update status. Test offline launch only after the new release has been opened online once and its service worker has installed. Test with a backup first; do not clear site data as a troubleshooting step.

### F. Roll back if necessary

List recent deployments:

```sh
npm run deployments
```

Rollback interactively:

```sh
npm run rollback
```

Or specify a known version ID:

```sh
npx wrangler rollback <VERSION_ID> --name switch
```

A rollback changes the active Worker version; it does not restore or modify browser localStorage. Keep the same data schema/storage key across releases. Cloudflare notes that rollback propagation can take time and that old pages may request assets absent from an older version, so verify the restored version after rollback.

## Cloudflare authentication

Preferred: interactive login on a trusted machine/browser:

```sh
npx wrangler login
```

For GitHub Actions, create a Cloudflare API token restricted to the correct account and Workers scope, with the minimum permission needed to edit the existing Worker. Store it only as GitHub Actions secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Do not paste tokens into chat, source files, `wrangler.jsonc`, or a public repository. Deploying an existing Worker requires Workers Editor access scoped to that Worker or Workers product. Creating a brand-new Worker generally requires broader Admin access; this package must not be used to create a replacement Worker accidentally.

## GitHub / Cloudflare automated build option

1. Put the contents of this project in a private GitHub repository (recommended because project metadata and future unit content may be sensitive).
2. In Cloudflare → Workers & Pages → select the existing `switch` Worker → Settings → Builds → Connect repository.
3. Ensure the repository root contains `wrangler.jsonc`, and the Worker name in the config is exactly `switch`.
4. Add the two GitHub Actions secrets above if using the included workflow.
5. The included production workflow is manual-only (`workflow_dispatch`) and uses the GitHub `production` environment. It validates and dry-runs before deployment. Configure required reviewers on that environment if you want an explicit approval gate.

Use either Cloudflare Workers Builds or GitHub Actions as the production deploy authority, not two competing pipelines. If using Cloudflare Workers Builds, configure its build command and root directory to match this package and use the validation workflow separately.

## Android-only note

Wrangler is a Node.js CLI. If you only have an Android phone, the simplest repeatable route is to keep the source in GitHub and connect the existing Worker through Cloudflare Workers Builds. You can manage repository files and Cloudflare settings in the mobile browser, but the first connection and API-token setup still require careful account-level confirmation. Do not use an unknown third-party “Wrangler mobile” site or share an API token with anyone.

## What this package does NOT do

- It does not log into Cloudflare or deploy anything by itself.
- It does not create or modify your Cloudflare account, DNS, routes, secrets, KV, D1 or R2.
- It does not add online backup, accounts, multi-user sync, or server-side volunteer data.
- It does not certify the Android UI, media rendering, or PWA lifecycle on your phone.
- It does not generate/sign an APK.

## Official documentation

- Workers Static Assets: https://developers.cloudflare.com/workers/static-assets/
- Get started: https://developers.cloudflare.com/workers/static-assets/get-started/
- Wrangler configuration: https://developers.cloudflare.com/workers/wrangler/configuration/
- Static asset headers: https://developers.cloudflare.com/workers/static-assets/headers/
- Cloudflare Workers Builds: https://developers.cloudflare.com/workers/ci-cd/builds/
- Workers authorization: https://developers.cloudflare.com/workers/authorization/
- Versions and deployments: https://developers.cloudflare.com/workers/versions-and-deployments/
- Rollbacks: https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/


## Automatic backup and cloud sync boundary

The optional folder-backup feature can periodically write to a folder that the user explicitly selected and that the browser still permits. It cannot guarantee background execution while closed. No automatic cloud upload is active. Cloud sync is a separate authenticated service requiring a configured private backend and explicit unit consent; do not expose a public unauthenticated upload endpoint for volunteer data.
