# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Publish photos to the gallery

Run these steps from the repository root. For first-time setup, install the
project dependencies with `npm install`, install ExifTool (`exiftool`), and set
`PHOTO_SOURCE_DIR` and the five required `R2_*` settings in `.env` using
[`.env.example`](.env.example) as a reference.

1. Export the new photos from darktable into a roll folder under
   `PHOTO_SOURCE_DIR`. Use the existing `YYYY-NNN - Camera, Film` naming pattern
   to provide camera and film values when the photo metadata has none. Keep
   `PHOTO_SOURCE_DIR` pointed at the full export library. Each sync rebuilds the
   gallery catalog from everything in that directory.
2. Mark any photos you want to keep private before syncing. See
   [Photo privacy](#photo-privacy) below.
3. Run `npm run sync:photos`. The script uploads missing image variants to
   Cloudflare R2 and regenerates `data/photos.json`. Review the catalog changes
   and, if you want a local preview, run `npm run dev` and open `/photography/`.
4. Commit the generated catalog and push it to `main`.

   ```sh
   git commit -m "Add new photos" -- data/photos.json
   git push origin main
   ```

5. After Cloudflare Pages deploys the commit, check `/photography/` on the live
   site. You can trigger a Pages rebuild from GitHub Actions with the
   **Daily Cloudflare Pages build** workflow.

### Photo privacy

Use the privacy helper to add or remove the exact `Private` value in a photo's
`Subject` metadata:

```sh
npm run photos:privacy -- private ~/Pictures/darktable_exported/2025-001
npm run photos:privacy -- public ~/Pictures/darktable_exported/2025-001/photo.jpg
npm run photos:privacy -- --dry-run private ~/Pictures/darktable_exported
```

The photo sync skips private files, omits them from `data/photos.json`, and
removes their previously generated R2 variants when the previous catalog can
identify them.

## Microblog

The microblog is fetched from the public posts of `@geext@social.geext.xyz`
during the Astro build. Configure a GoToSocial read-only token with
`read:accounts` and `read:statuses` scopes as `GOTOSOCIAL_ACCESS_TOKEN` in the
build environment. The token is never sent to the browser.
