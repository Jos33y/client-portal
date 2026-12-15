# Internal setup guide

Studio only. Not for clients.

## Stack

- React 18 and Vite 6, plain CSS (no Tailwind, no CSS-in-JS)
- Served by nginx inside a Docker image
- Hosted on Coolify, on the clients domain

## Test on the laptop (Windows PowerShell)

Run everything from inside the `client-portal` folder.

### 1. Allow the setup script (once per machine)

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
Unblock-File .\setup-local.ps1
```

`Unblock-File` is needed because the script came from a downloaded zip, which Windows marks as untrusted.

### 2. Dev mode, with live reload

Needs Node 20 LTS.

```powershell
.\setup-local.ps1
```

Opens http://localhost:5173/sasa

### 3. Production build, exactly as Coolify runs it

Needs Docker Desktop running.

```powershell
.\setup-local.ps1 -Docker
```

Opens http://localhost:8080/sasa. Stop it with:

```powershell
docker rm -f client-portal
```

### Without changing the execution policy

```powershell
powershell -ExecutionPolicy Bypass -File .\setup-local.ps1
powershell -ExecutionPolicy Bypass -File .\setup-local.ps1 -Docker
```

### Manual commands (any OS)

```
npm ci
npm run dev        # http://localhost:5173/sasa
npm run build      # output in dist/
npm run preview    # serves dist/ on http://localhost:4173/sasa
```

## Deploy on Coolify

| Setting | Value |
|---|---|
| Source | Git repository, branch `main` |
| Build pack | Dockerfile (project root) |
| Ports exposes | `80` |
| Domain | clients domain, e.g. `https://portal.yourdomain.com` |
| Health check path | `/healthz` |

Client links are `https://<portal-domain>/<slug>`, e.g. `/sasa`.

### What the image does

1. Node 20 runs `npm ci` and `npm run build`.
2. nginx serves `dist/` using `nginx.conf`:
   - unknown paths fall back to `index.html`, so `/sasa` works on refresh
   - `/assets/` cached for a year (hashed file names)
   - `/clients/` cached for a day, so logo and file updates show quickly
   - `/healthz` returns `ok` for health checks
3. `nginx-headers.conf` adds `X-Robots-Tag: noindex`, `nosniff`, referrer policy and frame options to every response. It is included in each location block, because an `add_header` inside a location replaces the server-level ones.

`robots.txt` disallows all crawlers and `index.html` carries a `noindex` meta tag.

## Add a client

1. Copy `src/clients/sasa.js` to `src/clients/<slug>.js` and replace every value.
2. Put the client's files in `public/clients/<slug>/`:
   - `logos/` SVG and PNG logos
   - `social/` profile pictures, favicon
   - `fonts/` self-hosted `.woff2` files plus their licences
   - `downloads/` the full logo pack zip
3. Register it in `src/clients/index.js`.
4. Commit and push. Coolify redeploys.

Rule: nothing client-specific in components or CSS. If client two needs a code change rather than a new config file, the design is wrong.

## Update a client's progress

Edit `status` in the client's config file, then push:

- `stages[].status`: `done`, `current` or `upcoming`
- `note`: the one-line update at the top of the page
- `started`, `launch`: `YYYY-MM-DD`. "Day X of Y" is calculated from these.
- `website.previewUrl`: set when the site preview is ready
- `website.liveUrl`: set once the site is public; the Website section then says it is live and links to it
- `status.launched`: `YYYY-MM-DD`, set on launch day; the progress then shows "Launched" instead of the day count

## Studio settings

`src/portal.config.js` holds the studio name and link shown in every client footer.

## Project structure

```
src/
  clients/            one config per client, plus the registry (index.js)
  components/         Status, BrandKit, Mockups, Website
  portal.config.js    studio name and links
  styles.css          plain CSS, themed per client with CSS variables
public/
  clients/<slug>/     logos, social, fonts, downloads
  robots.txt
Dockerfile
nginx.conf
nginx-headers.conf
setup-local.ps1
docs/INTERNAL-SETUP.md
```

## Open items for SASA (tenant one)

- UK landline not confirmed (029 2002 5562 or 029 2294 7710), so it is left off the mockups
- Studio name in the footer set to "BA CourtHouse". Confirm before sending the link.
- Status dates: started 4 December 2026, launch target 18 December 2026, launched 15 December 2026 (bosasaglobal.com)
- Company name: SASA Property Group Ltd (from 8 December 2026). Company lockup redrawn 15 December 2026 as SASA over PROPERTY GROUP LTD
