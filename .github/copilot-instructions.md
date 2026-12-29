# Copilot instructions

How to contribute is in [CONTRIBUTING.md](../CONTRIBUTING.md). The rules that come up on every
change:

- `npm run check && npm run build` must pass, and `npm run test:server` when `server/` changed.
- Add a line to `CHANGELOG.md` under `[Unreleased]`, and update the README that describes what
  you changed.
- Never put real member data in the repo: it is public.
- Never push to `main`. Branch and open a pull request, then stop. An approver (see
  `CONTRIBUTING.md`) approves and merges it.
