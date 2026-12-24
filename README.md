# MOONSHINE site (branch moonshine-site)

This branch holds only the MOONSHINE web app that runs at https://moonshine-app.pages.dev.

- `site/` is exactly what goes live: index.html, privacy.html, icons, manifest, offline helper and `ref/`.
- Any change to `site/` on this branch is put live on the Cloudflare Pages project `moonshine-app` by `.github/workflows/deploy-moonshine.yml`.
- The voice recordings and the street map stay on `main`, served by GitHub Pages. This branch doesn't change them.
