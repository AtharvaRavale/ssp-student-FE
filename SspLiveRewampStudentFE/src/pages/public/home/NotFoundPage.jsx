import { SimpleFormHeader } from "./AuthPages.jsx";

export function NotFoundPage({ setPage }) {
  return (
    <main className="cp-page-wrap">
      <section className="cp-container cp-auth-shell">
        <div className="cp-form-card cp-auth-card">
          <SimpleFormHeader label="404" title="Page not found" />
          <p>The page you opened is not available.</p>
          <div className="cp-form-actions full">
            <button
              className="cp-btn cp-btn-solid"
              type="button"
              onClick={() => setPage("home")}
            >
              Go Home
            </button>
            <button
              className="cp-btn cp-btn-light"
              type="button"
              onClick={() => setPage("masterclasses")}
            >
              Masterclasses
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// THEME 4 — CRYSTAL PRO (Glass Mint Plus, fast dashboard hero, no heavy orbit)
// ═══════════════════════════════════════════════════════════════════════════════
