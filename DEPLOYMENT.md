# MED PI HTTPS Hosting

Prepared by GARA

MED PI is a static site. It can be hosted on any HTTPS static host because it only needs these files:

- `index.html`
- `styles.css`
- `app.js`
- `manifest.webmanifest`
- `service-worker.js`
- `logo.svg`
- `icon.svg`
- `.nojekyll`
- `netlify.toml` if using Netlify

## Fastest Option: Netlify Drop

1. Sign in to Netlify.
2. Open `https://app.netlify.com/drop`.
3. Drag the whole `Drugs` folder into the drop area.
4. Netlify will publish the site at an HTTPS `netlify.app` URL.
5. Open that URL in Chrome on the Redmi Pad Pro.
6. Choose Add to Home screen or Install app.

Netlify's current docs say drag-and-drop deploys can publish a static project folder directly and produce a live URL.

## GitHub Pages Option

1. Create a GitHub repository, for example `med-pi`.
2. Upload all files from this folder to the repository root.
3. In the repository, open Settings > Pages.
4. Set Source to Deploy from a branch.
5. Select the main branch and root folder.
6. Wait for GitHub Pages to publish.
7. Open the HTTPS URL in Chrome on the Redmi Pad Pro.
8. Choose Add to Home screen or Install app.

GitHub's current docs say GitHub Pages publishes static files from a repository and may take up to 10 minutes after changes.

## Important Privacy Note

If you publish to GitHub Pages or a public Netlify site, anyone with the URL may be able to access the app. Do not add private patient data or confidential pharmacy documents to this folder before publishing.
