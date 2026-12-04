# Client portal

One React app serving a private status and delivery page for each client.
Each client lives at its own path: `https://<portal-domain>/<client-slug>` (SASA: `/sasa`).
The root path shows a neutral "use the link we sent you" page, so clients never see each other.

## Test on your laptop (Windows)

Needs Node 20 LTS. From the project folder in PowerShell:

```
.\setup-local.ps1
```

Installs packages, starts the dev server and opens http://localhost:5173/sasa (live reload as you edit).

To test the exact production build that Coolify will run (needs Docker Desktop):

```
.\setup-local.ps1 -Docker
```

Builds the image and opens http://localhost:8080/sasa. Stop it with `docker rm -f client-portal`.

If PowerShell blocks the script: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, once.

## Deploy on Coolify (Dockerfile)

1. New resource, from your Git repository, branch `main`.
2. Build pack: **Dockerfile** (it is in the project root).
3. Ports exposes: `80`.
4. Domain: your clients domain, e.g. `https://portal.yourdomain.com`.
5. Health check path: `/healthz` (optional, the image has its own check too).
6. Deploy. Client links are `https://portal.yourdomain.com/<slug>`, e.g. `/sasa`.

What the image does: Node 20 builds the app, then nginx serves `dist`.
`nginx.conf` sends every unknown path to `index.html` (so `/sasa` works on refresh),
caches hashed assets for a year and client files for a day, and adds
`X-Robots-Tag: noindex` to every response. `robots.txt` blocks crawlers too.

## Add a client

1. Copy `src/clients/sasa.js` to `src/clients/<slug>.js` and change every value.
2. Put the client's files in `public/clients/<slug>/` (logos, social, fonts, downloads).
3. Register it in `src/clients/index.js`.

Nothing client-specific goes in components or CSS. Colours and fonts are set from the config.

## Update a client's progress

Edit `status` in the client's config:

- `stages[].status`: `done`, `current` or `upcoming`
- `note`: the one-line update shown at the top
- `started` and `launch`: dates (YYYY-MM-DD). "Day X of Y" is worked out from these.
- `website.previewUrl`: set it when the site preview is ready.

Then redeploy.

## Structure

```
src/
  clients/          one config file per client, plus the registry
  components/       Status, BrandKit, Mockups, Website
  portal.config.js  studio name and links (shared by every client)
  styles.css        plain CSS, themed with CSS variables
public/clients/<slug>/
  logos/  social/  fonts/  downloads/
```
