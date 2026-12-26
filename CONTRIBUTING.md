# Contributing to NSS Unit 393

1. Work on a feature branch; do not edit `main` directly.
2. Do not use real volunteer data in test fixtures, screenshots, commits or issues.
3. Run `npm run check` and `npm run check:syntax` before opening a pull request.
4. Preserve the `nss393-unit-v1` storage key and legacy migration order. Data migrations require explicit backup/restore tests.
5. Test offline changes with an installed PWA after the new service worker has completed installation. Never clear production site data to make a test pass.
6. Keep the Android application ID and production signing certificate stable.
7. Do not commit generated APKs, `node_modules`, Android build outputs, private backups, secrets or signing keys.
8. Include screenshots only with synthetic data and no personal information.
