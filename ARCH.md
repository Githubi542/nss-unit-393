# Architecture

## Single source tree

`public/` contains the PWA runtime and is also the Capacitor `webDir`. Cloudflare serves those same assets through Workers Static Assets. The Android APK bundles them locally; it is not a remote-site wrapper.

## Runtime layers

- `public/index.html`: app shell, views, storage, calendar and unit workflows.
- `public/sw.js`: versioned offline cache; cache-first navigation; background refresh; previous-cache fallback during upgrade.
- `public/studio-module.js`: Creative Studio tools.
- `public/nss393-advanced-addon.js`: year/batch workspace and Video Lab additions.
- `public/nss393-knowledge-reminders.js`: NSS knowledge notes and local reminders.
- `public/nss393-date-atlas.js`: expanded date references, activity prompts, reflective copy and fact-checked news-report drafting.
- `public/nss393-capacitor-native.js`: Android native share and notification bridge, bundled by esbuild for Capacitor.

## Data boundaries

The browser/PWA stores data in its origin's localStorage. The Android APK stores data in its own Capacitor origin. These stores are separate. Cloudflare deployment does not copy, inspect or migrate local device records. Cross-origin and website-to-APK transfers require an explicit export/import backup.

## Performance and offline strategy

The app shell and essential scripts are cached; the service worker returns cached navigation immediately and refreshes in the background. Optional update checks run after initial rendering and never gate startup. Large artwork is converted to WebP and cached as part of the core asset set. No external JS/CSS runtime dependency is introduced.

## Deployment authority

GitHub Actions is the sole intended production deployment authority. The Cloudflare workflow is manual-only, uses a protected `production` environment, validates, dry-runs, then deploys. Do not enable a second automatic Cloudflare Git deployment pipeline at the same time.


## Editorial and location subsystem (1.0.0)
`public/nss393-editorial.js` is a local-only helper module for administrative location fields, evidence-status classification, provenance badges and the NSS logo explainer. It is pre-cached by the service worker. It introduces no backend, geolocation request, telemetry or user-data upload. See `docs/EDITORIAL.md`.
