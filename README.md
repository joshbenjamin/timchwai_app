# TIMCHWAI App (frontend)

React (Create React App 5, MUI + Bootstrap) single-page app for TIMCHWAI, "This Is My Career History, Who Am I?". Shows a footballer's career and lets you guess who it is. The API lives in the `timchwai_backend` repo (see its README for the full architecture and server operations).

## How it's hosted

- Static build hosted on **Vercel** (`www.timchwai.co.za` and the apex resolve to Vercel; `@vercel/analytics` is installed). Deploys happen from the GitHub repo `joshbenjamin/timchwai_app`.
- The app calls the API at `https://api.timchwai.co.za`, which is a **DigitalOcean droplet** running nginx and the Node backend. The frontend does not run on the droplet.
- AdSense: `public/index.html` loads the AdSense script, and `ads.txt` is served from `public/ads.txt`.

## Local development

```bash
npm install
npm start      # http://localhost:3002 (PORT is set in package.json)
npm run build  # production build in ./build
npm test
```

## API URL

`src/axiosInstance.js` always uses `https://api.timchwai.co.za`; there is no environment override. The backend's CORS allowlist includes `http://localhost:3002`, so for a local backend, temporarily edit that file.

## Routes (`src/App.js`)

| Path | Screen | API calls |
|---|---|---|
| `/` | `RandomScreen` | `GET /random_player` |
| `/Euro2024` | `Euro2024Screen` | `GET /random_euros_2024` |
| `/filter` | `TIMCHWAIScreen` | leagues / teams endpoints |
| `/player/:playerId` | `PlayerScreen` | `GET /player?playerId=` |

`PlayerProvider` (wraps the app in `src/index.js`) loads `GET /players` once for the search bar.

## Troubleshooting

**Spinning football and console shows "blocked by CORS policy ... No 'Access-Control-Allow-Origin'" plus `502 (Bad Gateway)` from `api.timchwai.co.za`:** it is not a CORS bug. A 502 means nginx on the droplet is up but the Node API behind it is down or unreachable. nginx's error page carries no CORS header, so the browser reports it as CORS. Check `curl -i https://api.timchwai.co.za/`. If it returns 502, follow the 502 checklist in the backend README. A real CORS problem only exists if the API returns 200 without the header, which means the origin is missing from the allowlist in the backend's `app.js`.

## Known issues

- `bootstrap` is imported for global CSS only; no component uses its classes. Check the look before removing it (a redesign is planned).
