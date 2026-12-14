# Front-End Projects Showcase

A **React + TypeScript + Vite** portfolio gallery by **Muhammad Kamal** organizing 15 curated HTML, CSS, and vanilla JavaScript games, interactive apps, UI components, landing pages, responsive layouts, and 9 cleaned study notes into one Vercel-ready portal with live in-page previews.

## Features

- **Projects Gallery (`web/src/App.tsx`):** Search across titles/tags/descriptions, filter by 5 categories (`Games`, `JS Apps`, `UI Components`, `Landing Pages`, `Layouts`) or quick tags, sort via a custom dark dropdown (`Featured first`, `Newest`, `A–Z`), or launch a random project.
- **Live Preview Modal:** Runs any of the 15 projects directly inside a sandboxed same-origin `<iframe>` with **Desktop (`100%`)**, **Tablet (`768px`)**, and **Mobile (`390px`)** viewport toggles, reload, and standalone tab launch (`Open ↗`).
- **Study Notes Reader:** Built-in structured reference reader fetching all 9 cleaned `.txt` study guides from `/notes/` with section-jump pills, inline term badges, search, clipboard copy, `.txt` download, and a link to the boilerplate HTML/CSS template.
- **Zero-Duplication Static Hosting:** All 15 projects and 9 notes live under `web/public/projects/` and `web/public/notes/`, served natively by Vite in dev and bundled directly into `web/dist/` on build with `0` missing assets or case mismatches.

## Local Development

```bash
cd web
npm install
npm run dev
```

Verify links, case sensitivity, and production build:

```bash
python tools/check_links.py
cd web && npm run build
```

## Deploy to Vercel

The repository includes both [vercel.json](vercel.json) (repo root) and [web/vercel.json](web/vercel.json) (for `Root Directory = web`), configured for zero-setup Vite deployment with HTTP security headers.

## Docs & Architecture

- [architecture.md](architecture.md) — Portal structure, static serving, and link verifier
- [design.md](design.md) — Live preview modal, notes reader, and asset self-containment
- [SECURITY_AUDIT.md](SECURITY_AUDIT.md) — Application security and compliance audit report
