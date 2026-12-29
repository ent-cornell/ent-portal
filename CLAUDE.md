# ENT portal

The member portal of Epsilon Nu Tau, Cornell (portal.entcornell.com): a React SPA built with Vite
and its API (Vercel Functions on Postgres), deployed together by Vercel.

**It is not:** the public website, which is `ent-cornell/ent-website`. That site reads two public
feeds from here (`/api/portal/public/people` and `/public/ventures`): changing their shape breaks
it.

The rules for everyone, roles and approvals included, are in `CONTRIBUTING.md`; this file adds
what an agent needs and never loosens them. Personal standards on someone's machine apply only
where the repo says nothing.

## Hard rules

1. English everywhere in the repo. We talk in Spanish.
2. `main` is production. Never push to it: branch → PR → squash. Every change needs one
   approver's approval (`CONTRIBUTING.md`): merge only when that approver asks for the merge.
3. The repo is public and the data is not. Never commit, print or paste member data, exports or
   secrets. Tests use made-up names.
4. `npm run check && npm run build` pass before any PR, and `npm run test:server` when `server/`
   changed.
5. Migrations are never edited once applied, and run by hand before the code that needs them.
6. README and CHANGELOG are updated in the same PR as the change.
7. Authorship: the person making the change. No Claude attribution anywhere.

## Where things are

| What                          | Where                   |
| ----------------------------- | ----------------------- |
| Routes and layout             | `src/App.jsx`           |
| Pages and components          | `src/components/`       |
| Copied from the site          | `src/shared/`           |
| Data contract (forms and API) | `server/lib/schema.js`  |
| Endpoints, auth, SQL          | `server/lib/`           |
| Migrations                    | `server/db/migrations/` |
| The Vercel Function           | `api/router.js`         |
| Security, data and operations | `server/README.md`      |

## Commands

`npm run dev` · `npm run dev:api` · `npm run check` · `npm run build` · `npm run test:server` ·
`npm run db:up` · `npm run db:migrate`
