# The portal has its own repo, address and accounts

**Context.** The portal lived inside `ent-website` and was about three quarters of its code. Its API
and database ran in one member's personal accounts and were deployed by hand, so a merge could
publish the site without the API it needed. Anyone who edited a photo on the site also had write
access to the portal's code.

**Options.**

1. Leave the code where it was and only move the hosting.
2. Split the repo and keep `www.entcornell.com/portal` through a rewrite.
3. Split the repo and give the portal its own address.

**Decision.** Option 3: `ent-cornell/ent-portal` at `portal.entcornell.com`, pages and API in one
Vercel project of the club, with a new database filled from an export of the old one. Moving the
database meant everyone signs in again anyway, so it was the moment to change the address.
This replaces the hosting part of
[2026-12-13](2026-12-13-brothers-portal-backend.md).

**Consequences.**

- A merge publishes the pages and the API together, and nobody's personal account is involved.
- The site and the portal have separate permissions and checks.
- A few files (`src/shared/`) exist in both repos and are changed twice.
- Accounts, invites, the audit log and uploaded photos did not come over: members sign in again
  with Google and the roster links them to their profile.
