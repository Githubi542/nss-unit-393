# New GitHub repository

Suggested repository: `nss393-app` (or `nss-unit-393`).

1. Create a new empty repository with `main` as the default branch.
2. Extract `nss393-v1.zip`; upload the contents of the `nss393-v1/` folder into the repository root. Do not upload the ZIP or add another nested folder.
3. Keep real volunteer records, personal photos, backup JSON, API tokens, `.env` files and signing keys out of Git.
4. Use Node 26 and npm 11 as configured in the workflows. Let the first CI run generate `package-lock.json`, download its bootstrap artifact, then commit that lockfile for reproducible installs. Do not fabricate a lockfile.
5. Before Cloudflare deployment, verify the existing Worker is actually named `switch`; configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions secrets and use the protected `production` environment.
6. Keep Android ID `in.nssunit393.app` and the original signing certificate for upgrades to an already installed APK.
7. Run validation, build the debug APK, install on the target phone, test offline and data restore, then deploy to a preview before production.

The repository is not created by this ZIP. No remote repository, push or deployment is claimed.
