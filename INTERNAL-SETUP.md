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

Opens http://localhost:5173/sasa. For another client, add `-Client ojophilip`.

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
   - `client.json` never cached without checking, so progress updates show at once
   - `/healthz` returns `ok` for health checks
3. `nginx-headers.conf` adds `X-Robots-Tag: noindex`, `nosniff`, referrer policy and frame options to every response. It is included in each location block, because an `add_header` inside a location replaces the server-level ones.

`robots.txt` disallows all crawlers and `index.html` carries a `noindex` meta tag.

## Add a client

Everything about a client lives in one folder, `public/clients/<slug>/`. No shared code is edited, and no other client is touched.

1. Create the folder:

   ```powershell
   npm run new-client -- adeshops "Ade Shops"
   ```

   The first word is the slug and becomes the link: `/adeshops`.
2. Put the files in the folders it makes:
   - `logos/` SVG and PNG logos
   - `social/` profile pictures, favicon
   - `fonts/` self-hosted `.woff2` files plus their licences
   - `mockups/` ready-made pictures of cards, letterheads and so on
   - `downloads/` the full logo pack zip (optional: leave `brand.pack` out of `client.json` and the button does not show)
3. Fill in every `TODO` in that folder's `client.json`. A value that starts with `./` is a file in the same folder.
4. Run `npm run check`. It names anything missing: a field, a file, a wrong date, a TODO left behind.
5. Commit and push. Coolify redeploys. The same check runs in every build, so a half-finished client cannot go live. The build stops and the version already online stays up.

Rule: nothing client-specific in components or CSS. If a client needs a code change rather than a new folder, the design is wrong.

### Mockups

`mockups.items` in `client.json` lists what to show, in order. `type` is one of:

| Type | What it shows |
|---|---|
| `pictures` | Your own pictures, each with a download button. Use this for anything not below |
| `business-cards` | Card drawn from `contact` and `brand.marks` |
| `board` | To Let style board. Needs `label` |
| `post` | Square social post. Needs `post` |
| `letterhead` | Letterhead drawn from `contact` |
| `signature` | Email signature with a copy button. Needs an email address |

### Flyers

Optional. Add `flyers` to `client.json` and a Flyers section and menu link appear. Leave it out and nothing shows.

- `eyebrow`, `heading`, `intro`
- `items[]`: `title`, `alt`, `note` (optional), `width`, `height` and `versions[]`. Each version has `label` (the button), `file` (full-size picture to save) and `preview` (light copy shown on the page). Set `waiting: true` to mark one that needs an answer before it is posted
- `questions` (optional): `heading`, `intro` and `items[]` with `ask` and `about`

### Keep it simple for the client

Show only what the client will use. These are all optional, so leave them out and they do not show:

- `brand.colours`, `brand.fonts`, `brand.profile`, `brand.pack`, `website`, `flyers`
- `status.hideDates: true` hides the start date and the small "Progress" label. `eyebrow` can be left out of any section. `stages[].detail` can be left out
- `brand.logos[].save`: `{ "label": "Save logo", "file": "./logos/..." }` shows one button in place of PNG and SVG
- `nav` inside `brand`, `mockups` or `flyers`: your own word in the menu

Everything the client does not need goes in `studio/<slug>/`. It stays in the repo and never goes online.

### Optional settings

- `contactPerson`: a name for the greeting. Leave it out and the page just says Welcome.
- `studio`: `{ "name": "...", "url": "..." }`. The studio name in this client's footer. Leave it out to use `src/portal.config.js`.
- `theme.topbarLogoHeight`: for example `"46px"`, when a wide logo needs more height.
- `lead`: your own line under Welcome
- `status.heading`: your own heading for the progress section, for example `Part 1 is complete`
- `stages[].label`: your own word in place of Ready, In progress or Coming up
- `status.launch`: leave as `null` until there is a date. The page then shows the start date and no day count.

### Remove a client

Delete their folder and push.

## Update a client's progress

Edit `status` in `public/clients/<slug>/client.json`, then push. The page always checks for a new version of this file, so the update shows at once:

- `stages[].status`: `done`, `current` or `upcoming`
- `note`: the one-line update at the top of the page
- `started`, `launch`: `YYYY-MM-DD`. "Day X of Y" is calculated from these.
- `website.previewUrl`: set when the site preview is ready
- `website.picture` (`phone`, `computer`, `alt`): shows a picture of the preview above the button. `website.first: true` puts the section right after Progress
- `website.liveUrl`: set once the site is public; the Website section then says it is live and links to it
- `status.launched`: `YYYY-MM-DD`, set on launch day; the progress then shows "Launched" instead of the day count

## Studio settings

`src/portal.config.js` holds the default studio name and link. A client can override it with `studio` in its `client.json`.

## Project structure

```
public/
  clients/<slug>/     everything about one client
    client.json       all text, colours, links and progress
    logos/ social/ fonts/ mockups/ downloads/
  robots.txt
src/                  shared code, names no client
  loadClient.js       opens the one client in the link
  App.jsx
  components/         Status, Flyers, BrandKit, Mockups, Website, Download
  portal.config.js    default studio name and links
  styles.css          plain CSS, themed per client with CSS variables
scripts/
  new-client.mjs      npm run new-client
  check-clients.mjs   npm run check, also runs in every build
templates/client/     the blank client.json
Dockerfile
nginx.conf
nginx-headers.conf
setup-local.ps1
```

## Privacy

- Each page loads only its own `client.json`. The shared code holds no client names or details.
- Links are not password protected. Anyone who has or guesses `/<slug>` can open that page. Never put prices, private notes or anything confidential in `client.json`.

## Open items for SASA (tenant one)

- UK landline not confirmed (029 2002 5562 or 029 2294 7710), so it is left off the mockups
- Done on behalf of BA CourtHouse. The footer says The Brick Dev Studios, as on every page (Joseey, 22 December 2026)
- Status dates: started 4 December 2026, launch target 18 December 2026, launched 15 December 2026 (bosasaglobal.com)
- Company name: SASA Property Group Ltd (from 8 December 2026). Company lockup redrawn 15 December 2026 as SASA over PROPERTY GROUP LTD

## Open items for Ojo Philip (`/ojophilip`)

- Name and role on the card and letterhead: Ojo Philip, Director (Joseey, 22 December 2026)
- Registered name is exactly OJO - PHILIP GLOBAL RESOURCES. Used on the letterhead footer. The logo and everything else say Ojo Philip Global Resources
- BN 2484317 is his business name number, not an accreditation number. The accreditation belongs to his lawyer, so never write "Accredited Agent" about him. Use "CAC filings handled by an accredited agent"
- No questions on his page. If anything on a flyer is wrong, he will say so
- The Due dates flyer is only useful until 31 December 2026
- No launch date set yet
- Email signature left off until there is an official email address
