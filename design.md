# Design — Front-End Projects Showcase

## Portal & Static Asset Serving

- **Zero-Duplication Public Serving:** Keeping `projects/` and `notes/` inside `web/public/` lets Vite serve them directly at `/projects/...` and `/notes/...` in dev and copy them untouched into `web/dist/` for Vercel deployment.
- **Typed Manifest (`web/src/data/projects.json`):** Stores all 55 project entries with category labels, descriptions, years, tags, `/projects/...` paths, and `featured` flags.

## Interactive Features

- **Live `<iframe>` Preview Modal:** Supports Desktop (`100%`), Tablet (`768px`), and Mobile (`390px`) responsive frames, reload button, new-tab launch, `Escape` / backdrop dismissal, and a white iframe canvas default so legacy HTML pages without explicit background colors stay legible.
- **Lazy Study Notes Reader:** Fetches `.txt` files from `/notes/` on demand with an in-memory `Map` cache, clipboard copy, and `.txt` file download.
- **Filtering & Discovery:** Combines live search, category chips with counts, quick-tag filters, sorting (`Featured first`, `Newest`, `A–Z`), random project launcher, and a collapsible `Practice archive` that auto-expands during search.

## Asset Self-Containment & Link Guard

- Each migrated project owns its own `assets/` folder for images previously shared externally.
- `tools/check_links.py` refuses to baseline broken migrated `assets/` links in `tools/known_gaps.json`, ensuring any newly broken link fails verification immediately.
