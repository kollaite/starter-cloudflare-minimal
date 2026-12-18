# CLAUDE.md

Plain HTML, CSS and JavaScript on Cloudflare Workers, with a small API. No framework.

## Commands

- `npm run dev`: starts the dev server on `PORT` (default 5173). No Cloudflare account needed.
- `npm run typecheck`: generates binding types, then checks TypeScript. Run it before committing.
- `npm run build`: the production build, in `.cloudflare/output/`.
- `npm run deploy`: deploys. GitHub Actions does this on every push to the default branch; don't run it unless asked.

## Layout

- `index.html`, `src/`: the page, its style and its script (plain browser JavaScript, bundled by Vite).
- `public/`: files served as they are.
- `worker/index.ts`: handles every request that doesn't match a file. API routes are matched by path here.
- `vite.config.ts`: the dev server and build.
- `cloudflare.config.ts`: the Worker's settings and bindings. This project uses the `cf` CLI, not `wrangler`; there is no `wrangler.toml`.
- `.cloudflare/`: generated. Never edit or commit it.

## Add a variable

1. In `cloudflare.config.ts`, under `env`: `MY_VAR: bindings.text(process.env.MY_VAR || "a default")`.
2. Add `MY_VAR=` to `.env.example` with a comment. `cloudflare.config.ts` loads `.env` locally.
3. In `.github/workflows/deploy.yml`, pass it to the Deploy step: `MY_VAR: ${{ vars.MY_VAR }}`.
4. Read it with `import { env } from "cloudflare:workers"`, then `env.MY_VAR`.

`bindings.text()` values are visible in Cloudflare and in the build. Don't use it for passwords or keys: declare those with `bindings.secret()` and set their values in Cloudflare.

## Rules

- Keep `npm run dev` working without a Cloudflare account, and respecting `PORT`.
- Never commit `.env` or secrets.
- Code runs on Workers, not Node.js: use web APIs (`fetch`, `Request`, `crypto`).
