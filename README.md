# aseemrb.me

Source for [aseemrb.me](https://aseemrb.me), the personal site of Aseem Baranwal: a short bio, publications, a CV, and a blog of math and machine learning posts.

Built with [Astro](https://astro.build), starting from the [AstroPaper](https://github.com/satnaing/astro-paper) theme. Math is rendered with KaTeX at build time, and search is a static [Pagefind](https://pagefind.app) index.

## Running locally

Requires Node 24 and pnpm.

```bash
pnpm install
pnpm dev        # dev server at http://localhost:4321
pnpm build      # type-check, build to dist/, and index it for search
pnpm preview    # serve the built site
```

`pnpm lint` and `pnpm format:check` run the same checks as CI.

## Where things live

| Content                                     | File                         |
| ------------------------------------------- | ---------------------------- |
| Blog posts (Markdown)                       | `src/data/blog/`             |
| Publications                                | `src/data/publications.json` |
| Coauthor homepages, keyed by surname        | `src/data/coauthors.json`    |
| News items on the home page                 | `src/news.ts`                |
| Social links on the home page               | `src/constants.ts`           |
| Site title, description, and other settings | `src/config.ts`              |
| Home page                                   | `src/pages/index.astro`      |
| CV page                                     | `src/pages/cv.astro`         |
| PDFs, posters, and other static files       | `public/assets/`             |

## Scripts

- `pnpm icons` regenerates the favicon and app icons from the portrait.
- `pnpm sync-flights` rebuilds the flight log data in `public/logbook/data/` from its KML tracks.

## Deployment

Every push to `master` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

## License

The theme code is MIT licensed. See [LICENSE](LICENSE).
