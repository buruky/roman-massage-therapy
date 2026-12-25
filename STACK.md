# Stack: roman-massage-therapy

**Uses the BK Web Studios default stack** (see `~/BKWebStudios/STACK.md`).

## Changes from default
- **Static export** (`output: "export"` in `next.config.ts`). `npm run build` writes plain files to `out/`.
  No `@opennextjs/cloudflare`: booking and payment happen in Jane and there is no contact form, so there is
  no server code. `wrangler.jsonc` tells `npx wrangler deploy` to upload `out/` to Cloudflare as static assets. Adding a form that sends email means going back
  to the default hosting setup, or using a form service.
- **Demo**: every push to `main` puts the site on GitHub Pages through `.github/workflows/deploy.yml`, hidden
  from search engines. Remove that file when the real site is live.
- Images are not resized at build time. Save them as WebP in `public/images/`, about 1500px wide.
- Fonts: Libre Caslon Condensed (headings) and Hanken Grotesk (text).

## Where things live
- `src/lib/site.ts`: phone, email, address, hours, links
- `src/lib/content.ts`: treatments, prices, care instructions, story
- `src/lib/photo-credits.json`: stock photo credits, shown at `/credits`
