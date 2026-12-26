# GitHub repository and Actions configuration

## Repository creation

Create a **new private repository** for this candidate. Upload the contents of the ZIP folder at repository root; do not upload the ZIP as a single file. Use `main` as the default branch. Keep the previous repository unchanged until the new candidate has passed CI and device tests.

## Repository options and impact

| GitHub option | Recommended value | Impact |
|---|---|---|
| Visibility | Private | Keeps internal project metadata and unit planning private by default. |
| Default branch | `main` | Gives workflows one predictable release source. |
| Issues | Enabled | Tracks bugs and decisions without mixing them into code changes. |
| Discussions | Optional | Useful for design proposals; not required for a small unit app. |
| Wiki | Disabled initially | Keep versioned technical documentation in `/docs` beside the code. |
| Projects | Optional | Use only if the team needs a board; Todoist can remain the personal execution list. |
| Actions | Enabled | Runs validation, Android build and controlled deployment. |
| Actions permissions | Read repository contents by default | Limits the damage possible from a workflow token. |
| Workflow permissions | Read-only | Current workflows do not need to write source code. |
| Branch protection | Require pull request + validation on `main` | Stops unvalidated changes reaching the release branch. |
| Force pushes | Disabled on `main` | Protects history and rollback traceability. |
| Deletion | Restrict repository deletion | Reduces accidental loss of source and release history. |

## Actions workflows

- `Validate NSS 393 package`: runs on pull requests and relevant pushes; checks static assets, syntax and Wrangler dry-run.
- `Build NSS 393 Android APK`: builds a debug APK artifact for testing; it is not a production-signed APK.
- `Deploy NSS 393 to Cloudflare Workers`: manual-only (`workflow_dispatch`) and uses the `production` environment.

## Environments and secrets

Create a GitHub environment named `production`. If the account/plan supports required reviewers, add an owner reviewer. Add only these repository/environment secrets when ready to deploy:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Use a Cloudflare token restricted to the intended account and Workers deployment permissions. Never put secrets in files, commits, workflow inputs, screenshots or chat.

## Dependency lockfile bootstrap

The packaging environment used to prepare this ZIP had no usable npm registry connection, so it could not generate a trustworthy `package-lock.json`. The first validation workflow runs `npm install` when no lockfile exists, uploads the generated `NSS-393-package-lock-bootstrap` artifact, and subsequent runs use `npm ci` once the lockfile is committed. Download that artifact from the first successful validation run and add `package-lock.json` to the repository. Do not create a fake lockfile by hand.

## Deployment authority

Use GitHub Actions as the single production deploy authority. Do not simultaneously enable Cloudflare's automatic Git-connected production deployment for the same Worker. Previews can be tested separately; production deployment remains manual.
