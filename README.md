# docs.burakov.net

Public documentation for Burakov apps and developer packages, one site for every project, built with
[Mintlify](https://mintlify.com) and served at `https://docs.burakov.net`.

How the site is laid out:

- [`index.mdx`](index.mdx) is the root page (`/`) with a card per project.
- Each project is an entry in `navigation.products` in `docs.json` (the product switcher in the header, with an
    `icon` and a short `description`). Its pages live under `<project>/`, and `<project>.mdx` is its landing page at
    `/<project>`. The first entry, "All projects", is the root page.
- Tabs inside a product follow its type. Apps: Get started, Features, Help (plus Self-hosting). Developer tools: Get
    started, Guides, Reference. Team products: For users, For admins, Help. The OS: Overview, Technology, Roadmap and
    licensing.
- Every page sets `mode: "wide"` in its frontmatter, after `description`. That removes the "On this page" column on
    the right, so the content gets the full width.
- The site is English only: Mintlify's localization needs a paid plan, so the navigation uses plain `products` and
    `groups`, never `languages`.
- The pages are written for people who use the products. Notes for AI agents and internal remarks stay out.
- The Documentation tab on a project's page at `burakov.net` links here. It shows only for projects with
    `docs: true` in `burakov.net/src/data/projects.ts`.

## Develop

```bash
npm install
npm run serve
```

`npm run serve` starts the Mintlify preview on port 3333. `npm run build` runs the copy check
(`scripts/unslop-check.mjs`, set up in `unslop.config.json`) and its tests. The check fails on characters that are not
on a keyboard, emoji, and marker words of AI-written copy. The `divine-ecommerce` and `omos` pages are left out of it.

## Add a project's docs

1. Create `<slug>.mdx` (the landing page at `/<slug>`) and the `<slug>/` pages, each with `title`, `description` and
    `mode: "wide"` in the frontmatter.
2. In [`docs.json`](docs.json), add a product under `navigation.products` (`product`, `icon`, a short
    `description`) and list its pages in tabs that fit its type.
3. Add a `<Card>` for it to [`index.mdx`](index.mdx).
4. Add `<slug>` and `<slug>.mdx` to `copy` in `unslop.config.json`, so the word checks read its pages.
5. Set `docs: true` on the project in `burakov.net/src/data/projects.ts`, so its Documentation tab appears and links
    to `docs.burakov.net/<slug>`.
