# Changelog

All notable changes to the portal are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
What happened before December 24, 2026 is in the changelog of
[ent-website](https://github.com/ent-cornell/ent-website/blob/main/CHANGELOG.md), where the portal
lived.

## [Unreleased]

### Added

- `docs/pages.md`: how each page behaves, moved from ent-website's README.

### Changed

- Any approver (the exec board and the Director of Tech, listed in `.github/CODEOWNERS`) can
  approve and merge a change, not only the VP of Tech. `CONTRIBUTING.md` says how to add an exec
  member once they have a GitHub account.
- The portal has its own repo and its own address, `portal.entcornell.com`. The pages and the API
  are one app: pages moved from `/portal/...` to `/...`, and the API stays at `/api/portal/...`.
- A header with the logo and a link to entcornell.com, and a short footer, replace the site's.

### Removed

- `npm run db:brothers-page`, a one-time import that already ran.

### Security

- `@vercel/blob` 3, which drops a `zod` version with a high-severity advisory.
