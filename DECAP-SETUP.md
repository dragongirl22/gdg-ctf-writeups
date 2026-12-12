# Decap CMS setup (CTF write-ups)

Editors go to `https://<ctf-site>/admin/`, log in with GitHub, and write in a form. Saving makes a PR; "Ready" merges it and Render redeploys.

## 1. Fill in two files
`public/admin/config.yml`: set `repo` (owner/repo of THIS project), `branch`, `site_url`/`display_url`.
`src/config/site.ts`: set `siteUrl` to the CTF site's real URL.

## 2. Deploy on Render (Static Site)
Build command: `npm install && npm run build` | Publish directory: `dist` | Node 22.23.4+ (set `NODE_VERSION`).

## 3. GitHub login (OAuth proxy)
Render static sites cannot do the OAuth handshake, so deploy a tiny proxy once:
1. GitHub > Settings > Developer settings > OAuth Apps > New. Callback URL = `<proxy-url>/callback`.
2. Deploy an OAuth proxy, e.g. a Cloudflare Worker from `sveltia/sveltia-cms-auth` (works with Decap), with the app's client ID/secret.
3. Uncomment `base_url` / `auth_endpoint` in `config.yml`.
Every editor needs write access to the repo.

## 4. Local test (no GitHub)
Terminal 1: `npx decap-server`  |  Terminal 2: `npm run dev`  |  open `http://localhost:4321/admin/`

## Limits
- New authors, categories and tags must be added in `src/config/authors.ts` / `taxonomy.ts` (and the dropdowns in `config.yml`), because the site validates them.
- Posts default to **Draft**. Untick Draft only after the CTF ends, since the flag and solution are public once live.
