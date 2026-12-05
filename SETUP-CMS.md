# Setting up Sanity (content editing) — developer guide

The site stays a static site. Content lives in Sanity; every build pulls the latest
**published** content, converts any newly uploaded images to AVIF/WebP, and writes
plain HTML to `out/`. Without Sanity configured, the site builds from its built-in content.

```
Reda edits in Sanity Studio ──Publish──▶ Sanity webhook ──▶ GitHub Actions
                                                              │ npm run build (sync-cms → next build)
                                                              ▼
                                                       FTP upload to Hostinger
```

## 1. Create the Sanity project (once)

1. Sign up at <https://www.sanity.io> (free plan) and create a project, e.g. “Reda Portfolio”, with a **public** dataset named `production`.
   Note the **Project ID** (Manage → your project → top of the page).
2. In `studio/`, create `.env` with:
   ```
   SANITY_STUDIO_PROJECT_ID=<your project id>
   SANITY_STUDIO_DATASET=production
   ```
3. In the website folder, create `.env.local` with:
   ```
   SANITY_PROJECT_ID=<your project id>
   SANITY_DATASET=production
   ```

## 2. Import the current content (once)

```
cd studio
npm install
npx sanity login
npm run migrate
```

This uploads the 45 images and creates the Home page, Site settings, 10 projects and 20 articles.
It only creates documents that don’t exist, so it is safe to re-run. (`npm run check-migration`
runs an offline test that the import and the website’s build agree, field for field.)

Check it locally: `npm run dev` in `studio/` opens the Studio at http://localhost:3333, and
`npm run dev` in the website folder now builds from Sanity (the terminal prints “fetching published content from Sanity”).

## 3. Put the Studio online and invite Reda

```
cd studio
npm run deploy
```
Choose a name, The Studio is at `https://reda-fatma-mobin.sanity.studio` (set in `studio/sanity.cli.ts`; `reda-portfolio` was taken).
Then sanity.io/manage → project → **Members** → Invite → her email, role **Editor**.

## 4. Automatic publishing

### On Hostinger (GitHub Actions + FTP)

GitHub repo → Settings → Secrets and variables → Actions:

| Kind | Name | Value |
|---|---|---|
| Variable | `SANITY_PROJECT_ID` | your project id |
| Variable | `SITE_URL` | `https://your-domain` (no trailing slash) |
| Variable | `FTP_SERVER_DIR` | `public_html/` (or the domain’s folder) |
| Variable | `FORM_ENDPOINT` | optional form service URL |
| Secret | `FTP_SERVER` | from Hostinger → Files → FTP Accounts |
| Secret | `FTP_USERNAME` | 〃 |
| Secret | `FTP_PASSWORD` | 〃 |

Every push to `main` now builds and uploads. To rebuild when Reda publishes:

1. GitHub → Settings → Developer settings → **Fine-grained token**, only this repository,
   permission **Contents: Read and write**. Copy the token.
2. sanity.io/manage → project → API → **Webhooks** → Create:
   - URL: `https://api.github.com/repos/Chaytanya-369/reda-fatima-mobin-portfolio/dispatches`
   - Dataset `production`, trigger on **Create, Update, Delete**
   - Filter: `_type in ["settings", "home", "project", "article"]`
   - Projection: `{"event_type": "sanity-publish"}`
   - HTTP method **POST**, header `Authorization: Bearer <token>` and `Accept: application/vnd.github+json`
   - Leave “Trigger on drafts” off.

A publish now shows up on the site in about 2–3 minutes (GitHub → Actions shows each run).

### While the site is still on Vercel

Vercel → project → Settings → Environment Variables: add `SANITY_PROJECT_ID` (and `SANITY_DATASET`).
Settings → Git → **Deploy Hooks** → create one for `main` and use that URL as the Sanity webhook
(POST, no headers or projection needed).

## Good to know

- Only **published** content is used; drafts in the Studio never reach the site.
- If Sanity can’t be reached during a build, the build **fails on purpose** — the live site
  stays as it was rather than reverting to the built-in content.
- Images that shipped with the site are reused as-is; new uploads are converted once and
  cached (`public/media/cms`, `.cms-cache`, both git-ignored).
- The built-in content in `src/content/*.ts` remains the fallback and the source for the import.
  After the switch, edit content in Sanity, not in these files.
- Section labels (e.g. “■ [ RECOGNITION ]”), the navigation and the layout itself stay in code.
