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


## Direct upload and remote smoke check

For a dedicated Cloudflare Pages demo using Direct Upload, download the
`leadboard-static-dist` ZIP from the successful CI run and upload it via the
dashboard. The archive contains index.html and assets/ at its root.
A Direct Upload project cannot later switch to Git integration; create a
separate Git-integrated project instead if automatic deployment is needed.

- Validated build: [CI run 50684326639](https://github.com/SintaraAMV/rango-b-deploy-demo/actions/runs/50684326639)
- Build commit: `c922f4ac3a36d7b2d8a9547eb7ab589b1480dda8`
- Build ZIP SHA-256: `f4d89865a0b977d2a1a07b737f770332b29a1681a3f2e21011251ad7a1922383`

After deployment, run the dependency-free HTTP smoke check:

```sh
node scripts/check-static.mjs https://YOUR-DEMO.pages.dev/
```

Use a trailing slash for a deployment in a subdirectory. The check verifies
HTTP 200, HTML and asset MIME types, and embedded synthetic data. It does not
replace interactive browser tests. The CI artifact passed this check when
served locally under /preview/ on 2026-12-20. No external provider has yet
been verified.

Vercel Hobby is restricted to personal or non-commercial use. Confirm the
appropriate plan and authorization before publishing a business portfolio.
Do not purchase hosting solely to complete this demonstration without approval.

Provider documentation:
- https://developers.cloudflare.com/pages/get-started/direct-upload/
- https://vercel.com/legal/terms
