# Yahya Berbeche — Pixel Portfolio

Angular 20 portfolio with a pixel-art developer workspace and interactive project case studies.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:4200.

## Build

```bash
npm run build
```

## Pages & search

The site uses the Angular router, so each section is its own page: `/work`, `/work/:id` (one page per case study), `/experience`, `/about`, `/skills`, `/education`, `/contact`.

Press `/` or `Ctrl+K` (or click **Search** in the header) to open the search popup. Results are built from the content in `src/app/data/portfolio.data.ts` (English) and `portfolio.data.fr.ts` (French), in the current language, and open the matching page. Results for a specific item (a job, a degree, a skill group) scroll to it and highlight it briefly.

## Languages (EN / FR)

The **EN | FR** switch in the header changes the whole site instantly. First visits follow the browser language; a choice is remembered per browser.

- Interface text: `src/app/i18n/ui.ts` (the French object must have the same keys as the English one, TypeScript checks it).
- Content (case studies, experience, skills, education): `src/app/data/portfolio.data.ts` and `src/app/data/portfolio.data.fr.ts`. Keep ids, numbers and URLs identical in both.

When deploying to a static host, configure it to serve `index.html` for unknown paths so deep links like `/education` still work on refresh.

## Live data

Settings live in `src/app/config.ts`. Everything except music is fetched straight from the visitor's browser, with no secrets.

- **Shipping** (`/shipping`, the corkboard and the monitor in the dev room): a contribution heatmap from github-contributions-api.jogruber.de, plus a feed of public pushes, merged PRs, releases and recent commits from the GitHub REST API. Responses are cached in sessionStorage for 10 minutes, which keeps each visitor well under GitHub's 60 anonymous requests per hour. Tip: in GitHub profile settings, turn on "Include private contributions on my profile" so the heatmap counts your private work (as counts only, no details).
- **Music** (`/music`, the record player): the track playing now, the last 5 plays and top artists from Spotify, refreshed every 30 seconds. See [Music setup](#music-setup-spotify).
- **Live dev room**: the window shows real Montréal weather from Open-Meteo (no key), and day or night follows Montréal time.
- **Theme**: Day / Night / Auto (Auto follows the OS setting), remembered per browser. Press `t` to cycle.

## Music setup (Spotify)

The site is hosted on Cloudflare Pages (https://yberbeche.pages.dev). A Pages Function (`functions/api/music.js`) serves `/api/music`: it talks to Spotify with three secrets stored on Cloudflare, so they never reach the browser or this repo. Spotify's API and Pages Functions on Cloudflare's free plan are both free. Until the secrets are set, the music widgets say Spotify isn't connected yet.

1. Go to https://developer.spotify.com/dashboard, create an app (any name, Web API), and add the Redirect URI `http://127.0.0.1:8888/callback`. Copy its **Client ID** and **Client secret**.
2. Get a refresh token (opens a Spotify login once):
   ```powershell
   $env:SPOTIFY_CLIENT_ID = '<client id>'; $env:SPOTIFY_CLIENT_SECRET = '<client secret>'; node scripts/spotify-auth.mjs
   ```
3. Store the three values as secrets of the Pages project: in the Cloudflare dashboard, **Workers & Pages → yberbeche → Settings → Variables and Secrets → Add** (type *Secret*, for Production), named `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` and `SPOTIFY_REFRESH_TOKEN`. Or from a terminal (each command asks for the value):
   ```powershell
   npx wrangler pages secret put SPOTIFY_CLIENT_ID --project-name yberbeche
   npx wrangler pages secret put SPOTIFY_CLIENT_SECRET --project-name yberbeche
   npx wrangler pages secret put SPOTIFY_REFRESH_TOKEN --project-name yberbeche
   ```
4. Redeploy (push to GitHub, or **Retry deployment** in the dashboard) so the function picks up the secrets. Responses are cached at the edge for 30 seconds, so Spotify sees at most one request per 30 seconds however many people visit.

Locally, `npm start` forwards `/api` to the live site (`proxy.conf.json`), so music shows real data once the live site has its secrets.

## Project case studies

The Work section includes interactive deep dives for:

- Nespresso Fresh-data integration APIs
- Nespresso Pickup points microservice
- Nespresso Ratings & Reviews migration
- Metro Foundation shared architecture
- Nespresso code quality and production reliability work

Each case study includes project context, documented contributions, a high-level flow, technologies and outcomes. The content is based on the supplied CV; unspecified implementation details and metrics are not claimed.

## Contact details

- Email: via the contact form on the site
- LinkedIn: https://www.linkedin.com/in/yahya-berbeche
- GitHub: https://github.com/yberbec

## Notes

- No CV download is included.
- Contact buttons use the email and profile URLs above.
- The email-copy action uses the Clipboard API, supported in secure contexts such as localhost and HTTPS.
- Run `npm install` after extracting the ZIP. `node_modules` is intentionally excluded so npm installs the correct platform-specific dependencies on your machine.
