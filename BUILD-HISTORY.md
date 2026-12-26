> Internal engineering context only. The current public application identity is NSS Unit 393 V1.0.0. The following notes describe how retained features entered the consolidated codebase; they are not separate app releases.

> Historical engineering note. These were intermediate development packages, not the current app version. The public app identity is V1.0.0.

# NSS Unit 393 — earlier development baseline

This is an additive intermediate development candidate. Existing app features, high-resolution source images, and the primary data keys are retained.

## Added
- NSS Discovery Hub with three educational mini-games: community grove planning, waste sorting, and service decision scenarios.
- Branching, playable prevention story focused on peer pressure, respectful support, privacy, and stigma reduction. It does not portray people who need help as dangerous or “out of their mind”.
- NSS quiz with explanations and locally stored progress.
- NSS Compass orientation library: NSS purpose, motto, history, volunteer conduct, supplied Malayalam song fragment, and a note to use the Programme Officer's authorised NSS clap pattern.
- Editable NSS coordination directory/flowchart with descriptions, parent links, photo upload, JSON import/export. The starter chain is explicitly a template and must be verified against current official/state/institutional instructions.
- Notification preference panel with Malayalam notification body option and test bell. Native notification delivery depends on user permission and Android notification settings.
- Optional periodic backup to a previously selected local folder, subject to browser permission and foreground/background limitations.

## Quality and compatibility
- Retains original full-resolution PNG source assets and existing WebP derivatives; no additional image compression or HTML feature removal was applied.
- Uses Node.js 26.15.0 (LTS line), Capacitor core/android/CLI 9.2.1, filesystem 9.0.0, share 9.0.2, splash-screen 9.0.3, status-bar 9.0.2, local-notifications 9.0.1, Wrangler 4.177.0, and esbuild 0.28.2 as checked on 2026-12-26.
- Adds the Discovery module to the offline shell cache.

## Important limitations
- No cloud auto-upload is enabled. A private cloud backup requires an authenticated account, server-side authorization, secure storage, retention/deletion controls, and explicit opt-in. Do not upload identifiable volunteer data to a public endpoint.
- PWA updates can be applied automatically when the browser checks and installs a service worker; the browser controls check timing. Android APK updates still require a newer APK signed with the same signing key and a supported install/update path.
- PWA notifications require HTTPS and user permission; background delivery is browser-dependent. Native local notifications require Android permission/settings.
- No official NSS hierarchy is asserted by the sample directory. Verify each role and reporting path before entering names or publishing the chart.

---

> Historical engineering note. These were intermediate development packages, not the current app version. The public app identity is V1.0.0.

# NSS Unit 393 — intermediate development candidate

## Implemented in this package

- Reworked service worker: cache-first app shell, immediate cached navigation, background refresh, old-cache fallback during upgrades, versioned cache name.
- Deferred online update check so startup is not held up by network availability.
- Optimised high-resolution logo asset from 2.4 MB PNG to approximately 143 KB WebP and the 320px header mark to approximately 14 KB WebP; removed the large embedded base64 image from the HTML shell while retaining the original PNG source in this candidate.
- Four NSS palette combinations: blue/white, blue/black, red/white, red/black; theme transitions respect reduced-motion settings.
- Test Centre removed from primary navigation and added to Settings.
- New Date Atlas with 14 educational observance references, Kerala/India-relevant service ideas, original English and Malayalam reflections, official NSS/India/UN/UNEP source links and a factual news-report drafting tool.
- Node.js 26 LTS toolchain; Capacitor 9; Java 21; Android API 37.
- Updated GitHub Actions and manual-only Cloudflare production deployment workflow.
- Expanded architecture, data-preservation, release and editorial documentation.

## Preserved invariants

- Primary local data key: `nss393-unit-v1`.
- Existing app ID: `in.nssunit393.app`.
- Existing legacy migration logic retained.
- Existing user data is not included in the package and no storage-clearing operation is added.

## Verification status

Static preflight, JavaScript syntax, ZIP integrity and browser-independent checks are run during packaging. A real Android APK build, live Cloudflare preview, cold offline launch on the target phone, media codec behavior and production backup/restore round-trip require GitHub Actions and device verification. This package does not claim those device tests have already passed.
