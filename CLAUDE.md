# frankoa.li

Franko Ali's personal website. Astro, static, hosted on GitHub Pages.
Every push to `main` deploys.

## Not launched yet
frankoa.li shows a blank page until Franko says to launch. Never launch without his say-so.
- Preview: `npm install`, then `npm run dev`.
- Launch: set `LAUNCHED` to `"true"` in `.github/workflows/deploy.yml` and push.
- The repo is public, so its contents can be read even before launch.

## Structure
- `src/pages/index.astro`: home
- `src/pages/about.md`, `src/pages/now.md`: plain Markdown pages
- `src/content/writing/`: posts. Either `my-post.md`, or `my-post/index.md` with images beside it
- `src/site.ts`: navigation and social links
- `src/layouts/Base.astro`: shared layout and the only CSS
- `astro.config.mjs`: `CUSTOM_DOMAIN` switches between github.io and frankoa.li

## Publishing a post
1. Add a Markdown file to `src/content/writing/`. The file name becomes the URL.
2. Start it with:
   ```
   ---
   title: Post title
   date: 2026-12-28
   description: Optional
   substackUrl: Optional link to the Substack copy
   ---
   ```
3. Commit to `main`.

Posts live in full here and on Substack. `npm run import:substack` copies over anything missing, word for word, with images.
Run it on Franko's own computer. Substack returns 403 to GitHub's servers.

## Rules
- Franko writes all copy. Never write or edit it for him. Use `[PLACEHOLDER]`.
- Australian spelling. No em dashes or horizontal rules in anything you write.
- The repo is public. Never commit email addresses, keys or drafts.
- Use `link()` from `src/site.ts` for internal links.
- frankoa.li and frankoali.com have live mail records. Never change MX or mail TXT records.
- Planned: anonymous feedback pop-up on every page, sent to a small Worker. The inbox address is a secret on the Worker.
