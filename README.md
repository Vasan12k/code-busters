# FORGE 3 — portfolio (4 standalone static sites)

Plain HTML, CSS and JavaScript. No build step, no dependencies, no backend, no keys. Designed in the **Bold Brand Agency** language: alternating white/black full-bleed bands, giant uppercase display type, neon marker highlights, marquees and sticky-stacked colour cards.

**FORGE 3** is the team's studio name — *"We build your website or SaaS, power it with AI, and secure its payments."* The header of every page carries only the FORGE 3 logo mark; the name lives in the giant hub footer wordmark, the brand plate, the hero eyebrows, page titles and footer meta.

| Folder | What it is | Accent |
|---|---|---|
| `hub/` | Team site: hero, showcase (tiles, statement, stats, stack marquee), work, services + payments, products, team, principles, contact footer | `#FF2BD6` neon magenta |
| `abishake/` | Abishake's personal portfolio (Full-Stack · AI & Web3) | `#5B9DFF` blue |
| `prabhagaran/` | Prabhagaran's personal portfolio (Full-Stack · MERN & Web3) | `#9B6BFF` violet |
| `srinivasan/` | Srinivasan's personal portfolio (Cybersecurity & Secure Engineering) | `#2FD9A6` teal |
| `_design/` | Masters: `tokens.css`, `styles.css`, `app.js`, `sync-tokens.ps1` | — |
| `_design/brand/` | FORGE 3 logo masters (from the tall shield/keyhole/circuit logo): `forge3-mark.png` (header), `forge3-logo.png` (full lockup), `forge3-wordmark.png`, `favicon.png`, `apple-touch-icon.png`, `forge3-poster.jpg` | logo navy `#0B1F3A` · green `#06DE34` |
| `_design/avatars/` | The founders' GitHub portraits, baked locally: `avatar-abishake.jpg`, `avatar-prabhagaran.jpg`, `avatar-srinivasan.jpg` (320×320) | — |

Each of the four project folders is self-contained and can be uploaded to any static host on its own (the brand PNGs and avatars are copied into each folder). Neon markers (magenta `#FF2BD6`, orange `#FF5A1F`, yellow `#F2E33D`, lime `#B7FF3C`) are shared across all four sites; the accent above tints each site's highlights, focus rings and person accents.

## Preview locally

From the `portfolio/` folder (so the relative links between hub and sub-sites work):

```powershell
cd portfolio
python -m http.server 8080
```

- Hub: <http://localhost:8080/hub/>
- Abishake: <http://localhost:8080/abishake/>
- Prabhagaran: <http://localhost:8080/prabhagaran/>
- Srinivasan: <http://localhost:8080/srinivasan/>

Or use `npx serve portfolio` if Python is not available. Opening `index.html` directly also works, but a local server is needed for the GitHub fetches in some browsers.

## Editing content

Everything editable lives in one file per project: `data.js`.

- **Products** (`products`): which repos appear, their display name, category (`web` / `ai` / `web3` / `security`), a one-line blurb and stack tags. Products are fetched live from the public GitHub API in the visitor's browser; `snapshot` is the offline fallback captured from the API. Live data wins when reachable.
- **README screenshots**: the product carousel automatically pulls the first raster images from each repo's `README.md` (badges are filtered out). To force specific images, add `media: [{ "url": "https://...", "alt": "..." }]` to a product entry.
- **Case studies** (`hub/data.js` → `cases`): IQ3 and PW. Fill `challenge`, `built`, `result`, `stack`, `link` and `images: [{ "url": "https://…", "alt": "…" }]`. Empty rows show "Details coming soon." and the screenshot strip shows a "[ Screenshots coming soon ]" placeholder until images are added.
- **Approach / Highlights** (sub-sites): 3 cards each in `data.js`. Approach cards render as sticky-stacked colour cards; highlight cards render in a marquee (which becomes a static stack on small screens and with reduced motion).
- **Links**: change `hubUrl` / `personUrls` to override the default relative links (`../hub/`, `../abishake/`, …) once a project is hosted on a different domain.

### Content still to supply (marked `TODO(content)` in the HTML / `data.js`)

1. **IQ3 and PW details** — brief, what you built, result, stack, live link (`hub/data.js` → `cases`).
2. **Srinivasan's bio, role line and location** — currently drafted from his public repos (his GitHub bio is still the default template); send the real lines.
3. **Emails / preferred contact** for Abishake and Srinivasan — buttons currently point to LinkedIn.
4. **Confirm the featured repo picks** in each `data.js`.

## Design system & brand assets

`DESIGN.md` in the workspace root is the source of truth. Edit tokens in `portfolio/_design/tokens.css` (and the matching section of `DESIGN.md`), then run:

```powershell
pwsh portfolio/_design/sync-tokens.ps1
```

That copies `tokens.css`, `styles.css` and `app.js` plus the brand assets (`forge3-mark.png`, `forge3-logo.png`, `favicon.png`, `apple-touch-icon.png`) from `_design/` and `_design/brand/` and the portraits (`avatar-abishake.jpg`, `avatar-prabhagaran.jpg`, `avatar-srinivasan.jpg`) from `_design/avatars/` into all four project folders. Never edit the copies directly.

To swap the logo later, replace the PNGs in `_design/brand/` (keep the same file names) and re-run the sync script. Brand colours sampled from the logo are `--color-forge-navy: #0B1F3A` and `--color-forge-green: #06DE34`; the green is used only on ink/graphics (the `3` in the footer wordmark, pillar dots) — never as text on white.

## Deploying each project

Any static host works; no configuration or build command is needed.

- **Netlify / Cloudflare Pages / Vercel**: drag-and-drop the project folder (e.g. `portfolio/hub`) as a static site.
- **GitHub Pages**: push the contents of a project folder to a repository and enable Pages on the main branch.

Once hosted, put each URL into `personUrls` in `hub/data.js`:

```js
personUrls: {
  abishake: "https://…",
  prabhagaran: "https://…",
  srinivasan: "https://…"
}
```

and put the hub URL into `hubUrl` in each sub-site's `data.js`. Relative links keep working when the folders are hosted side by side.

## How the GitHub integration works

- Profile data (repository count, followers): `api.github.com/users/{login}` — cached in `sessionStorage` for 30 minutes. Portraits are **not** fetched from the API: the founders' photos are baked into the HTML (`avatar-*.jpg` beside each page) so the team cards, contact cards and profile cards always show the real photo, even when the GitHub API is rate-limited or offline.
- Repo data (description, language, stars, topics, homepage, updated date): `api.github.com/repos/{owner}/{repo}` — cached 30 minutes. Unauthenticated GitHub allows 60 requests/hour per IP, so the page shows the baked snapshot instantly and upgrades to live data when the API answers. Before spending any calls it checks the free `api.github.com/rate_limit` endpoint; if the shared IP has no quota left it makes no API requests at all, nothing breaks, and the status pill reads "Showing saved snapshot — GitHub is busy right now".
- README images: `raw.githubusercontent.com/{owner}/{repo}/HEAD/README.md` — no API rate limit. Badge/logo URLs are filtered out; only the first four raster images are used.
- Live-site preview: WordPress mShots (`s.wordpress.com/mshots/v1/...`) for repos with a homepage, then the GitHub Open Graph card as the always-available slide, then a monogram tile if every image fails. Projects without a README set `skipReadme: true` in `data.js` so no request is made.
- All fetched text is inserted as plain text (never HTML), and image/demo links are restricted to `https` (demo links may be `http`). No personal access token, no secrets, no LLM.
