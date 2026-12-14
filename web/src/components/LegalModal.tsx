import { useEffect } from "react";
import { ShieldCheck, Trash2, X } from "lucide-react";

export type ShowcaseLegalTab = "privacy" | "terms";

const DEMO_STORAGE_KEYS = [
  "eloquent_js_lab_snippets_v1",
  "showcase_theme_mode_v1",
  "showcase_theme_accent_v1",
  "ng_best_50",
  "ng_best_100",
  "ng_best_500",
];

export function LegalModal({
  tab,
  onSwitchTab,
  onClearDemoData,
  onClose,
}: {
  tab: ShowcaseLegalTab;
  onSwitchTab: (next: ShowcaseLegalTab) => void;
  onClearDemoData: () => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleClear = () => {
    try {
      for (const k of DEMO_STORAGE_KEYS) window.localStorage.removeItem(k);
    } catch {
      // Ignore storage access errors
    }
    onClearDemoData();
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="legal-dialog" role="dialog" aria-modal="true" onMouseDown={(e) => e.stopPropagation()}>
        <header className="legal-head">
          <div>
            <span className="legal-eyebrow">LEGAL &amp; COMPLIANCE · EFFECTIVE 2026-12-14</span>
            <h2>{tab === "privacy" ? "Privacy Policy" : "Terms of Service"}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close legal dialog">
            <X size={18} />
          </button>
        </header>

        <div className="legal-switch">
          <button type="button" className={tab === "privacy" ? "active" : ""} onClick={() => onSwitchTab("privacy")}>
            Privacy Policy
          </button>
          <button type="button" className={tab === "terms" ? "active" : ""} onClick={() => onSwitchTab("terms")}>
            Terms of Service
          </button>
        </div>

        {tab === "privacy" ? (
          <div className="legal-copy">
            <p className="legal-banner">
              <ShieldCheck size={15} /> No user accounts, forms database, analytics scripts, or ad trackers are used.
            </p>
            <h4>1. Local-Only Browser Storage</h4>
            <p>
              Mini-apps store optional preferences and high scores exclusively inside your browser&apos;s{" "}
              <code>localStorage</code> (<code>eloquent_js_lab_snippets_v1</code>,{" "}
              <code>showcase_theme_mode_v1</code>, <code>showcase_theme_accent_v1</code>,{" "}
              <code>ng_best_*</code>). This archive never sends user inputs to a private backend.
            </p>
            <h4>2. Third-Party Requests</h4>
            <p>
              Pages load fonts and icon styles from Google Fonts and CloudFlare cdnjs (<code>cdnjs.cloudflare.com</code>).
              Inside the Currency Converter mini-app, public exchange-rate JSON and country flag images are fetched from{" "}
              <code>cdn.jsdelivr.net</code> and <code>flagsapi.com</code> when opened.
            </p>
            <h4>3. Children &amp; Deletion</h4>
            <p>
              This archive is not knowingly directed at children under 13. Clear all stored mini-app data anytime
              below, or contact <code>muhammad.kamal.hq@gmail.com</code>.
            </p>
            <div className="legal-footer-actions">
              <button type="button" className="legal-danger-btn" onClick={handleClear}>
                <Trash2 size={14} /> Clear Local Demo Data
              </button>
            </div>
          </div>
        ) : (
          <div className="legal-copy">
            <h4>1. Purpose &amp; Acceptable Use</h4>
            <p>
              Front-End Archive showcases interactive HTML, CSS, JavaScript games, UI components, and study reference
              notes for educational inspection. Do not submit sensitive or confidential information into interactive
              forms or the JS playground.
            </p>
            <h4>2. Disclaimers &amp; Limitation of Liability</h4>
            <p>
              All projects and study notes are provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; without
              warranties of accuracy, uptime, or fitness for a particular purpose. To the fullest extent permitted by law,
              the author assumes no liability for third-party API availability or local browser data loss.
            </p>
            <h4>3. Attribution &amp; Contact</h4>
            <p>
              Built with React, TypeScript, Vite, and Lucide icons. Questions: <code>muhammad.kamal.hq@gmail.com</code>.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
