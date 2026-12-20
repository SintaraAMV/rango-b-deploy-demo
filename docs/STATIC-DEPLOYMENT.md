# Static deployment — LeadBoard

This is a synthetic-data portfolio demo, not a paid client project.
The existing Express runtime remains available with `npm start`.
The Vite variant embeds the same synthetic dataset at build time, has no server-side
API, and does not require a database or private credentials.

## Build and validate

Node.js 22.12+ (use the latest supported Node 22 patch for deployment).

```sh
npm install
npm run dev
npm run build
npm run preview
npx playwright install chromium
npm run test:deploy
```

Run the build before the browser tests. The tests launch both the static preview
and Express. The build output is `dist/`. `npm run preview` is for local testing,
not a production server. Optionally set the public build-time variable
`VITE_APP_NAME` (never put secrets in VITE_ variables).

## Provider configuration

| Provider | Build | Publish directory | Runtime |
| --- | --- | --- | --- |
| Cloudflare Pages | npm run build | dist | Static |
| Vercel | npm run build | dist | Static (Vite preset) |
| Hostinger | Build locally or download CI artifact | Contents of dist/ into public_html | Static |

For Cloudflare Pages use Workers & Pages > Pages > Import an existing Git repository,
root directory repository root, Node 22 (NODE_VERSION if required), and select
the intended branch. For Vercel import the repository with the Vite preset and
Node 22. Set the branch intentionally before creating any deployment.
For Hostinger, back up the destination and use a dedicated empty test site or
subdirectory; do not overwrite a live website. Upload the contents of dist, not
the folder itself. Existing hosting access is required.

## Acceptance checks for each actual deployment

- Record provider, URL, branch, commit SHA, build log and UTC date.
- Open the URL in a browser; confirm HTTP 200 and assets load.
- Confirm 18 leads, 5 counters, 4 qualified leads after selecting the filter.
- Confirm no API requests are needed for the static demo and no browser errors.
- Confirm mobile layout at 390px; this is browser viewport simulation, not a real iPhone test.
- For DNS/custom domains, verify only with authorized access.

## Current evidence status

Provider settings are prepared, not proof of remote deployments. Cloudflare,
Vercel and Hostinger remain unverified until a real deployment and checks are
recorded. No credentials or paid services are needed for the build itself.
