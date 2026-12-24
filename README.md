# ENT portal

The member portal of **Epsilon Nu Tau, Tau Chapter at Cornell University**, at
[portal.entcornell.com](https://portal.entcornell.com): the directory of brothers and alumni,
their ventures, the professional network, resources, the lineage map and matchmaking.

> [!IMPORTANT]
> **This repo is public and the data is not.** Records live only in the database and reach a
> browser after the server checks who is asking.

**What it is not:** the public website, [ent-website](https://github.com/ent-cornell/ent-website).

## How it works

```mermaid
flowchart LR
    member(["Member's browser"]) --> portal["portal.entcornell.com<br/>pages + /api/portal (Vercel)"]
    visitor(["Visitor on www.entcornell.com"]) --> site["ent-website (Vercel)"]
    site -->|"/api/portal/public/*"| portal
    portal --> db[("Postgres (Neon)")]
    portal -->|"photos in /images, /headshots-*…"| site
```

The site shows the brothers and ventures whose members chose to show them, from two public feeds.
The portal shows the headshots and logos the site hosts, through the rewrites in `vercel.json`.

## Run it locally

You need Node 24 and Docker.

```sh
npm ci
npm run hooks:install
npm run db:up
npm run db:migrate
cp server/.env.example server/.env.local   # then fill in what you need
npm run dev:api                            # http://localhost:3001/api/portal
npm run dev                                # in another terminal: http://localhost:3000
```

| Command               | What it does                                                 |
| --------------------- | ------------------------------------------------------------ |
| `npm run check`       | Lint, format, page tests and dead code                       |
| `npm run test:server` | The server's tests; needs `npm run db:up`                    |
| `npm run build`       | The production build                                         |
| `npm run db:*`        | Migrate, seed, export and reset ([server](server/README.md)) |

## Structure

```
ent-portal/
├── api/router.js     The Vercel Function; everything it runs is in server/lib
├── server/           API, database, scripts and their tests (its own README)
├── src/
│   ├── App.jsx       Routes and layout
│   ├── components/   One .jsx per page or component, with its .css and tests
│   └── shared/       Cards and filters that ent-website has too: change both
├── docs/decisions/   Why it is built the way it is
└── vercel.json       Hosting: rewrites, headers and the daily backup
```

## More

- [server/README.md](server/README.md): security, roles, API, data and operations.
- [docs/pages.md](docs/pages.md): how each page behaves.
- [CONTRIBUTING.md](CONTRIBUTING.md): roles, approvals and how a change ships.
- [SECURITY.md](SECURITY.md): how to report a vulnerability.
