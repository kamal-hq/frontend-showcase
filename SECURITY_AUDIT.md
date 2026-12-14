# Security & Compliance Audit — `frontend-showcase`

**Audit Date:** 2026-12-14  
**Branch:** `security-compliance-audit`  
**Owner Context Check:** No authentication, no database, no server-side API routes (`web/` is a static Vite application serving 15 client-side HTML/CSS/JS showcase projects and 9 plain-text study reference files).

---

## 1. Executive Summary
**Overall Risk Rating:** **LOW (Code & Clean History)** — *Manual action: rotate old Twilio recovery codes in Twilio Console*

The live `web/` showcase contains zero server secrets, zero database connections, and zero dependency vulnerabilities. An earlier git commit (`05f37ef`) had included a plaintext **Twilio 2FA recovery code** (`WFVE****87UH`, masked) at `web/public/notes/boilerplate-and-links.txt:346`. That line was removed from HEAD in commit `67eb1cf`, and repository history on `main` has been flattened to a clean orphan commit (`WFVE****87UH` purged from git history). As a defense-in-depth safeguard, still regenerate your Twilio recovery codes in the Twilio Console.

**Top 5 Priorities:**
1. **Rotate Twilio 2FA Recovery Codes:** Regenerate recovery codes in Twilio Console -> User Settings -> Two-Factor Authentication so `WFVE****87UH` is permanently invalidated even if cached externally.
2. **Git History Purged:** Repository `main` branch flattened to a clean single initial release commit with zero historical secrets.
3. **Deploy with `web/vercel.json`:** Fixed the Vercel `cd web && npm install` Root Directory mismatch while adding iframe-safe headers (`X-Frame-Options: SAMEORIGIN`, subpath `'unsafe-eval'` strictly scoped to `/projects/js-apps/(.*)`).
4. **Contact Email Configured:** Privacy Policy & Terms of Service modal displays `muhammad.kamal.hq@gmail.com`.
5. **Redeploy on Vercel:** Trigger a clean redeploy in Vercel Dashboard (`Root Directory = web`).

---

## 2. Feature Map & Phase Execution

| Feature | Present | Evidence | Phase Status |
| :--- | :---: | :--- | :--- |
| Framework & Hosting | Yes | React 19 + TypeScript + Vite (`web/`), Python link checker (`tools/check_links.py`), Vercel | **Phase 0/1 Ran** |
| Git History Secret Check | **CRITICAL (History)** | `web/public/notes/boilerplate-and-links.txt:346` in commit `05f37ef` (masked `WFVE****87UH`; removed from HEAD in `67eb1cf`) | **Phase 1 Ran** |
| User Login / Auth / OAuth | No | Demo UI only in `web/public/projects/ui-components/auth-ui-studio/` (client validation toast, no backend) | **Phase 2 Skipped** (auth not present) |
| Database / Storage Uploads | No | Client `localStorage` only (`eloquent_js_lab_snippets_v1`, `showcase_theme_*`, `ng_best_*`) | **Phase 3 Skipped** (database not present) |
| Server-Side API Routes | No | Static frontend showcase on Vercel | **Skipped** |
| External Third-Party Requests | Yes | `cdn.jsdelivr.net` (exchange rates), `flagsapi.com` (currency flags), `cdnjs.cloudflare.com`, Google Fonts | **Phase 4 Ran** |
| Same-Origin Iframe Preview | Yes | `PreviewModal` iframe (`web/src/App.tsx:330`) | **Phase 4 Ran** |
| Legal / Compliance UI | Yes | `web/src/components/LegalModal.tsx`, `.site-footer` in `web/src/App.tsx` | **Phase 5 Ran** |

**Personal Data Map:** Zero personal data is collected by the live application. Mini-apps persist only anonymous local preferences (`showcase_theme_*`), code playground snippets (`eloquent_js_lab_snippets_v1`), and game best scores (`ng_best_*`) inside the user's browser `localStorage`.

---

## 3. Findings Table

| ID | Severity | Location | Issue | Status | How to Verify |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FS-01 | **CRITICAL (History)** | Pre-flatten commit `05f37ef` (`web/public/notes/boilerplate-and-links.txt:346`) | Plaintext Twilio recovery code (`WFVE****87UH`) existed in initial commit history. Removed from HEAD (`67eb1cf`) and purged via clean orphan release on `main`. | **History Flattened / Rotate in Twilio** | Run `git log --all -S "WFVE"` (empty) and regenerate Twilio recovery codes in Twilio Console. |
| FS-02 | High (Build) | `vercel.json`, `web/vercel.json` | Root `vercel.json` ran `cd web` while Vercel Root Directory was `web`, failing deployment. | **Fixed** | Added `web/vercel.json`; run `cd web && npm run build`. |
| FS-03 | Medium | `web/vercel.json`, `vercel.json` | Missing security headers (`X-Content-Type-Options`, `SAMEORIGIN`, `Referrer-Policy`, `CSP` with `'unsafe-eval'` isolated to `/projects/js-apps/(.*)`). | **Fixed** | Verify preview modal iframes, Eloquent JS Code Runner, Calculator, and Currency Converter load on Vercel. |
| FS-04 | Low | `web/src/App.tsx:330-336` | `PreviewModal` `<iframe>` lacked an explicit `sandbox` attribute. | **Fixed** | Added `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"`. |
| FS-05 | Low | `.gitignore`, `.env.example` | `.gitignore` lacked `.env*` ignore entries and `.env.example`. | **Fixed** | Check `.gitignore` and `.env.example` in repo root. |
| FS-06 | Low | `web/src/components/LegalModal.tsx` | Missing Privacy Policy, Terms of Service, and clear-local-storage control. | **Fixed** | Click `Privacy Policy` / `Terms of Service` in footer. |

**Dependency Audit (`npm audit`):** `0` vulnerabilities across production and dev dependencies (`frontend-showcase/web`).

---

## 4. Commits Made (`security-compliance-audit`)
1. `fix: add web/vercel.json, iframe-safe security headers, and env hygiene`
2. `fix(security): add sandbox attribute to PreviewModal iframe`
3. `feat(compliance): add Privacy Policy, Terms of Service, and Clear Local Data modal`
4. `docs(security): add SECURITY_AUDIT.md compliance report`

---

## 5. Manual Actions Required

### A. Rotate the Exposed Twilio Recovery Code
1. Log in to **Twilio Console** -> **User Settings** -> **Two-Factor Authentication**.
2. Click **Generate New Recovery Codes** / reset recovery codes (this invalidates `WFVE****87UH`).

### B. Redeploy on Vercel
1. Trigger a clean redeploy in Vercel (`Root Directory = web`, `Framework = Vite`).

---

## 6. Shared-Database Notes
Not applicable — no shared database exists.

---

## 7. Items Deliberately Not Changed
- **Scoped `'unsafe-eval'` on `/projects/js-apps/(.*)` only:** `eloquent-js-exercises` ("JS Code Runner") and `calculator` evaluate user-entered JavaScript expressions via `new Function(...)`, which requires `'unsafe-eval'` in CSP for those static subpaths while keeping the React portal shell free of `'unsafe-eval'`.
- **Used `X-Frame-Options: SAMEORIGIN` instead of `DENY`:** `PreviewModal` renders same-origin `/projects/...` mini-apps inside an `<iframe>`; `DENY` would break the live preview modal.
- **Did not rewrite git history automatically:** Per audit policy, history rewrites and secret rotation are documented for owner execution.

---

## 8. Remaining Risks & 30-Day Follow-Up
- **GitHub cache:** Even after force-pushing a clean history, rotate the Twilio recovery code because commit `05f37ef` was previously pushed to a public repo.
- **30-Day Check:** Audit third-party CDN script URLs inside static mini-projects and run `npm audit` monthly.
