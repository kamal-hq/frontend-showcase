# Architecture — Front-End Projects Showcase

A React 19 + TypeScript + Vite gallery portal (`web/`) serving 55 self-contained static HTML/CSS/JS projects and 9 cleaned study notes from `web/public/`.

```mermaid
flowchart TD
    Manifest["web/src/data/projects.json + site.ts + notes.ts"] --> App["React Portal (web/src/App.tsx)"]
    App -->|Gallery Filter / Search / Sort| Cards["Featured + Collection + Practice Archive"]
    Cards -->|Live Preview Modal| Iframe["<iframe src='/projects/<cat>/<slug>/<entry>'>"]
    Cards -->|Open in New Tab| StaticProj["web/public/projects/..."]
    App -->|Study Notes Tab| Reader["NotesReader (fetch /notes/*.txt)"]
    Reader --> StaticNotes["web/public/notes/..."]
    Tools["tools/check_links.py + tools/known_gaps.json"] -.->|Validates| Manifest
    Tools -.->|Scans| StaticProj
    Tools -.->|Verifies| StaticNotes
```

## Directory Structure

- **`web/`**: React + TypeScript + Vite portal (`src/App.tsx`, `src/index.css`, `src/types/archive.ts`, `src/data/{projects.json,projects.ts,notes.ts,site.ts}`).
- **`web/public/projects/<category>/<slug>/`**: Self-contained static HTML/CSS/JS builds across `games`, `js-apps`, `ui-components`, `landing-pages`, `portfolios`, `layouts`, and `practice`.
- **`web/public/notes/`**: Nine cleaned HTML/CSS/JavaScript/Python reference `.txt` files plus `boilerplate-website/`.
- **`tools/check_links.py` & `tools/known_gaps.json`**: Validates all 55 manifest entry files, verifies all 9 study notes + template exist, and scans project HTML/CSS/JS local links against the 67-item legacy baseline.
- **`vercel.json`**: Static Vite build configuration (`web/dist`).
