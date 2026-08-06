export function CrystalStyles() {
  return (
    <style>{`
      :root {
        --forest-950: var(--brand-black);
        --forest-900: var(--brand-black-soft);
        --forest-800: var(--brand-orange);
        --forest-700: var(--brand-orange-hover);
        --sage-600: var(--brand-orange-muted);
        --sage-500: var(--brand-orange-soft);
        --sage-300: var(--accent-border);
        --mint-100: var(--accent-subtle);
        --paper: var(--page-bg);
        --ivory: #ffffff;
        --ink: var(--text-primary);
        --muted: var(--text-muted);
        --line: rgba(255,106,0,0.14);
        --line-strong: rgba(255,106,0,0.24);
        --shadow-sm: 0 12px 30px rgba(17,17,17,0.08);
        --shadow-md: 0 22px 60px rgba(17,17,17,0.12);
        --shadow-lg: 0 34px 100px rgba(17,17,17,0.18);
        --radius-xl: 28px;
        --radius-lg: 22px;
        --radius-md: 16px;
        --ease: cubic-bezier(.16, 1, .3, 1);
      }

      @keyframes cpTicker {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }

      @keyframes cpSpin {
        to { transform: rotate(360deg); }
      }

      @keyframes cpFloat {
        0%, 100% { transform: translate3d(0, 0, 0); }
        50% { transform: translate3d(0, -12px, 0); }
      }

      @keyframes cpGlow {
        0%, 100% { opacity: .58; transform: scale(1); }
        50% { opacity: .88; transform: scale(1.08); }
      }

      .crystal-pro-page {
        position: relative;
        isolation: isolate;
        min-height: 100vh;
        color: var(--ink);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui,
          -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background:
          radial-gradient(circle at 12% -10%, rgba(255,138,61,.28), transparent 34%),
          radial-gradient(circle at 92% 4%, rgba(255,106,0,.10), transparent 32%),
          linear-gradient(180deg, var(--paper) 0%, var(--surface-2) 48%, var(--surface-1) 100%);
        overflow-x: hidden;
      }

      .crystal-pro-page:before {
        content: "";
        position: fixed;
        inset: 0;
        z-index: -2;
        pointer-events: none;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.34) 36%, color-mix(in srgb, var(--surface-1) 20%, transparent) 41%, transparent 52%),
          radial-gradient(ellipse at 13% 82%, rgba(17,17,17,.46), transparent 34%),
          radial-gradient(ellipse at 82% 18%, color-mix(in srgb, var(--surface-1) 26%, transparent), transparent 30%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px, rgba(17,17,17,.11) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--brand-black) 0%, var(--brand-orange) 48%, var(--brand-orange-soft) 100%);
        opacity: .13;
        filter: saturate(.9) contrast(1.08);
      }

      .crystal-pro-page:after {
        content: "";
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background:
          radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--surface-1) 64%, transparent), transparent 38%),
          linear-gradient(180deg, color-mix(in srgb, var(--page-bg) 88%, transparent), color-mix(in srgb, var(--page-bg) 74%, transparent) 40%, color-mix(in srgb, var(--surface-1) 92%, transparent));
      }

      .cp-hero-copy h1,
      .cp-section-title,
      .cp-cta h2,
      .cp-dashboard-main h3,
      .cp-form-card h1,
      .cp-inquiry-copy h2,
      .cp-empty-block h3,
      .cp-detail-copy h3,
      .cp-class-card h3,
      .cp-learning-card h3,
      .cp-problem-card h3,
      .cp-testimonial h3 {
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
      }

      .cp-container {
        width: min(1160px, calc(100% - 40px));
        margin: 0 auto;
      }

      .cp-nav {
        position: sticky;
        top: 0;
        z-index: 120;
        min-height: 78px;
        padding: 12px clamp(18px, 4vw, 52px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        background: color-mix(in srgb, var(--page-bg) 78%, transparent);
        border-bottom: 1px solid rgba(255,106,0,.12);
        backdrop-filter: blur(24px) saturate(130%);
      }

      .cp-logo {
        border: 0;
        background: transparent;
        color: var(--text-strong);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 4px 0;
      }

      .cp-logo-mark {
        width: 38px;
        height: 38px;
        border-radius: 14px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background:
          linear-gradient(145deg, color-mix(in srgb, var(--surface-1) 10%, transparent), transparent),
          var(--forest-800);
        box-shadow: 0 14px 30px rgba(255,106,0,.22);
        font-weight: 950;
      }

      .cp-logo-text {
        font-size: 22px;
        line-height: 1;
        font-weight: 950;
        letter-spacing: -1px;
      }

      .cp-logo-text span {
        color: var(--sage-600);
      }

      .cp-nav-links,
      .cp-nav-actions {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .cp-nav-link,
      .cp-nav-links button {
        border: 0;
        background: transparent;
        color: var(--muted);
        cursor: pointer;
        border-radius: 999px;
        padding: 10px 15px;
        font-size: 13px;
        font-weight: 850;
        transition: .22s var(--ease);
      }

      .cp-nav-link:hover,
      .cp-nav-link.is-active,
      .cp-nav-links button:hover {
        color: var(--forest-800);
        background: rgba(255,106,0,.07);
      }

      .cp-nav-primary,
      .cp-nav-secondary,
      .cp-btn {
        border: 0;
        cursor: pointer;
        border-radius: 999px;
        font-weight: 900;
        transition:
          transform .22s var(--ease),
          box-shadow .22s var(--ease),
          background .22s var(--ease),
          border-color .22s var(--ease),
          color .22s var(--ease);
      }

      .cp-nav-primary {
        color: var(--ivory);
        background: var(--forest-800);
        padding: 11px 22px;
        font-size: 13px;
        box-shadow: 0 16px 36px rgba(255,106,0,.22);
      }

      .cp-nav-secondary {
        color: var(--forest-800);
        background: color-mix(in srgb, var(--surface-1) 88%, transparent);
        border: 1px solid var(--line);
        padding: 10px 18px;
        font-size: 13px;
      }

      .cp-nav-primary:hover,
      .cp-nav-secondary:hover,
      .cp-btn:hover {
        transform: translateY(-2px);
      }

      .cp-account {
        position: relative;
      }

      .cp-account-trigger {
        display: flex;
        align-items: center;
        gap: 9px;
        max-width: min(320px, 48vw);
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 90%, transparent);
        border-radius: 999px;
        padding: 7px 11px 7px 7px;
        color: var(--text-strong);
        cursor: pointer;
        font-weight: 850;
        box-shadow: var(--shadow-sm);
        transition: .2s var(--ease);
      }

      .cp-account-trigger:hover {
        border-color: var(--line-strong);
        transform: translateY(-1px);
      }

      .cp-account-avatar {
        width: 31px;
        height: 31px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-account-email {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
      }

      .cp-account-caret {
        color: var(--sage-600);
      }

      .cp-account-menu {
        position: absolute;
        right: 0;
        top: calc(100% + 12px);
        z-index: 300;
        width: 270px;
        border-radius: 22px;
        background: color-mix(in srgb, var(--surface-1) 96%, transparent);
        border: 1px solid var(--line);
        box-shadow: var(--shadow-lg);
        padding: 10px;
        backdrop-filter: blur(20px);
      }

      .cp-account-head {
        padding: 12px 12px 13px;
        border-bottom: 1px solid var(--line);
        margin-bottom: 6px;
      }

      .cp-account-head strong {
        display: block;
        color: var(--text-strong);
        font-size: 13px;
      }

      .cp-account-head small {
        display: block;
        color: var(--muted);
        font-size: 12px;
        margin-top: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cp-account-menu button {
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--text-primary);
        text-align: left;
        border-radius: 14px;
        padding: 11px 12px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 850;
        transition: .18s ease;
      }

      .cp-account-menu button:hover {
        background: rgba(255,106,0,.07);
        color: var(--forest-800);
      }

      .cp-account-menu button.danger {
        color: #a33d2d;
      }

      .cp-section {
        padding: clamp(64px, 8vw, 96px) 0;
      }

      .cp-section-label,
      .cp-kicker {
        display: inline-flex;
        align-items: center;
        width: fit-content;
        border-radius: 999px;
        padding: 7px 14px;
        border: 1px solid rgba(255,138,61,.34);
        background: color-mix(in srgb, var(--accent-subtle) 75%, transparent);
        color: var(--forest-800);
        font-size: 11px;
        font-weight: 950;
        letter-spacing: 1.2px;
        text-transform: uppercase;
      }

      .cp-section-title {
        margin: 14px 0 30px;
        max-width: 790px;
        color: var(--text-strong);
        font-size: clamp(36px, 4.5vw, 60px);
        line-height: 1.02;
        letter-spacing: -2px;
        font-weight: 800;
      }

      .cp-luxe-hero {
        position: relative;
        padding: clamp(62px, 8vw, 110px) 0 clamp(64px, 8vw, 104px);
        overflow: hidden;
      }

      .cp-luxe-hero:before {
        content: "";
        position: absolute;
        width: 720px;
        height: 720px;
        right: -260px;
        top: -260px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(255,138,61,.40), transparent 64%);
        pointer-events: none;
        animation: cpGlow 8s ease-in-out infinite;
      }

      .cp-luxe-hero:after {
        content: "";
        position: absolute;
        inset: auto 0 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,106,0,.18), transparent);
      }

      .cp-hero-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(340px, .95fr);
        gap: clamp(34px, 5vw, 70px);
        align-items: center;
      }

      .cp-hero-copy h1 {
        margin: 24px 0 22px;
        max-width: 820px;
        color: var(--text-strong);
        font-size: clamp(50px, 6.4vw, 86px);
        line-height: .94;
        letter-spacing: -3.8px;
        font-weight: 800;
      }

      .cp-gradient-text {
        display: inline-block;
        min-height: 1.02em;
        color: var(--forest-800);
      }

      .cp-hero-copy p {
        max-width: 620px;
        margin: 0 0 32px;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.85;
      }

      .cp-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
        align-items: center;
      }

      .cp-btn {
        padding: 15px 25px;
        font-size: 14px;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .cp-btn-solid {
        color: var(--ivory);
        background: var(--forest-800);
        box-shadow: 0 18px 42px rgba(255,106,0,.24);
      }

      .cp-btn-solid:hover {
        background: var(--forest-900);
        box-shadow: 0 24px 54px rgba(255,106,0,.28);
      }

      .cp-btn-light {
        color: var(--forest-800);
        background: color-mix(in srgb, var(--surface-1) 86%, transparent);
        border: 1px solid var(--line);
        box-shadow: 0 12px 28px rgba(17,17,17,.06);
      }

      .cp-btn-light:hover {
        background: var(--surface-1);
        border-color: var(--line-strong);
      }

      .cp-hero-proof {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
        margin-top: 28px;
      }

      .cp-hero-proof span {
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 72%, transparent);
        color: var(--forest-800);
        border-radius: 999px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-dashboard-visual {
        position: relative;
        min-height: 550px;
        display: grid;
        place-items: center;
      }

      .cp-ribbed-frame {
        position: relative;
        width: min(100%, 520px);
        min-height: 520px;
        display: grid;
        place-items: center;
        border-radius: 42px;
        overflow: hidden;
      }

      .cp-ribbed-frame:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.54) 36%, color-mix(in srgb, var(--surface-1) 24%, transparent) 41%, transparent 52%),
          radial-gradient(ellipse at 14% 84%, rgba(17,17,17,.58), transparent 34%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 16%, transparent) 0 2px, rgba(17,17,17,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--brand-black) 0%, var(--brand-orange) 50%, var(--brand-orange-soft) 100%);
        opacity: .95;
      }

      .cp-ribbed-frame:after {
        content: "";
        position: absolute;
        inset: 1px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 22%, transparent);
        border-radius: inherit;
        pointer-events: none;
      }

      .cp-dashboard-card {
        position: relative;
        width: min(calc(100% - 58px), 430px);
        border-radius: 34px;
        background:
          linear-gradient(145deg, color-mix(in srgb, var(--surface-1) 96%, transparent), color-mix(in srgb, var(--accent-subtle) 88%, transparent));
        border: 1px solid color-mix(in srgb, var(--surface-1) 48%, transparent);
        box-shadow: var(--shadow-lg);
        overflow: hidden;
        z-index: 3;
      }

      .cp-dashboard-main {
        padding: 28px;
      }

      .cp-dashboard-main:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 15% 0%, rgba(255,138,61,.32), transparent 34%),
          linear-gradient(180deg, transparent, rgba(255,106,0,.04));
      }

      .cp-dashboard-main > * {
        position: relative;
        z-index: 1;
      }

      .cp-dashboard-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        margin-bottom: 34px;
      }

      .cp-dashboard-top span,
      .cp-dashboard-grid small,
      .cp-floating-card small {
        color: var(--muted);
        font-size: 11px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .9px;
      }

      .cp-dashboard-top strong {
        color: var(--ivory);
        background: var(--forest-800);
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 11px;
      }

      .cp-dashboard-main h3 {
        margin: 0 0 24px;
        color: var(--text-strong);
        font-size: 34px;
        line-height: 1.05;
        letter-spacing: -1px;
      }

      .cp-dashboard-meter {
        height: 11px;
        border-radius: 999px;
        background: rgba(255,106,0,.09);
        overflow: hidden;
        margin-bottom: 22px;
      }

      .cp-dashboard-meter span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-dashboard-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-dashboard-grid div {
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 72%, transparent);
        border-radius: 18px;
        padding: 14px;
      }

      .cp-dashboard-grid strong {
        display: block;
        margin-top: 5px;
        color: var(--text-strong);
        font-size: 15px;
      }

      .cp-floating-card {
        position: absolute;
        z-index: 4;
        max-width: 245px;
        border-radius: 22px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 28%, transparent);
        background: rgba(17,17,17,.88);
        color: var(--ivory);
        padding: 16px 18px;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(18px);
        animation: cpFloat 6s ease-in-out infinite;
      }

      .cp-floating-card strong {
        display: block;
        margin-top: 5px;
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-floating-card small {
        color: color-mix(in srgb, var(--surface-1) 68%, transparent);
      }

      .cp-floating-card-one {
        left: 8px;
        top: 92px;
      }

      .cp-floating-card-two {
        right: 8px;
        bottom: 88px;
        animation-delay: -2s;
      }

      .cp-feature-strip {
        overflow: hidden;
        background: var(--forest-950);
        border-block: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        padding: 13px 0;
      }

      .cp-feature-track {
        display: flex;
        gap: 56px;
        width: max-content;
        white-space: nowrap;
        animation: cpTicker 28s linear infinite;
      }

      .cp-feature-track span {
        flex: 0 0 auto;
        color: var(--sage-300);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-stats {
        background: var(--forest-950);
        color: var(--ivory);
        padding: 46px 0;
      }

      .cp-stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        border: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        border-radius: 28px;
        overflow: hidden;
      }

      .cp-stat {
        padding: 26px 18px;
        text-align: center;
        border-right: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        background: color-mix(in srgb, var(--surface-1) 2%, transparent);
      }

      .cp-stat:last-child {
        border-right: 0;
      }

      .cp-stat strong {
        display: block;
        color: var(--sage-500);
        font-size: clamp(34px, 4vw, 54px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-stat p {
        margin: 10px 0 0;
        color: color-mix(in srgb, var(--surface-1) 64%, transparent);
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 1.2px;
      }

      .cp-intro-section {
        background:
          radial-gradient(circle at 8% 0%, rgba(255,138,61,.18), transparent 32%);
      }

      .cp-learning-grid,
      .cp-problem-grid,
      .cp-class-grid,
      .cp-testimonial-grid {
        display: grid;
        gap: 18px;
      }

      .cp-learning-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .cp-problem-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .cp-class-grid,
      .cp-testimonial-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .cp-learning-card,
      .cp-problem-card,
      .cp-class-card,
      .cp-testimonial,
      .cp-detail-main-card,
      .cp-detail-side-card,
      .cp-module-card,
      .cp-form-card,
      .cp-dynamic-enroll-form,
      .cp-loader-block,
      .cp-empty-block {
        position: relative;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-sm);
        backdrop-filter: blur(18px);
      }

      .cp-learning-card,
      .cp-problem-card,
      .cp-class-card,
      .cp-testimonial {
        overflow: hidden;
        transition:
          transform .28s var(--ease),
          box-shadow .28s var(--ease),
          border-color .28s var(--ease);
      }

      .cp-learning-card:hover,
      .cp-problem-card:hover,
      .cp-class-card:hover,
      .cp-testimonial:hover {
        transform: translateY(-5px);
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-learning-card {
        padding: 28px;
      }

      .cp-learning-card span,
      .cp-problem-card span {
        display: inline-flex;
        color: var(--forest-800);
        background: rgba(255,138,61,.18);
        border: 1px solid rgba(255,138,61,.28);
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 12px;
        font-weight: 950;
        margin-bottom: 18px;
      }

      .cp-learning-card h3,
      .cp-problem-card h3,
      .cp-class-card h3,
      .cp-testimonial h3 {
        margin: 0 0 10px;
        color: var(--text-strong);
        font-size: 21px;
        line-height: 1.18;
        letter-spacing: -.4px;
      }

      .cp-learning-card p,
      .cp-problem-card p,
      .cp-class-card p,
      .cp-testimonial p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.75;
      }

      .cp-problem-card {
        padding: 28px;
        min-height: 190px;
      }

      .cp-section-head {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 20px;
      }

      .cp-section-head .cp-section-title {
        margin-bottom: 0;
      }

      .cp-class-section {
        background:
          linear-gradient(180deg, color-mix(in srgb, var(--accent-subtle) 42%, transparent), color-mix(in srgb, var(--surface-1) 66%, transparent));
      }

      .cp-detail-stack {
        display: grid;
        gap: 16px;
      }

      .cp-detail-card {
        position: relative;
        overflow: hidden;
        border-radius: 32px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 82%, transparent);
        color: var(--ink);
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          transform .3s var(--ease),
          box-shadow .3s var(--ease),
          border-color .3s var(--ease),
          background .3s var(--ease);
      }

      .cp-detail-card-bg {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 0% 0%, rgba(255,138,61,.20), transparent 30%),
          linear-gradient(135deg, color-mix(in srgb, var(--surface-1) 84%, transparent), color-mix(in srgb, var(--accent-subtle) 44%, transparent));
      }

      .cp-detail-card:before {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 6px;
        background: linear-gradient(180deg, var(--forest-800), var(--sage-500));
        opacity: .95;
        z-index: 1;
      }

      .cp-detail-card:hover {
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-detail-card.open {
        background: var(--forest-800);
        color: var(--ivory);
        border-color: transparent;
        box-shadow: var(--shadow-lg);
      }

      .cp-detail-card.open .cp-detail-card-bg {
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.34) 36%, color-mix(in srgb, var(--surface-1) 16%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px, rgba(17,17,17,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-detail-head {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(160px, 290px);
        align-items: center;
        gap: 22px;
        padding: 27px 31px;
      }

      .cp-class-tag {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        padding: 6px 11px;
        color: var(--forest-800);
        background: rgba(255,138,61,.16);
        border: 1px solid rgba(255,138,61,.28);
        font-size: 11px;
        font-weight: 950;
        margin-bottom: 11px;
      }

      .cp-detail-card.open .cp-class-tag {
        color: var(--ivory);
        background: color-mix(in srgb, var(--surface-1) 14%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 22%, transparent);
      }

      .cp-detail-copy h3 {
        margin: 0 0 8px;
        color: var(--text-strong);
        font-size: 27px;
        line-height: 1.12;
        letter-spacing: -.7px;
      }

      .cp-detail-card.open .cp-detail-copy h3 {
        color: var(--ivory);
      }

      .cp-detail-copy p {
        max-width: 680px;
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.72;
      }

      .cp-detail-card.open .cp-detail-copy p {
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
      }

      .cp-detail-meta-box {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 14px;
      }

      .cp-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin: 0 0 16px;
      }

      .cp-detail-meta {
        justify-content: flex-end;
        margin: 0;
      }

      .cp-meta span {
        border-radius: 999px;
        padding: 6px 10px;
        background: rgba(255,138,61,.14);
        color: var(--forest-800);
        font-size: 11px;
        font-weight: 850;
      }

      .cp-detail-card.open .cp-meta span,
      .open-meta span {
        color: var(--ivory);
        background: color-mix(in srgb, var(--surface-1) 16%, transparent);
        border: 1px solid color-mix(in srgb, var(--surface-1) 16%, transparent);
      }

      .cp-detail-toggle {
        position: relative;
        width: 44px;
        height: 44px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: color-mix(in srgb, var(--surface-1) 82%, transparent);
        color: var(--forest-800);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-sm);
        cursor: pointer;
      }

      .cp-detail-card.open .cp-detail-toggle {
        background: color-mix(in srgb, var(--surface-1) 16%, transparent);
        color: var(--ivory);
        border-color: color-mix(in srgb, var(--surface-1) 20%, transparent);
      }

      .cp-detail-toggle-line {
        position: absolute;
        width: 16px;
        height: 2.5px;
        border-radius: 999px;
        background: currentColor;
        transition: .24s var(--ease);
      }

      .cp-detail-toggle-line:nth-child(1) {
        transform: rotate(0deg);
      }

      .cp-detail-toggle-line:nth-child(2) {
        transform: rotate(90deg) scaleX(1);
      }

      .cp-detail-toggle.open .cp-detail-toggle-line:nth-child(2) {
        transform: rotate(90deg) scaleX(0);
        opacity: 0;
      }

      .cp-detail-body {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        transition:
          grid-template-rows .54s var(--ease),
          opacity .3s ease;
      }

      .cp-detail-card.open .cp-detail-body {
        grid-template-rows: 1fr;
        opacity: 1;
      }

      .cp-detail-inner {
        min-height: 0;
        overflow: hidden;
        padding: 0 31px;
        transition: padding .54s var(--ease);
      }

      .cp-detail-card.open .cp-detail-inner {
        padding: 0 31px 29px;
      }

      .cp-topic-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
      }

      .cp-topic-grid span {
        border-radius: 999px;
        padding: 9px 12px;
        color: var(--ivory);
        background: color-mix(in srgb, var(--surface-1) 14%, transparent);
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        font-size: 12px;
        font-weight: 850;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cp-detail-expanded-row {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: center;
        flex-wrap: wrap;
        margin-top: 20px;
      }

      .cp-class-card {
        padding: 23px;
        cursor: pointer;
      }

      .cp-premium-class-card {
        position: relative;
        isolation: isolate;
        min-height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: var(--surface-2);
      }

      .cp-premium-class-card:before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          radial-gradient(circle at 0 0, rgba(255,138,61,.22), transparent 34%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 84%, transparent), color-mix(in srgb, var(--accent-subtle) 34%, transparent));
        pointer-events: none;
      }

      .cp-session-card-background {
        position: absolute !important;
        inset: 0;
        z-index: 0 !important;
        overflow: hidden;
        pointer-events: none;
      }

      .cp-session-card-background img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
        object-position: center;
      }

      .cp-session-card-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(8, 24, 20, .34) 0%,
          rgba(8, 24, 20, .72) 58%,
          rgba(8, 24, 20, .91) 100%
        );
      }

      .cp-premium-class-card > :not(.cp-session-card-background) {
        position: relative;
        z-index: 1;
      }

      .cp-premium-class-card.has-session-background:before {
        display: none;
      }

      .cp-premium-class-card.has-session-background h3 {
        color: #fff;
        text-shadow: 0 2px 14px rgba(0, 0, 0, .42);
      }

      .cp-premium-class-card.has-session-background p,
      .cp-premium-class-card.has-session-background li {
        color: color-mix(in srgb, var(--surface-1) 90%, transparent);
        text-shadow: 0 1px 8px rgba(0, 0, 0, .32);
      }

      .cp-premium-class-card.has-session-background ul {
        border-top-color: color-mix(in srgb, var(--surface-1) 24%, transparent);
      }

      .cp-premium-class-card.has-session-background li:before {
        color: #fff;
      }

      .cp-premium-class-card.has-session-background .cp-meta span {
        color: #fff;
        background: rgba(0, 0, 0, .30);
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        backdrop-filter: blur(7px);
      }

      .cp-premium-class-card.has-session-background .cp-class-tag,
      .cp-premium-class-card.has-session-background .cp-card-price {
        background: color-mix(in srgb, var(--surface-1) 92%, transparent);
        backdrop-filter: blur(8px);
      }

      .cp-card-topline {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 14px;
      }

      .cp-card-price {
        color: var(--text-strong);
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        border: 1px solid var(--line);
        border-radius: 999px;
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 950;
      }

      .cp-class-card h3 {
        margin: 0 0 10px;
        color: var(--text-strong);
        font-size: 24px;
        line-height: 1.12;
        letter-spacing: -.5px;
      }

      .cp-class-card p {
        color: var(--muted);
        margin: 0 0 16px;
        font-size: 13.5px;
        line-height: 1.7;
      }

      .cp-class-card ul {
        margin: 18px 0;
        padding: 16px 0 0;
        list-style: none;
        border-top: 1px solid var(--line);
      }

      .cp-class-card li {
        color: var(--muted);
        font-size: 13px;
        padding: 5px 0;
        line-height: 1.45;
      }

      .cp-class-card li:before {
        content: "—";
        color: var(--forest-800);
        margin-right: 8px;
        font-weight: 950;
      }

      .cp-premium-class-card .cp-btn {
        width: 100%;
        margin-top: auto;
      }

      .cp-listing-hero {
        max-width: 760px;
        margin-bottom: 24px;
      }

      .cp-listing-hero p {
        margin: -14px 0 0;
        color: var(--muted);
        max-width: 680px;
        line-height: 1.8;
        font-size: 16px;
      }

      .cp-search-shell {
        flex: 1 1 420px;
        max-width: 560px;
        display: grid;
        gap: 7px;
      }

      .cp-search-shell span {
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 900;
      }

      .cp-steps {
        background: var(--forest-950);
        color: var(--ivory);
      }

      .cp-steps .cp-section-title {
        color: var(--ivory);
      }

      .cp-steps .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 6%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent);
      }

      .cp-step-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 18px;
      }

      .cp-step {
        position: relative;
        padding: 24px;
        border-radius: 26px;
        background: color-mix(in srgb, var(--surface-1) 5.5%, transparent);
        border: 1px solid color-mix(in srgb, var(--surface-1) 10%, transparent);
      }

      .cp-step-icon {
        width: 48px;
        height: 48px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--sage-500);
        color: var(--text-strong);
        font-size: 14px;
        font-weight: 950;
        margin-bottom: 22px;
      }

      .cp-step small {
        color: var(--sage-300);
        font-size: 11px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .cp-step h3 {
        margin: 8px 0;
        color: var(--ivory);
        font-size: 18px;
      }

      .cp-step p {
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 62%, transparent);
        font-size: 13px;
        line-height: 1.7;
      }

      .cp-testimonial {
        padding: 27px;
      }

      .cp-testimonial.featured {
        background: var(--forest-800);
        color: var(--ivory);
        border-color: transparent;
      }

      .cp-avatar {
        width: 44px;
        height: 44px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-weight: 950;
        margin-bottom: 18px;
      }

      .cp-testimonial.featured .cp-avatar {
        color: var(--text-strong);
        background: var(--sage-500);
      }

      .cp-testimonial.featured p {
        color: color-mix(in srgb, var(--surface-1) 88%, transparent);
      }

      .cp-cta {
        text-align: center;
        padding: clamp(68px, 8vw, 100px) 18px;
        color: var(--ivory);
        background:
          radial-gradient(circle at 20% 0%, rgba(255,138,61,.22), transparent 34%),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-cta .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 7%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 14%, transparent);
        margin-bottom: 15px;
      }

      .cp-cta h2 {
        margin: 0 0 10px;
        font-size: clamp(36px, 5vw, 66px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-cta p {
        max-width: 620px;
        margin: 0 auto 28px;
        color: color-mix(in srgb, var(--surface-1) 68%, transparent);
        font-size: 16px;
        line-height: 1.7;
      }

      .cp-footer {
        display: flex;
        justify-content: space-between;
        gap: 18px;
        color: color-mix(in srgb, var(--surface-1) 62%, transparent);
        background: var(--forest-950);
        padding: 34px clamp(18px,4vw,52px);
        border-top: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        font-size: 13px;
      }

      .cp-footer strong {
        color: var(--ivory);
      }

      .cp-page-wrap,
      .cp-masterclasses-page,
      .cp-detail-page-wrap,
      .cp-my-classes-page {
        padding-top: clamp(36px, 5vw, 58px);
      }

      .cp-page-wrap {
        min-height: calc(100vh - 140px);
        padding-bottom: clamp(54px, 7vw, 90px);
      }

      .cp-auth-shell {
        display: flex;
        justify-content: center;
      }

      .cp-form-card {
        overflow: hidden;
        padding: clamp(24px, 3vw, 36px);
      }

      .cp-auth-card {
        width: min(440px, 100%);
      }

      .cp-register-card {
        width: min(820px, 100%);
      }

      .cp-career-card {
        width: min(940px, 100%);
        margin: 0 auto;
      }

      .cp-form-head {
        margin: 0 0 22px;
      }

      .cp-form-card h1 {
        margin: 13px 0 0;
        color: var(--text-strong);
        font-size: clamp(30px, 3vw, 40px);
        line-height: 1.08;
        letter-spacing: -1px;
      }

      .cp-form-card h2 {
        margin: 0;
        color: var(--text-strong);
        font-size: 18px;
      }

      .cp-form-card p {
        color: var(--muted);
        line-height: 1.7;
        font-size: 14px;
      }

      .cp-form {
        display: grid;
        gap: 16px;
      }

      .cp-form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }

      .cp-field {
        display: grid;
        gap: 7px;
      }

      .cp-field.full,
      .cp-form-actions.full {
        grid-column: 1 / -1;
      }

      .cp-field span {
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 850;
      }

      .cp-field small {
        color: var(--muted);
        font-size: 11px;
        font-weight: 700;
      }

      .cp-input {
        width: 100%;
        min-height: 48px;
        border: 1px solid var(--line);
        border-radius: 15px;
        background: color-mix(in srgb, var(--surface-1) 92%, transparent);
        color: var(--text-strong);
        padding: 12px 14px;
        outline: none;
        box-shadow: 0 1px 0 rgba(255,106,0,.04);
        transition:
          border-color .18s ease,
          box-shadow .18s ease,
          transform .18s ease,
          background .18s ease;
      }

      .cp-input::placeholder {
        color: rgba(102,120,111,.76);
      }

      .cp-input:focus {
        background: var(--surface-1);
        border-color: rgba(255,106,0,.48);
        box-shadow: 0 0 0 4px rgba(255,138,61,.18);
        transform: translateY(-1px);
      }

      .cp-textarea {
        min-height: 112px;
        resize: vertical;
        line-height: 1.58;
      }

      .cp-submit-btn {
        width: fit-content;
        min-width: 160px;
      }

      .cp-form-actions {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }

      .cp-link-btn,
      .cp-form-links button {
        border: 0;
        background: transparent;
        color: var(--forest-800);
        cursor: pointer;
        padding: 7px 0;
        font-size: 13px;
        font-weight: 850;
      }

      .cp-form-links {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        margin-top: 18px;
      }

      .cp-form-links.single {
        justify-content: center;
      }

      .cp-career-step {
        display: grid;
        gap: 16px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--accent-subtle) 34%, transparent);
        border-radius: 22px;
        padding: 18px;
      }

      .cp-step-heading {
        display: flex;
        align-items: center;
        gap: 11px;
      }

      .cp-step-heading small {
        display: inline-flex;
        width: 30px;
        height: 30px;
        flex: 0 0 30px;
        align-items: center;
        justify-content: center;
        border-radius: 11px;
        background: var(--forest-800);
        color: var(--ivory);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-step-heading h2 {
        margin: 0;
      }

      .cp-upload-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }

      .cp-file-drop {
        position: relative;
        display: grid;
        place-items: center;
        gap: 6px;
        text-align: center;
        border: 1.5px dashed rgba(255,106,0,.25);
        border-radius: 20px;
        padding: 23px 16px;
        background: color-mix(in srgb, var(--surface-1) 64%, transparent);
        cursor: pointer;
        transition: .22s var(--ease);
      }

      .cp-file-drop:hover {
        transform: translateY(-2px);
        border-color: rgba(255,106,0,.48);
        box-shadow: var(--shadow-sm);
      }

      .cp-file-drop strong {
        color: var(--text-strong);
        font-size: 15px;
      }

      .cp-file-drop span {
        color: var(--forest-800);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-file-drop small {
        color: var(--muted);
        font-size: 11px;
      }

      .cp-file-drop input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }

      .cp-inline-message {
        grid-column: 1 / -1;
        margin: 0 !important;
        border-radius: 15px;
        padding: 12px 14px;
        font-size: 13px;
        font-weight: 800;
      }

      .cp-inline-message.info {
        color: #244a70;
        background: rgba(59,130,246,.08);
        border: 1px solid rgba(59,130,246,.14);
      }

      .cp-inline-message.success {
        color: var(--forest-800);
        background: rgba(255,138,61,.16);
        border: 1px solid rgba(255,138,61,.24);
      }

      .cp-inline-message.error {
        color: #a33d2d;
        background: rgba(194,65,12,.07);
        border: 1px solid rgba(194,65,12,.12);
      }

      .cp-loader-block,
      .cp-empty-block {
        padding: 34px;
        text-align: center;
      }

      .cp-loader-dot {
        display: inline-block;
        width: 30px;
        height: 30px;
        border-radius: 999px;
        border: 3px solid rgba(255,106,0,.12);
        border-top-color: var(--forest-800);
        animation: cpSpin .78s linear infinite;
      }

      .cp-empty-block h3 {
        margin: 0 0 8px;
        color: var(--text-strong);
        font-size: 24px;
      }

      .cp-empty-block p {
        margin: 0;
        color: var(--muted);
      }

      .cp-session-filter {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        align-items: flex-end;
        margin-bottom: 26px;
      }

      .cp-scroll-sentinel {
        min-height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 18px 0 2px;
        color: var(--muted);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-detail-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 22px;
        align-items: start;
      }

      .cp-detail-main-card,
      .cp-detail-side-card,
      .cp-module-card {
        padding: 25px;
      }

      .cp-detail-main-card {
        position: relative;
      }

      .cp-share-icon-btn {
        position: absolute;
        right: 18px;
        top: 18px;
        z-index: 3;
        width: 42px;
        height: 42px;
        border-radius: 999px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 94%, transparent);
        color: var(--forest-800);
        box-shadow: var(--shadow-sm);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: .2s var(--ease);
      }

      .cp-share-icon-btn:hover {
        transform: translateY(-2px) scale(1.03);
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-share-icon-btn svg {
        width: 18px;
        height: 18px;
        fill: currentColor;
      }

      .cp-card-share-icon-btn {
        right: 14px;
        top: 14px;
        width: 36px;
        height: 36px;
      }

      .cp-detail-main-card > p,
      .cp-detail-side-card p {
        color: var(--muted);
        line-height: 1.75;
      }

      .cp-detail-main-card h3,
      .cp-detail-side-card h3 {
        margin: 25px 0 12px;
        color: var(--text-strong);
        font-size: 19px;
      }

      .cp-detail-side-card {
        position: sticky;
        top: 96px;
      }

      .cp-detail-stat-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin: 18px 0 6px;
      }

      .cp-detail-stat-grid div,
      .cp-response-grid div,
      .cp-my-class-registered,
      .cp-enrolled-box,
      .cp-trainer-card {
        border-radius: 17px;
        background: color-mix(in srgb, var(--accent-subtle) 44%, transparent);
        border: 1px solid var(--line);
        padding: 13px;
      }

      .cp-detail-stat-grid span,
      .cp-response-grid span,
      .cp-enrolled-box small,
      .cp-my-class-registered small {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .8px;
        margin-bottom: 5px;
      }

      .cp-detail-stat-grid strong,
      .cp-response-grid strong,
      .cp-enrolled-box strong,
      .cp-my-class-registered strong {
        display: block;
        color: var(--text-strong);
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-detail-topic-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .cp-detail-topic-list span,
      .cp-form-field-preview span {
        border-radius: 999px;
        background: rgba(255,138,61,.15);
        border: 1px solid rgba(255,138,61,.24);
        color: var(--forest-800);
        font-size: 12px;
        font-weight: 850;
        padding: 9px 12px;
      }

      .cp-module-list {
        display: grid;
        gap: 12px;
      }

      .cp-module-card {
        box-shadow: none;
        background: color-mix(in srgb, var(--surface-1) 58%, transparent);
      }

      .cp-module-card strong {
        display: block;
        color: var(--text-strong);
        margin-bottom: 7px;
      }

      .cp-module-card p,
      .cp-module-card ul {
        color: var(--muted);
        font-size: 13px;
        line-height: 1.7;
      }

      .cp-module-card ul {
        margin: 8px 0 0;
        padding-left: 20px;
      }

      .cp-detail-action-stack {
        display: grid;
        gap: 10px;
        margin-top: 14px;
      }

      .cp-detail-action-stack .cp-btn {
        width: 100%;
        text-align: center;
        text-decoration: none;
      }

      .cp-enrolled-box {
        display: grid;
        grid-template-columns: minmax(150px, .42fr) 1fr;
        gap: 14px;
        align-items: center;
        margin: 18px 0 4px;
      }

      .cp-enrolled-box p {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
        line-height: 1.6;
      }

      .cp-response-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .cp-form-field-preview {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .cp-trainer-list {
        display: grid;
        gap: 10px;
        margin: 15px 0 16px;
      }

      .cp-trainer-card {
        display: grid;
        grid-template-columns: 46px 1fr;
        gap: 12px;
        align-items: center;
      }

      .cp-trainer-card img,
      .cp-trainer-card > span {
        width: 46px;
        height: 46px;
        border-radius: 15px;
        object-fit: cover;
      }

      .cp-trainer-card > span {
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-weight: 950;
      }

      .cp-trainer-card small {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .8px;
      }

      .cp-trainer-card strong {
        display: block;
        color: var(--text-strong);
        font-size: 13px;
      }

      .cp-trainer-card em {
        display: block;
        color: var(--muted);
        font-size: 11px;
        font-style: normal;
        text-transform: capitalize;
        margin-top: 2px;
      }

      .cp-enroll-form-shell {
        padding-top: 26px;
        scroll-margin-top: 96px;
      }

      .cp-dynamic-enroll-form {
        max-width: 780px;
        margin: 0 auto;
        padding: clamp(22px, 3vw, 32px);
      }

      .cp-dynamic-form-head {
        grid-column: 1 / -1;
        margin-bottom: 4px;
      }

      .cp-dynamic-form-head h3 {
        margin: 11px 0 5px;
        color: var(--text-strong);
        font-size: 24px;
      }

      .cp-dynamic-form-head p {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
      }

      .cp-login-hint {
        grid-column: 1 / -1;
        border-radius: 16px;
        background: rgba(255,138,61,.14);
        border: 1px solid rgba(255,138,61,.24);
        color: var(--forest-800);
        padding: 12px 14px;
        font-size: 13px;
        font-weight: 800;
      }

      .cp-login-hint button {
        border: 0;
        background: transparent;
        color: var(--text-primary);
        font-weight: 950;
        cursor: pointer;
        padding: 0;
      }

      .cp-field-error {
        color: #a33d2d !important;
        font-weight: 850;
      }

      .cp-password-strength {
        display: inline-flex;
        width: max-content;
        border-radius: 999px;
        padding: 5px 9px;
        background: rgba(176, 105, 35, .09);
        color: #9a5b20 !important;
        border: 1px solid rgba(176, 105, 35, .16);
        font-size: 11px !important;
        font-weight: 850 !important;
      }

      .cp-password-strength.strong {
        background: rgba(255,138,61,.16);
        color: var(--forest-800) !important;
        border-color: rgba(255,138,61,.24);
      }

      .cp-radio-list {
        display: grid;
        gap: 8px;
      }

      .cp-radio-list label,
      .cp-checkbox-line {
        display: flex;
        align-items: center;
        gap: 9px;
        border: 1px solid var(--line);
        border-radius: 15px;
        background: color-mix(in srgb, var(--surface-1) 72%, transparent);
        padding: 11px 12px;
        color: var(--text-primary);
        font-size: 13px;
        font-weight: 800;
      }

      .cp-radio-list input,
      .cp-checkbox-line input {
        accent-color: var(--forest-800);
      }

      .cp-my-class-grid .cp-class-card {
        display: flex;
        flex-direction: column;
      }

      .cp-my-class-card {
        min-height: 100%;
        padding-top: 22px;
      }

      .cp-my-class-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: auto;
      }

      .cp-small-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        padding: 10px 14px;
        font-size: 12px;
      }

      .cp-my-class-actions .cp-small-link {
        flex: 1 1 110px;
      }

      .cp-my-class-card:focus-visible,
      .cp-class-card[role="button"]:focus-visible {
        outline: 3px solid rgba(255,138,61,.42);
        outline-offset: 4px;
      }

      .cp-inquiry-overlay {
        position: fixed;
        inset: 0;
        z-index: 240;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
        background: rgba(17,17,17,.42);
        backdrop-filter: blur(10px) saturate(120%);
      }

      .cp-inquiry-card {
        position: relative;
        width: min(590px, calc(100vw - 28px));
        border-radius: 32px;
        background: linear-gradient(145deg, color-mix(in srgb, var(--surface-1) 98%, transparent), color-mix(in srgb, var(--accent-subtle) 96%, transparent));
        border: 1px solid color-mix(in srgb, var(--surface-1) 44%, transparent);
        box-shadow: var(--shadow-lg);
        padding: 28px;
        overflow: hidden;
      }

      .cp-inquiry-card:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 8% 0%, rgba(255,138,61,.26), transparent 34%),
          radial-gradient(circle at 100% 100%, rgba(255,106,0,.10), transparent 32%);
      }

      .cp-inquiry-close {
        position: absolute;
        right: 16px;
        top: 16px;
        z-index: 3;
        width: 38px;
        height: 38px;
        border-radius: 999px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 90%, transparent);
        color: var(--forest-800);
        font-size: 24px;
        font-weight: 950;
        line-height: 1;
        cursor: pointer;
        transition: .18s var(--ease);
      }

      .cp-inquiry-close:hover {
        transform: rotate(90deg) scale(1.04);
        color: var(--ivory);
        background: var(--forest-800);
      }

      .cp-inquiry-copy,
      .cp-inquiry-form {
        position: relative;
        z-index: 2;
      }

      .cp-inquiry-copy {
        text-align: center;
        padding: 4px 44px 18px;
      }

      .cp-inquiry-copy h2 {
        margin: 13px 0 8px;
        color: var(--text-strong);
        font-size: 31px;
        line-height: 1.05;
        letter-spacing: -1px;
      }

      .cp-inquiry-copy p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.6;
      }

      .cp-inquiry-form {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-inquiry-form label {
        display: grid;
        gap: 7px;
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 900;
      }

      .cp-inquiry-form label.full,
      .cp-inquiry-error,
      .cp-inquiry-actions {
        grid-column: 1 / -1;
      }

      .cp-inquiry-error {
        margin: 0;
        border-radius: 15px;
        background: rgba(194,65,12,.07);
        color: #a33d2d;
        border: 1px solid rgba(194,65,12,.12);
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-inquiry-actions {
        display: flex;
        gap: 10px;
        align-items: center;
        justify-content: center;
        padding-top: 2px;
      }

      .cp-inquiry-actions .cp-btn {
        padding: 12px 22px;
        font-size: 12px;
        min-width: 116px;
      }

      .cp-click-layer {
        position: fixed;
        inset: 0;
        z-index: 99999;
        pointer-events: none;
        overflow: hidden;
        contain: layout paint;
      }

      .cp-cursor-glow {
        position: absolute;
        left: 0;
        top: 0;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(255,138,61,.45), rgba(255,106,0,.14) 46%, transparent 72%);
        opacity: 0;
        transform: translate3d(-80px,-80px,0) translate(-50%, -50%);
        transition: opacity .18s ease;
        will-change: transform, opacity;
      }

      .cp-click-burst {
        position: absolute;
        left: var(--x);
        top: var(--y);
        width: 0;
        height: 0;
      }

      .cp-click-ring {
        position: absolute;
        left: 0;
        top: 0;
        width: 14px;
        height: 14px;
        border-radius: 999px;
        border: 2px solid rgba(255,106,0,.45);
        transform: translate(-50%, -50%) scale(.2);
        animation: cpClickRing .54s ease-out forwards;
      }

      .cp-click-dot {
        position: absolute;
        left: 0;
        top: 0;
        width: var(--size);
        height: var(--size);
        border-radius: 999px;
        background: var(--color);
        animation: cpClickDot .62s var(--ease) forwards;
      }

      @keyframes cpClickRing {
        to {
          opacity: 0;
          transform: translate(-50%, -50%) scale(3.6);
        }
      }

      @keyframes cpClickDot {
        0% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(.8);
        }
        100% {
          opacity: 0;
          transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.1);
        }
      }
              .cp-detail-hero {
        position: relative;
        overflow: hidden;
        border-radius: 38px;
        padding: clamp(28px, 5vw, 54px);
        margin-bottom: 24px;
        color: var(--ivory);
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.34) 36%, color-mix(in srgb, var(--surface-1) 16%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px, rgba(17,17,17,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-detail-hero:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.34), transparent 32%),
          radial-gradient(circle at 86% 88%, color-mix(in srgb, var(--surface-1) 16%, transparent), transparent 30%);
        pointer-events: none;
      }

      .cp-detail-hero > * {
        position: relative;
        z-index: 1;
      }

      .cp-detail-hero .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 16%, transparent);
      }

      .cp-detail-hero .cp-section-title {
        color: var(--ivory);
        max-width: 880px;
        margin-bottom: 18px;
      }

      .cp-detail-hero p {
        max-width: 720px;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
        font-size: 16px;
        line-height: 1.8;
      }

      .cp-detail-hero-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 24px;
      }

      .cp-detail-hero-meta span {
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 16%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        color: color-mix(in srgb, var(--surface-1) 86%, transparent);
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-detail-main-card.is-premium {
        overflow: hidden;
      }

      .cp-detail-main-card.is-premium:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(255,138,61,.18), transparent 32%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 76%, transparent), color-mix(in srgb, var(--accent-subtle) 28%, transparent));
        pointer-events: none;
      }

      .cp-detail-main-card.is-premium > * {
        position: relative;
        z-index: 1;
      }

      .cp-detail-side-card.is-premium {
        overflow: hidden;
      }

      .cp-detail-side-card.is-premium:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 32%, rgba(255,138,61,.18) 38%, transparent 48%),
          radial-gradient(circle at 100% 0%, rgba(255,138,61,.20), transparent 32%);
        pointer-events: none;
      }

      .cp-detail-side-card.is-premium > * {
        position: relative;
        z-index: 1;
      }

      .cp-career-hero {
        position: relative;
        overflow: hidden;
        border-radius: 38px;
        padding: clamp(28px, 5vw, 54px);
        margin-bottom: 24px;
        color: var(--ivory);
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.34) 36%, color-mix(in srgb, var(--surface-1) 16%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px, rgba(17,17,17,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-career-hero:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 16% 0%, rgba(255,138,61,.34), transparent 32%),
          radial-gradient(circle at 90% 90%, color-mix(in srgb, var(--surface-1) 16%, transparent), transparent 30%);
        pointer-events: none;
      }

      .cp-career-hero > * {
        position: relative;
        z-index: 1;
      }

      .cp-career-hero .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 16%, transparent);
      }

      .cp-career-hero h1 {
        margin: 16px 0 12px;
        max-width: 780px;
        color: var(--ivory);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(42px, 5vw, 68px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-career-hero p {
        max-width: 680px;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
        font-size: 16px;
        line-height: 1.8;
      }

      .cp-career-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 24px;
      }

      .cp-career-badges span {
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 16%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        color: color-mix(in srgb, var(--surface-1) 86%, transparent);
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-career-card.is-premium {
        overflow: hidden;
      }

      .cp-career-card.is-premium:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(255,138,61,.20), transparent 32%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 80%, transparent), color-mix(in srgb, var(--accent-subtle) 34%, transparent));
        pointer-events: none;
      }

      .cp-career-card.is-premium > * {
        position: relative;
        z-index: 1;
      }

      .cp-inquiry-card.is-premium {
        width: min(620px, calc(100vw - 28px));
      }

      .cp-inquiry-card.is-premium:after {
        content: "";
        position: absolute;
        left: 28px;
        right: 28px;
        top: 0;
        height: 4px;
        border-radius: 0 0 999px 999px;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }
              .cp-page-transition {
        min-height: calc(100vh - 154px);
      }

      .cp-auth-split {
        display: grid;
        grid-template-columns: minmax(280px, 0.85fr) minmax(320px, 1fr);
        gap: 22px;
        align-items: stretch;
      }

      .cp-auth-visual {
        position: relative;
        overflow: hidden;
        min-height: 520px;
        border-radius: 34px;
        padding: 30px;
        color: var(--ivory);
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.32) 36%, color-mix(in srgb, var(--surface-1) 14%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px, rgba(17,17,17,.18) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .cp-auth-visual:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 20% 0%, rgba(255,138,61,.35), transparent 32%),
          radial-gradient(circle at 90% 90%, color-mix(in srgb, var(--surface-1) 16%, transparent), transparent 30%);
        pointer-events: none;
      }

      .cp-auth-visual > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-visual h2 {
        max-width: 360px;
        margin: 14px 0 12px;
        color: var(--ivory);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(34px, 4vw, 50px);
        line-height: 1.02;
        letter-spacing: -1.6px;
      }

      .cp-auth-visual p {
        max-width: 390px;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
        line-height: 1.75;
        font-size: 14px;
      }

      .cp-auth-visual-list {
        display: grid;
        gap: 10px;
        margin-top: 28px;
      }

      .cp-auth-visual-list span {
        display: flex;
        align-items: center;
        gap: 10px;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 14%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        padding: 9px 12px;
        color: color-mix(in srgb, var(--surface-1) 86%, transparent);
        font-size: 12px;
        font-weight: 850;
      }

      .cp-auth-visual-card {
        border-radius: 24px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 16%, transparent);
        background: color-mix(in srgb, var(--surface-1) 10%, transparent);
        padding: 18px;
        backdrop-filter: blur(18px);
      }

      .cp-auth-visual-card small {
        display: block;
        color: color-mix(in srgb, var(--surface-1) 58%, transparent);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 8px;
      }

      .cp-auth-visual-card strong {
        display: block;
        color: var(--ivory);
        font-size: 18px;
        line-height: 1.35;
      }

      .cp-lift-card {
        align-self: center;
      }

      .cp-portal-summary {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
        margin: 0 0 24px;
      }

      .cp-portal-card {
        border-radius: 24px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        box-shadow: var(--shadow-sm);
        padding: 20px;
      }

      .cp-portal-card small {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: .9px;
        margin-bottom: 9px;
      }

      .cp-portal-card strong {
        display: block;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: 28px;
        line-height: 1;
      }

      .cp-portal-card span {
        display: block;
        margin-top: 7px;
        color: var(--muted);
        font-size: 12px;
        font-weight: 750;
      }

      .cp-my-classes-head {
        display: flex;
        justify-content: space-between;
        gap: 18px;
        align-items: flex-end;
        margin-bottom: 22px;
      }

      .cp-my-classes-head .cp-section-title {
        margin-bottom: 0;
      }

      .cp-class-meta-label {
        display: inline-flex;
        width: fit-content;
        margin-bottom: 12px;
        color: var(--forest-800);
        background: rgba(255,138,61,.16);
        border: 1px solid rgba(255,138,61,.26);
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 950;
        text-transform: capitalize;
      }

      .cp-auth-page .cp-form-card {
        min-height: auto;
      }

      @media (max-width: 980px) {
        .cp-auth-split,
        .cp-portal-summary {
          grid-template-columns: 1fr;
        }

        .cp-auth-visual {
          min-height: 390px;
        }

        .cp-my-classes-head {
          align-items: flex-start;
          flex-direction: column;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-visual {
          min-height: 340px;
          padding: 24px;
          border-radius: 28px;
        }

        .cp-auth-visual h2 {
          font-size: 34px;
        }
      }

            .cp-premium-loader {
        overflow: hidden;
      }

      .cp-premium-loader:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(255,138,61,.20) 40%, transparent 52%),
          radial-gradient(circle at 0 0, rgba(255,138,61,.20), transparent 32%);
        pointer-events: none;
      }

      .cp-premium-loader > * {
        position: relative;
        z-index: 1;
      }

      .cp-loader-mark {
        width: 54px;
        height: 54px;
        margin: 0 auto 14px;
        border-radius: 18px;
        display: grid;
        place-items: center;
        background: rgba(255,106,0,.08);
        border: 1px solid rgba(255,106,0,.12);
      }

      .cp-loader-block p {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-empty-block {
        overflow: hidden;
      }

      .cp-empty-block:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 50% 0, rgba(255,138,61,.20), transparent 34%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 78%, transparent), color-mix(in srgb, var(--accent-subtle) 28%, transparent));
        pointer-events: none;
      }

      .cp-empty-block > * {
        position: relative;
        z-index: 1;
      }

      .cp-empty-icon {
        width: 56px;
        height: 56px;
        margin: 0 auto 16px;
        border-radius: 20px;
        background:
          linear-gradient(128deg, transparent 0 32%, rgba(255,138,61,.34) 40%, transparent 54%),
          var(--forest-800);
        box-shadow: var(--shadow-sm);
      }

      .cp-field-error {
        display: inline-flex;
        width: fit-content;
        margin-top: 1px;
        border-radius: 999px;
        background: rgba(194,65,12,.07);
        border: 1px solid rgba(194,65,12,.12);
        color: #a33d2d !important;
        padding: 5px 9px;
        font-size: 11px !important;
        font-weight: 850;
      }

      .cp-enrollment-card {
        overflow: hidden;
      }

      .cp-enrollment-card:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(255,138,61,.22), transparent 32%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 86%, transparent), color-mix(in srgb, var(--accent-subtle) 32%, transparent));
        pointer-events: none;
      }

      .cp-enrollment-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-enrollment-intro {
        display: grid;
        gap: 8px;
        margin-bottom: 4px;
      }

      .cp-enrollment-intro h3 {
        margin: 0;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(28px, 3vw, 38px);
        line-height: 1.06;
        letter-spacing: -1px;
      }

      .cp-enrollment-intro p {
        margin: 0;
        max-width: 660px;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.75;
      }

      .cp-field-shell {
        position: relative;
        border: 1px solid rgba(255,106,0,.10);
        background: color-mix(in srgb, var(--surface-1) 54%, transparent);
        border-radius: 20px;
        padding: 14px;
        transition:
          border-color .18s ease,
          box-shadow .18s ease,
          background .18s ease,
          transform .18s ease;
      }

      .cp-field-shell:focus-within {
        border-color: rgba(255,106,0,.32);
        background: color-mix(in srgb, var(--surface-1) 82%, transparent);
        box-shadow: 0 12px 28px rgba(17,17,17,.07);
        transform: translateY(-1px);
      }

      .cp-field-shell .cp-input {
        background: color-mix(in srgb, var(--surface-1) 92%, transparent);
      }

      .cp-required-star {
        color: #a33d2d;
        margin-left: 2px;
      }

      .cp-password-note {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        color: var(--muted);
        font-size: 11px;
        font-weight: 750;
      }

      .cp-submit-wide {
        width: 100%;
        min-height: 52px;
      }

      .cp-form-divider {
        grid-column: 1 / -1;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,106,0,.14), transparent);
        margin: 2px 0;
      }

      .cp-select-multiple-hint {
        display: block;
        color: var(--muted);
        font-size: 11px;
        font-weight: 750;
        margin-top: 4px;
      }


            .cp-auth-page {
        padding: 0;
        min-height: calc(100vh - 78px);
        display: grid;
        align-items: stretch;
      }

      .cp-auth-shell-full {
        width: min(1280px, calc(100% - 34px));
        min-height: calc(100vh - 120px);
        margin: 26px auto;
        display: grid;
      }

      .cp-auth-stage {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 18px;
        min-height: 720px;
        border-radius: 42px;
        overflow: hidden;
        isolation: isolate;
      }

      .cp-auth-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,138,61,.20) 36%,
            color-mix(in srgb, var(--surface-1) 16%, transparent) 41%,
            transparent 52%
          ),
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.22), transparent 32%),
          color-mix(in srgb, var(--surface-1) 38%, transparent);
        border: 1px solid rgba(255,106,0,.10);
        box-shadow: var(--shadow-lg);
        pointer-events: none;
        z-index: -1;
      }

      .cp-auth-visual {
        position: relative;
        min-height: 100%;
        border-radius: 38px;
        padding: clamp(28px, 4vw, 52px);
        color: var(--ivory);
        overflow: hidden;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,138,61,.34) 36%,
            color-mix(in srgb, var(--surface-1) 16%, transparent) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px,
            rgba(17,17,17,.18) 2px 3px,
            transparent 3px 15px
          ),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        order: 1;
      }

      .cp-auth-stage.is-register .cp-auth-visual {
        order: 2;
      }

      .cp-auth-visual::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 14% 0%, rgba(255,138,61,.36), transparent 32%),
          radial-gradient(circle at 86% 86%, color-mix(in srgb, var(--surface-1) 18%, transparent), transparent 30%);
        pointer-events: none;
      }

      .cp-auth-visual > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-visual h2 {
        margin: 18px 0 14px;
        max-width: 500px;
        color: var(--ivory);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(44px, 5vw, 76px);
        line-height: .96;
        letter-spacing: -2.6px;
      }

      .cp-auth-visual p {
        max-width: 480px;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
        font-size: 15px;
        line-height: 1.85;
      }

      .cp-auth-visual .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 16%, transparent);
      }

      .cp-auth-visual-list {
        display: grid;
        gap: 10px;
        margin-top: 30px;
      }

      .cp-auth-visual-list span {
        display: flex;
        align-items: center;
        gap: 10px;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 14%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        color: color-mix(in srgb, var(--surface-1) 86%, transparent);
        padding: 9px 13px;
        font-size: 12px;
        font-weight: 850;
        backdrop-filter: blur(16px);
      }

      .cp-auth-visual-card {
        width: min(100%, 430px);
        border-radius: 28px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        background: color-mix(in srgb, var(--surface-1) 10%, transparent);
        backdrop-filter: blur(20px);
        padding: 20px;
        box-shadow: 0 22px 60px rgba(0,0,0,.14);
      }

      .cp-auth-visual-card small {
        display: block;
        color: color-mix(in srgb, var(--surface-1) 56%, transparent);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 8px;
      }

      .cp-auth-visual-card strong {
        display: block;
        color: var(--ivory);
        font-size: 20px;
        line-height: 1.35;
      }

      .cp-auth-form-pane {
        position: relative;
        order: 2;
        min-height: 100%;
        border-radius: 38px;
        display: grid;
        place-items: center;
        padding: clamp(22px, 3vw, 42px);
        background: color-mix(in srgb, var(--surface-1) 36%, transparent);
        border: 1px solid color-mix(in srgb, var(--surface-1) 54%, transparent);
        backdrop-filter: blur(24px) saturate(125%);
        overflow: hidden;
      }

      .cp-auth-stage.is-register .cp-auth-form-pane {
        order: 1;
      }

      .cp-auth-form-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 0 0, rgba(255,138,61,.24), transparent 32%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 78%, transparent), color-mix(in srgb, var(--accent-subtle) 34%, transparent));
        pointer-events: none;
      }

      .cp-auth-glass-card {
        position: relative;
        z-index: 1;
        width: min(100%, 560px);
        border-radius: 34px;
        border: 1px solid rgba(255,106,0,.13);
        background: color-mix(in srgb, var(--surface-1) 74%, transparent);
        box-shadow: var(--shadow-lg);
        backdrop-filter: blur(24px);
        padding: clamp(24px, 3vw, 36px);
        overflow: hidden;
      }

      .cp-auth-glass-card::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(255,138,61,.18) 40%, transparent 52%),
          radial-gradient(circle at 100% 0, rgba(255,138,61,.18), transparent 30%);
        pointer-events: none;
      }

      .cp-auth-glass-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-tabs {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 6px;
        margin-bottom: 22px;
        padding: 6px;
        border-radius: 999px;
        background: rgba(255,106,0,.07);
        border: 1px solid rgba(255,106,0,.10);
      }

      .cp-auth-tab {
        position: relative;
        border: 0;
        background: transparent;
        color: var(--muted);
        border-radius: 999px;
        padding: 11px 14px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 900;
        overflow: hidden;
      }

      .cp-auth-tab.is-active {
        color: var(--ivory);
      }

      .cp-auth-tab-bg {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--forest-800);
        box-shadow: 0 14px 30px rgba(255,106,0,.20);
        z-index: -1;
      }

      .cp-auth-form-title {
        margin-bottom: 22px;
      }

      .cp-auth-form-title h1 {
        margin: 13px 0 8px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(34px, 4vw, 50px);
        line-height: 1;
        letter-spacing: -1.7px;
      }

      .cp-auth-form-title p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.7;
      }

      .cp-auth-form-scroll {
        max-height: calc(100vh - 280px);
        overflow: auto;
        padding-right: 3px;
      }

      .cp-auth-form-scroll::-webkit-scrollbar {
        width: 6px;
      }

      .cp-auth-form-scroll::-webkit-scrollbar-thumb {
        background: rgba(255,106,0,.18);
        border-radius: 999px;
      }

      .cp-auth-switch-line {
        margin: 18px 0 0;
        color: var(--muted);
        font-size: 13px;
        text-align: center;
      }

      .cp-auth-switch-line button {
        border: 0;
        background: transparent;
        color: var(--forest-800);
        cursor: pointer;
        font-weight: 950;
        padding: 0 2px;
      }

      @media (max-width: 980px) {
        .cp-auth-shell-full {
          min-height: auto;
          margin: 18px auto;
        }

        .cp-auth-stage {
          grid-template-columns: 1fr;
          min-height: auto;
        }

        .cp-auth-visual,
        .cp-auth-stage.is-register .cp-auth-visual,
        .cp-auth-form-pane,
        .cp-auth-stage.is-register .cp-auth-form-pane {
          order: initial;
        }

        .cp-auth-visual {
          min-height: 420px;
        }

        .cp-auth-form-scroll {
          max-height: none;
          overflow: visible;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-shell-full {
          width: min(100% - 24px, 1280px);
        }

        .cp-auth-stage {
          gap: 12px;
          border-radius: 30px;
        }

        .cp-auth-visual,
        .cp-auth-form-pane,
        .cp-auth-glass-card {
          border-radius: 28px;
        }

        .cp-auth-visual {
          min-height: 360px;
          padding: 24px;
        }

        .cp-auth-visual h2 {
          font-size: 40px;
          letter-spacing: -1.8px;
        }

        .cp-auth-form-pane {
          padding: 14px;
        }

        .cp-auth-glass-card {
          padding: 22px;
        }
      }

            /* FULLSCREEN GLASS AUTH OVERRIDE */
      .cp-auth-page {
        padding: 0 !important;
        min-height: calc(100vh - 78px) !important;
        display: block !important;
        background:
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.24), transparent 34%),
          radial-gradient(circle at 92% 8%, rgba(255,106,0,.12), transparent 32%),
          linear-gradient(135deg, color-mix(in srgb, var(--page-bg) 94%, transparent), color-mix(in srgb, var(--surface-1) 86%, transparent));
      }

      .cp-auth-shell-full {
        width: 100% !important;
        min-height: calc(100vh - 78px) !important;
        margin: 0 !important;
        display: grid !important;
      }

      .cp-auth-stage {
        position: relative !important;
        display: grid !important;
        grid-template-columns: 1fr 1fr !important;
        gap: 0 !important;
        min-height: calc(100vh - 78px) !important;
        border-radius: 0 !important;
        overflow: hidden !important;
        isolation: isolate !important;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,138,61,.22) 36%,
            color-mix(in srgb, var(--surface-1) 18%, transparent) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--surface-1) 8%, transparent) 0 2px,
            rgba(17,17,17,.08) 2px 3px,
            transparent 3px 16px
          ),
          linear-gradient(135deg, var(--page-bg), var(--surface-1));
      }

      .cp-auth-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -2;
        background:
          radial-gradient(circle at 20% 10%, rgba(255,138,61,.28), transparent 34%),
          radial-gradient(circle at 88% 80%, rgba(255,106,0,.14), transparent 30%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 58%, transparent), color-mix(in srgb, var(--accent-subtle) 36%, transparent));
        pointer-events: none;
      }

      .cp-auth-visual {
        position: relative !important;
        order: 1 !important;
        min-height: calc(100vh - 78px) !important;
        border-radius: 0 !important;
        padding: clamp(34px, 5vw, 74px) !important;
        color: var(--ivory) !important;
        overflow: hidden !important;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,138,61,.36) 36%,
            color-mix(in srgb, var(--surface-1) 18%, transparent) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px,
            rgba(17,17,17,.20) 2px 3px,
            transparent 3px 15px
          ),
          linear-gradient(135deg, var(--forest-950), var(--forest-800)) !important;
        box-shadow: none !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: space-between !important;
      }

      .cp-auth-stage.is-register .cp-auth-visual {
        order: 2 !important;
      }

      .cp-auth-visual::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 15% 0%, rgba(255,138,61,.42), transparent 34%),
          radial-gradient(circle at 85% 84%, color-mix(in srgb, var(--surface-1) 20%, transparent), transparent 34%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 4%, transparent), transparent);
        pointer-events: none;
      }

      .cp-auth-visual::after {
        content: "";
        position: absolute;
        inset: 20px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 12%, transparent);
        pointer-events: none;
      }

      .cp-auth-visual > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-visual h2 {
        margin: 20px 0 16px !important;
        max-width: 560px !important;
        color: var(--ivory) !important;
        font-family: "Poppins", Inter, system-ui, sans-serif !important;
        font-size: clamp(50px, 5.6vw, 88px) !important;
        line-height: .94 !important;
        letter-spacing: -3px !important;
      }

      .cp-auth-visual p {
        max-width: 500px !important;
        margin: 0 !important;
        color: color-mix(in srgb, var(--surface-1) 72%, transparent) !important;
        font-size: 16px !important;
        line-height: 1.85 !important;
      }

      .cp-auth-visual .cp-section-label {
        color: var(--sage-300) !important;
        background: color-mix(in srgb, var(--surface-1) 8%, transparent) !important;
        border-color: color-mix(in srgb, var(--surface-1) 16%, transparent) !important;
      }

      .cp-auth-visual-list {
        display: grid !important;
        gap: 10px !important;
        margin-top: 34px !important;
      }

      .cp-auth-visual-list span {
        display: flex !important;
        align-items: center !important;
        width: fit-content !important;
        border-radius: 999px !important;
        border: 1px solid color-mix(in srgb, var(--surface-1) 14%, transparent) !important;
        background: color-mix(in srgb, var(--surface-1) 8%, transparent) !important;
        color: color-mix(in srgb, var(--surface-1) 88%, transparent) !important;
        padding: 10px 14px !important;
        font-size: 12px !important;
        font-weight: 850 !important;
        backdrop-filter: blur(18px) !important;
      }

      .cp-auth-visual-card {
        width: min(100%, 460px) !important;
        border-radius: 30px !important;
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent) !important;
        background: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        backdrop-filter: blur(24px) saturate(130%) !important;
        padding: 22px !important;
        box-shadow: 0 28px 80px rgba(0,0,0,.16) !important;
      }

      .cp-auth-visual-card small {
        display: block !important;
        color: color-mix(in srgb, var(--surface-1) 58%, transparent) !important;
        font-size: 10px !important;
        font-weight: 950 !important;
        text-transform: uppercase !important;
        letter-spacing: 1px !important;
        margin-bottom: 9px !important;
      }

      .cp-auth-visual-card strong {
        display: block !important;
        color: var(--ivory) !important;
        font-size: 21px !important;
        line-height: 1.35 !important;
      }

      .cp-auth-form-pane {
        position: relative !important;
        order: 2 !important;
        min-height: calc(100vh - 78px) !important;
        border-radius: 0 !important;
        display: grid !important;
        place-items: center !important;
        padding: clamp(24px, 4vw, 64px) !important;
        overflow: hidden !important;
        background:
          radial-gradient(circle at 20% 0%, rgba(255,138,61,.26), transparent 34%),
          radial-gradient(circle at 90% 90%, rgba(255,106,0,.10), transparent 32%),
          color-mix(in srgb, var(--surface-1) 26%, transparent) !important;
        border: 0 !important;
        backdrop-filter: blur(26px) saturate(130%) !important;
      }

      .cp-auth-stage.is-register .cp-auth-form-pane {
        order: 1 !important;
      }

      .cp-auth-form-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            rgba(255,138,61,.22) 36%,
            color-mix(in srgb, var(--surface-1) 22%, transparent) 41%,
            transparent 52%
          ),
          repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--surface-1) 18%, transparent) 0 2px,
            rgba(255,106,0,.06) 2px 3px,
            transparent 3px 15px
          );
        opacity: .78;
        pointer-events: none;
      }

      .cp-auth-form-pane::after {
        content: "";
        position: absolute;
        width: 460px;
        height: 460px;
        border-radius: 999px;
        right: -160px;
        bottom: -170px;
        background: radial-gradient(circle, rgba(255,138,61,.38), transparent 66%);
        pointer-events: none;
        filter: blur(2px);
      }

      .cp-auth-glass-card {
        position: relative !important;
        z-index: 1 !important;
        width: min(100%, 590px) !important;
        max-height: calc(100vh - 150px) !important;
        overflow: auto !important;
        border-radius: 38px !important;
        border: 1px solid color-mix(in srgb, var(--surface-1) 52%, transparent) !important;
        background:
          linear-gradient(
            145deg,
            color-mix(in srgb, var(--surface-1) 56%, transparent),
            color-mix(in srgb, var(--accent-subtle) 30%, transparent)
          ) !important;
        box-shadow:
          0 34px 110px rgba(17,17,17,.20),
          inset 0 1px 0 color-mix(in srgb, var(--surface-1) 76%, transparent),
          inset 0 -1px 0 rgba(255,106,0,.06) !important;
        backdrop-filter: blur(34px) saturate(150%) !important;
        -webkit-backdrop-filter: blur(34px) saturate(150%) !important;
        padding: clamp(26px, 3.4vw, 44px) !important;
      }

      .cp-auth-glass-card::-webkit-scrollbar {
        width: 6px;
      }

      .cp-auth-glass-card::-webkit-scrollbar-thumb {
        background: rgba(255,106,0,.18);
        border-radius: 999px;
      }

      .cp-auth-glass-card::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 34%, color-mix(in srgb, var(--surface-1) 30%, transparent) 40%, transparent 52%),
          radial-gradient(circle at 0 0, rgba(255,138,61,.26), transparent 32%),
          radial-gradient(circle at 100% 100%, rgba(255,106,0,.08), transparent 34%);
        pointer-events: none;
      }

      .cp-auth-glass-card::after {
        content: "";
        position: absolute;
        inset: 1px;
        border-radius: inherit;
        border: 1px solid color-mix(in srgb, var(--surface-1) 35%, transparent);
        pointer-events: none;
      }

      .cp-auth-glass-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-auth-tabs {
        display: none !important;
      }

      .cp-auth-form-title {
        margin-bottom: 24px !important;
      }

      .cp-auth-form-title h1 {
        margin: 14px 0 9px !important;
        color: var(--text-strong) !important;
        font-family: "Poppins", Inter, system-ui, sans-serif !important;
        font-size: clamp(38px, 4vw, 56px) !important;
        line-height: .98 !important;
        letter-spacing: -1.8px !important;
      }

      .cp-auth-form-title p {
        margin: 0 !important;
        color: var(--muted) !important;
        font-size: 14px !important;
        line-height: 1.72 !important;
      }

      .cp-auth-glass-card .cp-field {
        padding: 13px !important;
        border-radius: 20px !important;
        border: 1px solid color-mix(in srgb, var(--surface-1) 40%, transparent) !important;
        background: color-mix(in srgb, var(--surface-1) 32%, transparent) !important;
        backdrop-filter: blur(18px) !important;
      }

      .cp-auth-glass-card .cp-field span {
        color: var(--text-primary) !important;
      }

      .cp-auth-glass-card .cp-input {
        background: color-mix(in srgb, var(--surface-1) 50%, transparent) !important;
        border-color: rgba(255,106,0,.12) !important;
        box-shadow:
          inset 0 1px 0 color-mix(in srgb, var(--surface-1) 56%, transparent),
          0 8px 20px rgba(17,17,17,.04) !important;
      }

      .cp-auth-glass-card .cp-input:focus {
        background: color-mix(in srgb, var(--surface-1) 78%, transparent) !important;
        border-color: rgba(255,106,0,.42) !important;
        box-shadow:
          0 0 0 4px rgba(255,138,61,.18),
          0 16px 36px rgba(17,17,17,.08) !important;
      }

      .cp-auth-form-scroll {
        max-height: none !important;
        overflow: visible !important;
        padding-right: 0 !important;
      }

      .cp-auth-switch-line {
        margin: 20px 0 0 !important;
        color: var(--muted) !important;
        font-size: 13px !important;
        text-align: center !important;
      }

      .cp-auth-switch-line button {
        border: 0 !important;
        background: transparent !important;
        color: var(--forest-800) !important;
        cursor: pointer !important;
        font-weight: 950 !important;
        padding: 0 2px !important;
      }

      .cp-auth-switch-line button:hover {
        text-decoration: underline !important;
      }

      @media (max-width: 980px) {
        .cp-auth-stage {
          grid-template-columns: 1fr !important;
          min-height: auto !important;
        }

        .cp-auth-visual,
        .cp-auth-stage.is-register .cp-auth-visual,
        .cp-auth-form-pane,
        .cp-auth-stage.is-register .cp-auth-form-pane {
          order: initial !important;
        }

        .cp-auth-visual {
          min-height: 430px !important;
        }

        .cp-auth-form-pane {
          min-height: auto !important;
        }

        .cp-auth-glass-card {
          max-height: none !important;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-visual {
          min-height: 360px !important;
          padding: 26px !important;
        }

        .cp-auth-visual h2 {
          font-size: 42px !important;
          letter-spacing: -1.8px !important;
        }

        .cp-auth-form-pane {
          padding: 18px !important;
        }

        .cp-auth-glass-card {
          border-radius: 30px !important;
          padding: 22px !important;
        }

        .cp-auth-form-title h1 {
          font-size: 38px !important;
        }
      }



      @media (max-width: 980px) {
        .cp-hero-grid,
        .cp-detail-layout,
        .cp-class-grid,
        .cp-testimonial-grid,
        .cp-learning-grid {
          grid-template-columns: 1fr;
        }

        .cp-dashboard-visual {
          min-height: 470px;
        }

        .cp-stats-grid,
        .cp-problem-grid,
        .cp-step-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .cp-detail-side-card {
          position: static;
        }

        .cp-nav {
          flex-wrap: wrap;
        }

        .cp-nav-links {
          order: 3;
          width: 100%;
          justify-content: center;
        }
      }

      @media (max-width: 640px) {
        .cp-container {
          width: min(100% - 28px, 1160px);
        }

        .cp-nav {
          align-items: flex-start;
        }

        .cp-nav-links {
          justify-content: flex-start;
          overflow-x: auto;
          padding-bottom: 2px;
        }

        .cp-nav-actions {
          flex-direction: column;
          align-items: stretch;
          width: 100%;
        }

        .cp-nav-primary,
        .cp-nav-secondary,
        .cp-account-trigger {
          width: 100%;
          justify-content: center;
        }

        .cp-account {
          width: 100%;
        }

        .cp-account-menu {
          left: 0;
          right: auto;
          width: 100%;
        }

        .cp-hero-copy h1 {
          font-size: clamp(42px, 14vw, 60px);
          letter-spacing: -2.4px;
        }

        .cp-hero-copy p {
          font-size: 16px;
        }

        .cp-ribbed-frame {
          min-height: 430px;
        }

        .cp-dashboard-visual {
          min-height: 430px;
        }

        .cp-dashboard-main {
          padding: 22px;
        }

        .cp-dashboard-main h3 {
          font-size: 27px;
        }

        .cp-floating-card {
          position: relative;
          left: auto;
          right: auto;
          top: auto;
          bottom: auto;
          margin-top: -22px;
          width: min(100%, 270px);
        }

        .cp-floating-card-two {
          justify-self: end;
        }

        .cp-stats-grid,
        .cp-problem-grid,
        .cp-step-grid,
        .cp-detail-stat-grid,
        .cp-detail-topic-list,
        .cp-response-grid,
        .cp-enrolled-box,
        .cp-form-grid,
        .cp-upload-grid,
        .cp-inquiry-form {
          grid-template-columns: 1fr;
        }

        .cp-section-head {
          align-items: flex-start;
          flex-direction: column;
        }

        .cp-detail-head {
          grid-template-columns: 1fr;
          padding: 23px 23px 14px;
        }

        .cp-detail-meta-box {
          align-items: flex-start;
        }

        .cp-topic-grid {
          grid-template-columns: 1fr;
        }

        .cp-detail-inner,
        .cp-detail-card.open .cp-detail-inner {
          padding-left: 23px;
          padding-right: 23px;
        }

        .cp-share-icon-btn {
          right: 14px;
          top: 14px;
          width: 38px;
          height: 38px;
        }

        .cp-detail-main-card {
          padding-top: 60px;
        }

        .cp-footer {
          flex-direction: column;
        }

        .cp-inquiry-card {
          padding: 20px;
          border-radius: 24px;
        }

        .cp-inquiry-copy {
          padding: 4px 38px 16px;
        }

        .cp-inquiry-copy h2 {
          font-size: 25px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *,
        *:before,
        *:after {
          animation-duration: .001ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
          transition-duration: .001ms !important;
        }

        .cp-click-layer {
          display: none !important;
        }
      }
              /* IMAGE GLASSMORPHISM AUTH PAGE - NO GLITCH */
      .cp-auth-page {
        position: fixed !important;
        inset: 0 !important;
        z-index: 500 !important;
        min-height: 100vh !important;
        padding: 0 !important;
        display: block !important;
        overflow: hidden !important;
        background: var(--brand-black) !important;
      }

      .cp-auth-shell-full {
        width: 100% !important;
        height: 100vh !important;
        min-height: 100vh !important;
        margin: 0 !important;
        display: block !important;
      }

      .cp-auth-photo-stage {
        --auth-bg-image: url("/bg.jpeg");
        position: relative;
        width: 100%;
        height: 100vh;
        overflow: hidden;
        isolation: isolate;
        background:
          linear-gradient(90deg, rgba(4, 14, 11, .50), rgba(13, 37, 31, .32)),
          var(--auth-bg-image),
          linear-gradient(135deg, var(--brand-black), var(--brand-orange));
        background-size: auto, cover, auto;
        background-position: center, center, center;
        background-repeat: no-repeat;
      }

      .cp-auth-photo-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          radial-gradient(circle at 18% 10%, rgba(255,138,61,.14), transparent 32%),
          radial-gradient(circle at 86% 84%, rgba(0,0,0,.32), transparent 38%),
          linear-gradient(90deg, rgba(0,0,0,.28), rgba(0,0,0,.08));
        pointer-events: none;
      }

      .cp-auth-photo-stage::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        background:
          repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--surface-1) 1.8%, transparent) 0 1px,
            transparent 1px 15px
          );
        pointer-events: none;
      }

      .cp-auth-image-side {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 50%;
        z-index: 2;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: clamp(28px, 5vw, 72px);
        color: var(--surface-1);
        pointer-events: none;
      }

      .cp-auth-photo-stage.is-login .cp-auth-image-side,
      .cp-auth-photo-stage.is-change-password .cp-auth-image-side {
        left: 0;
      }

      .cp-auth-photo-stage.is-register .cp-auth-image-side {
        right: 0;
        text-align: right;
        align-items: flex-end;
      }

      .cp-auth-brand-chip {
        width: fit-content;
        border-radius: 999px;
        padding: 8px 14px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        color: color-mix(in srgb, var(--surface-1) 82%, transparent);
        font-size: 11px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1.2px;
      }

      .cp-auth-image-side h2 {
        max-width: 520px;
        margin: 18px 0 12px;
        color: var(--surface-1);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(42px, 5vw, 74px);
        line-height: .96;
        letter-spacing: -2.5px;
      }

      .cp-auth-image-side p {
        max-width: 470px;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 70%, transparent);
        font-size: 15px;
        line-height: 1.8;
      }

      .cp-auth-glass-pane {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 50%;
        z-index: 5;
        display: grid;
        place-items: center;
        padding: clamp(24px, 4vw, 70px);
        background:
          linear-gradient(
            145deg,
            rgba(14, 36, 30, .50),
            rgba(255,106,0,.24)
          );
        border-left: 1px solid color-mix(in srgb, var(--surface-1) 10%, transparent);
        border-right: 1px solid color-mix(in srgb, var(--surface-1) 10%, transparent);
        box-shadow:
          0 0 70px rgba(0,0,0,.20),
          inset 1px 0 0 color-mix(in srgb, var(--surface-1) 8%, transparent),
          inset -1px 0 0 color-mix(in srgb, var(--surface-1) 6%, transparent);
        transition: transform .54s cubic-bezier(.16, 1, .3, 1);
        will-change: transform;
        backface-visibility: hidden;
        transform: translate3d(0, 0, 0);
        contain: layout paint;
      }

      .cp-auth-glass-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            color-mix(in srgb, var(--surface-1) 10%, transparent) 36%,
            rgba(255,138,61,.08) 42%,
            transparent 54%
          ),
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.16), transparent 34%),
          radial-gradient(circle at 88% 100%, rgba(0,0,0,.24), transparent 36%);
        pointer-events: none;
      }

      .cp-auth-form-box {
        position: relative;
        z-index: 2;
        width: min(430px, 100%);
        max-height: calc(100vh - 110px);
        overflow: auto;
        color: var(--surface-1);
        padding: clamp(20px, 2.8vw, 30px);
        border: 0;
        background: transparent;
        box-shadow: none;
        transition:
          opacity .16s ease,
          transform .16s ease;
      }

      .cp-auth-form-box.is-changing {
        opacity: 0;
        transform: translateY(8px);
      }

      .cp-auth-form-box::-webkit-scrollbar {
        width: 5px;
      }

      .cp-auth-form-box::-webkit-scrollbar-thumb {
        background: color-mix(in srgb, var(--surface-1) 20%, transparent);
        border-radius: 999px;
      }

      .cp-auth-form-motion {
        will-change: transform, opacity;
        backface-visibility: hidden;
      }

      .cp-auth-title {
        text-align: center;
        margin-bottom: 32px;
      }

      .cp-auth-title span {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 14%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
        padding: 7px 13px;
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-bottom: 14px;
      }

      .cp-auth-title h1 {
        margin: 0 0 10px;
        color: var(--surface-1);
        font-family: "Poppins", Inter, system-ui, sans-serif;
        font-size: clamp(34px, 4vw, 48px);
        line-height: 1.05;
        letter-spacing: -1.7px;
        font-weight: 900;
      }

      .cp-auth-title p {
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 60%, transparent);
        font-size: 13px;
        line-height: 1.7;
      }

      .cp-auth-clean-form {
        display: grid;
        gap: 21px;
      }

      .cp-auth-clean-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
      }

      .cp-auth-clean-field {
        display: grid;
        gap: 8px;
      }

      .cp-auth-clean-field.full {
        grid-column: 1 / -1;
      }

      .cp-auth-clean-field label,
      .cp-auth-clean-field span {
        color: color-mix(in srgb, var(--surface-1) 86%, transparent);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-auth-line-input {
        width: 100%;
        border: 0;
        border-bottom: 1px solid color-mix(in srgb, var(--surface-1) 22%, transparent);
        border-radius: 0;
        background: transparent;
        color: var(--surface-1);
        min-height: 44px;
        padding: 8px 0 11px;
        outline: none;
        font-size: 14px;
        transition:
          border-color .2s ease,
          box-shadow .2s ease;
      }

      .cp-auth-line-input::placeholder {
        color: color-mix(in srgb, var(--surface-1) 40%, transparent);
      }

      .cp-auth-line-input:focus {
        border-bottom-color: rgba(255,138,61,.96);
        box-shadow: 0 10px 22px rgba(255,138,61,.06);
      }

      .cp-auth-line-input option {
        color: var(--text-strong);
      }

      .cp-auth-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        color: color-mix(in srgb, var(--surface-1) 60%, transparent);
        font-size: 12px;
      }

      .cp-auth-check {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }

      .cp-auth-check input {
        accent-color: var(--brand-orange-soft);
      }

      .cp-auth-link {
        border: 0;
        background: transparent;
        color: color-mix(in srgb, var(--surface-1) 88%, transparent);
        cursor: pointer;
        padding: 0;
        font-size: 12px;
        font-weight: 850;
      }

      .cp-auth-link:hover {
        text-decoration: underline;
      }

      .cp-auth-submit {
        width: 100%;
        min-height: 54px;
        border: 0;
        border-radius: 6px;
        background: var(--brand-black);
        color: var(--surface-1);
        cursor: pointer;
        font-size: 14px;
        font-weight: 900;
        box-shadow: 0 20px 44px rgba(0,0,0,.24);
        transition:
          transform .22s cubic-bezier(.16,1,.3,1),
          background .22s ease,
          box-shadow .22s ease;
      }

      .cp-auth-submit:hover {
        transform: translateY(-2px);
        background: var(--brand-black);
        box-shadow: 0 26px 58px rgba(0,0,0,.30);
      }

      .cp-auth-submit:disabled {
        opacity: .48;
        cursor: not-allowed;
        pointer-events: none;
      }

      .cp-auth-bottom-text {
        margin: 0;
        text-align: center;
        color: color-mix(in srgb, var(--surface-1) 58%, transparent);
        font-size: 12px;
      }

      .cp-auth-bottom-text button {
        border: 0;
        background: transparent;
        color: var(--surface-1);
        cursor: pointer;
        font-size: 12px;
        font-weight: 850;
        padding: 0 3px;
      }

      .cp-auth-bottom-text button:hover {
        text-decoration: underline;
      }

      .cp-auth-form-box .cp-inline-message {
        background: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        border-color: color-mix(in srgb, var(--surface-1) 14%, transparent) !important;
        color: color-mix(in srgb, var(--surface-1) 88%, transparent) !important;
      }

      .cp-auth-form-box .cp-inline-message.error {
        color: #ffd7ce !important;
        background: rgba(194,65,12,.16) !important;
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent) !important;
      }

      .cp-auth-form-box .cp-inline-message.success {
        color: var(--success-bg) !important;
        background: rgba(255,138,61,.16) !important;
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent) !important;
      }

      .cp-auth-form-box .cp-field-error {
        background: rgba(194,65,12,.20) !important;
        border-color: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        color: #ffd7ce !important;
      }

      .cp-auth-form-box .cp-password-strength {
        background: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent) !important;
        color: color-mix(in srgb, var(--surface-1) 78%, transparent) !important;
      }

      .cp-auth-form-box .cp-password-strength.strong {
        color: var(--success-bg) !important;
        background: rgba(255,138,61,.18) !important;
      }

      @media (max-width: 980px) {
        .cp-auth-photo-stage {
          min-height: 100vh;
          overflow-y: auto;
        }

        .cp-auth-image-side {
          display: none;
        }

        .cp-auth-glass-pane {
          position: relative;
          width: 100%;
          min-height: 100vh;
          transform: none !important;
        }

        .cp-auth-form-box {
          max-height: none;
          width: min(460px, 100%);
        }
      }

      @media (max-width: 640px) {
        .cp-auth-glass-pane {
          padding: 24px;
        }

        .cp-auth-clean-grid {
          grid-template-columns: 1fr;
        }

        .cp-auth-title h1 {
          font-size: 36px;
        }
      }
              /* SSPLIVE × MORPHQORE LANDING PAGE */
      @keyframes cpHomeLabTicker {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }

      .cp-home-lab-hero {
        position: relative;
        overflow: hidden;
        padding: clamp(64px, 8vw, 110px) 0 clamp(62px, 7vw, 96px);
      }

      .cp-home-lab-hero:before {
        content: "";
        position: absolute;
        width: 760px;
        height: 760px;
        right: -260px;
        top: -300px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(255,138,61,.32), transparent 64%);
        pointer-events: none;
      }

      .cp-home-lab-hero-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(340px, .95fr);
        gap: clamp(34px, 5vw, 70px);
        align-items: center;
      }

      .cp-home-lab-copy h1 {
        margin: 24px 0 22px;
        max-width: 920px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(50px, 6.3vw, 88px);
        line-height: .94;
        letter-spacing: -3.8px;
        font-weight: 800;
      }

      .cp-home-lab-copy h1 span {
        color: var(--forest-800);
      }

      .cp-home-lab-copy p {
        max-width: 680px;
        margin: 0 0 32px;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.85;
      }

      .cp-home-lab-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
      }

      .cp-home-lab-visual {
        position: relative;
        min-height: 540px;
        display: grid;
        place-items: center;
        border-radius: 42px;
        overflow: hidden;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.38) 36%, color-mix(in srgb, var(--surface-1) 16%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 12%, transparent) 0 2px, rgba(17,17,17,.16) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-home-lab-visual:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 16% 0%, rgba(255,138,61,.34), transparent 32%),
          radial-gradient(circle at 90% 90%, color-mix(in srgb, var(--surface-1) 14%, transparent), transparent 30%);
        pointer-events: none;
      }

      .cp-home-lab-console {
        position: relative;
        z-index: 2;
        width: min(calc(100% - 56px), 430px);
        border-radius: 34px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 44%, transparent);
        background: linear-gradient(145deg, color-mix(in srgb, var(--surface-1) 96%, transparent), color-mix(in srgb, var(--accent-subtle) 88%, transparent));
        box-shadow: var(--shadow-lg);
        padding: 28px;
      }

      .cp-home-lab-console-top {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        margin-bottom: 30px;
      }

      .cp-home-lab-console-top span,
      .cp-home-lab-console-grid small,
      .cp-home-lab-float small {
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .cp-home-lab-console-top strong {
        border-radius: 999px;
        background: var(--forest-800);
        color: var(--ivory);
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 950;
      }

      .cp-home-lab-console h3 {
        margin: 0 0 22px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: 36px;
        line-height: 1.04;
        letter-spacing: -1px;
      }

      .cp-home-lab-progress {
        height: 11px;
        border-radius: 999px;
        background: rgba(255,106,0,.09);
        overflow: hidden;
        margin-bottom: 22px;
      }

      .cp-home-lab-progress span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-home-lab-console-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-home-lab-console-grid div {
        border-radius: 18px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 72%, transparent);
        padding: 14px;
      }

      .cp-home-lab-console-grid strong {
        display: block;
        margin-top: 6px;
        color: var(--text-strong);
        font-size: 15px;
      }

      .cp-home-lab-float {
        position: absolute;
        z-index: 3;
        max-width: 245px;
        border-radius: 22px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 22%, transparent);
        background: rgba(17,17,17,.88);
        color: var(--ivory);
        padding: 16px 18px;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-float strong {
        display: block;
        margin-top: 6px;
        color: var(--ivory);
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-home-lab-float small {
        color: color-mix(in srgb, var(--surface-1) 62%, transparent);
      }

      .cp-home-lab-float.one {
        left: 18px;
        top: 86px;
      }

      .cp-home-lab-float.two {
        right: 18px;
        bottom: 86px;
      }

      .cp-home-lab-strip {
        overflow: hidden;
        background: var(--forest-950);
        border-block: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        padding: 13px 0;
      }

      .cp-home-lab-track {
        display: flex;
        gap: 56px;
        width: max-content;
        white-space: nowrap;
        animation: cpHomeLabTicker 30s linear infinite;
      }

      .cp-home-lab-track span {
        flex: 0 0 auto;
        color: var(--sage-300);
        font-size: 13px;
        font-weight: 850;
      }

      .cp-home-lab-stats {
        background: var(--forest-950);
        color: var(--ivory);
        padding: 44px 0;
      }

      .cp-home-lab-stats-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        border: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        border-radius: 28px;
        overflow: hidden;
      }

      .cp-home-lab-stat {
        padding: 28px 18px;
        text-align: center;
        border-right: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        background: color-mix(in srgb, var(--surface-1) 2%, transparent);
      }

      .cp-home-lab-stat:last-child {
        border-right: 0;
      }

      .cp-home-lab-stat strong {
        display: block;
        color: var(--sage-500);
        font-size: clamp(36px, 4vw, 58px);
        line-height: 1;
        letter-spacing: -2px;
      }

      .cp-home-lab-stat p {
        margin: 10px 0 0;
        color: color-mix(in srgb, var(--surface-1) 64%, transparent);
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 1.2px;
      }

      .cp-home-lab-title {
        margin: 14px 0 30px;
        max-width: 850px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(36px, 4.6vw, 62px);
        line-height: 1.02;
        letter-spacing: -2px;
      }

      .cp-home-lab-title.light {
        color: var(--ivory);
      }

      .cp-home-lab-pillar-grid,
      .cp-home-lab-workspace-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
      }

      .cp-home-lab-pillar,
      .cp-home-lab-workspace-card {
        position: relative;
        overflow: hidden;
        min-height: 260px;
        border-radius: 30px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        box-shadow: var(--shadow-sm);
        padding: 26px;
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-pillar:before,
      .cp-home-lab-workspace-card:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 0 0, rgba(255,138,61,.20), transparent 32%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 84%, transparent), color-mix(in srgb, var(--accent-subtle) 30%, transparent));
      }

      .cp-home-lab-pillar > *,
      .cp-home-lab-workspace-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-home-lab-pillar span,
      .cp-home-lab-workspace-card div span {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        padding: 7px 11px;
        color: var(--forest-800);
        background: rgba(255,138,61,.16);
        border: 1px solid rgba(255,138,61,.28);
        font-size: 10px;
        font-weight: 950;
        letter-spacing: .8px;
        text-transform: uppercase;
        margin-bottom: 22px;
      }

      .cp-home-lab-pillar h3,
      .cp-home-lab-workspace-card h3 {
        margin: 0 0 10px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: 25px;
        line-height: 1.08;
        letter-spacing: -.6px;
      }

      .cp-home-lab-pillar p,
      .cp-home-lab-workspace-card p {
        margin: 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.75;
      }

      .cp-home-lab-workflow-section {
        background: var(--forest-950);
        color: var(--ivory);
      }

      .cp-home-lab-workflow-section .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 6%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent);
      }

      .cp-home-lab-workflow {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 14px;
      }

      .cp-home-lab-step {
        position: relative;
        min-height: 240px;
        border-radius: 26px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 10%, transparent);
        background: color-mix(in srgb, var(--surface-1) 5.5%, transparent);
        padding: 22px;
        overflow: hidden;
      }

      .cp-home-lab-step:before {
        content: "";
        position: absolute;
        left: 22px;
        top: 0;
        width: 1px;
        height: 100%;
        background: linear-gradient(180deg, var(--sage-500), transparent);
        opacity: .65;
      }

      .cp-home-lab-step span {
        position: relative;
        z-index: 1;
        display: inline-flex;
        width: 46px;
        height: 46px;
        border-radius: 16px;
        align-items: center;
        justify-content: center;
        background: var(--sage-500);
        color: var(--text-strong);
        font-size: 12px;
        font-weight: 950;
        margin-bottom: 24px;
      }

      .cp-home-lab-step h3 {
        position: relative;
        z-index: 1;
        margin: 0 0 9px;
        color: var(--ivory);
        font-size: 17px;
      }

      .cp-home-lab-step p {
        position: relative;
        z-index: 1;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 62%, transparent);
        font-size: 12.5px;
        line-height: 1.7;
      }

      .cp-home-lab-workspace-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }

      .cp-home-lab-workspace-card {
        min-height: 280px;
      }

      .cp-home-lab-workspace-card div {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: flex-start;
        margin-bottom: 22px;
      }

      .cp-home-lab-workspace-card div span {
        margin-bottom: 0;
      }

      .cp-home-lab-workspace-card em {
        flex: 0 0 auto;
        border-radius: 999px;
        background: rgba(255,106,0,.08);
        color: var(--forest-800);
        padding: 6px 9px;
        font-size: 9px;
        font-style: normal;
        font-weight: 950;
      }

      .cp-home-lab-audience-section {
        background:
          radial-gradient(circle at 8% 0%, rgba(255,138,61,.18), transparent 32%),
          linear-gradient(180deg, color-mix(in srgb, var(--accent-subtle) 24%, transparent), color-mix(in srgb, var(--surface-1) 70%, transparent));
      }

      .cp-home-lab-audience-grid {
        display: grid;
        grid-template-columns: minmax(0, .9fr) minmax(320px, 1fr);
        gap: clamp(24px, 5vw, 70px);
        align-items: center;
      }

      .cp-home-lab-audience-grid p {
        max-width: 620px;
        margin: -14px 0 0;
        color: var(--muted);
        font-size: 15px;
        line-height: 1.8;
      }

      .cp-home-lab-audience-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-home-lab-audience-item {
        display: grid;
        grid-template-columns: 46px 1fr;
        gap: 12px;
        align-items: center;
        border-radius: 20px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        box-shadow: var(--shadow-sm);
        padding: 14px;
      }

      .cp-home-lab-audience-item span {
        width: 40px;
        height: 40px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ivory);
        background: var(--forest-800);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-home-lab-audience-item strong {
        color: var(--text-strong);
        font-size: 14px;
      }

      .cp-home-lab-outcome {
        position: relative;
        overflow: hidden;
        padding: clamp(68px, 8vw, 100px) 0;
        color: var(--ivory);
        background:
          radial-gradient(circle at 16% 0%, rgba(255,138,61,.22), transparent 34%),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-home-lab-outcome:before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.24) 36%, color-mix(in srgb, var(--surface-1) 12%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 8%, transparent) 0 2px, rgba(17,17,17,.18) 2px 3px, transparent 3px 15px);
        pointer-events: none;
      }

      .cp-home-lab-outcome-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: minmax(0, .9fr) minmax(320px, 1fr);
        gap: clamp(24px, 5vw, 70px);
        align-items: center;
      }

      .cp-home-lab-outcome .cp-section-label {
        color: var(--sage-300);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 16%, transparent);
      }

      .cp-home-lab-outcome-copy h2 {
        margin: 16px 0 12px;
        color: var(--ivory);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(36px, 4.6vw, 68px);
        line-height: .98;
        letter-spacing: -2px;
      }

      .cp-home-lab-outcome-copy p {
        max-width: 560px;
        margin: 0;
        color: color-mix(in srgb, var(--surface-1) 68%, transparent);
        font-size: 15px;
        line-height: 1.8;
      }

      .cp-home-lab-outcome-list {
        display: grid;
        gap: 10px;
      }

      .cp-home-lab-outcome-item {
        display: grid;
        grid-template-columns: 50px 1fr;
        gap: 12px;
        align-items: center;
        border-radius: 18px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 12%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        padding: 13px;
      }

      .cp-home-lab-outcome-item span {
        width: 42px;
        height: 42px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--sage-500);
        color: var(--text-strong);
        font-size: 12px;
        font-weight: 950;
      }

      .cp-home-lab-outcome-item strong {
        color: color-mix(in srgb, var(--surface-1) 88%, transparent);
        font-size: 14px;
      }

      @media (max-width: 1100px) {
        .cp-home-lab-workflow {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .cp-home-lab-workspace-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 900px) {
        .cp-home-lab-hero-grid,
        .cp-home-lab-audience-grid,
        .cp-home-lab-outcome-grid {
          grid-template-columns: 1fr;
        }

        .cp-home-lab-visual {
          min-height: 470px;
        }

        .cp-home-lab-pillar-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 640px) {
        .cp-home-lab-copy h1 {
          font-size: 42px;
          letter-spacing: -2px;
        }

        .cp-home-lab-copy p {
          font-size: 16px;
        }

        .cp-home-lab-visual {
          min-height: 430px;
          border-radius: 30px;
        }

        .cp-home-lab-console {
          width: min(calc(100% - 32px), 430px);
          padding: 22px;
        }

        .cp-home-lab-console h3 {
          font-size: 28px;
        }

        .cp-home-lab-float {
          position: relative;
          left: auto !important;
          right: auto !important;
          top: auto !important;
          bottom: auto !important;
          width: min(100% - 32px, 260px);
          margin-top: -20px;
        }

        .cp-home-lab-float.two {
          justify-self: end;
        }

        .cp-home-lab-stats-grid,
        .cp-home-lab-workflow,
        .cp-home-lab-workspace-grid,
        .cp-home-lab-audience-list {
          grid-template-columns: 1fr;
        }

        .cp-home-lab-stat {
          border-right: 0;
          border-bottom: 1px solid color-mix(in srgb, var(--surface-1) 8%, transparent);
        }

        .cp-home-lab-stat:last-child {
          border-bottom: 0;
        }

        .cp-home-lab-step,
        .cp-home-lab-workspace-card {
          min-height: auto;
        }
      }
              /* LANDING PAGE V2 - FIXED FULL-WIDTH HERO */
      .cp-home-lab-hero-v2 {
        padding-top: clamp(74px, 9vw, 128px);
        padding-bottom: clamp(54px, 7vw, 88px);
        background:
          radial-gradient(circle at 6% 4%, rgba(255,138,61,.18), transparent 30%),
          radial-gradient(circle at 92% 10%, rgba(255,106,0,.09), transparent 32%);
      }

      .cp-home-lab-hero-v2 .cp-container,
      .cp-home-lab-stats-v2 .cp-container,
      .cp-home-lab-intro-v2 .cp-container,
      .cp-home-lab-workflow-section-v2 .cp-container,
      .cp-home-lab-workspace-section-v2 .cp-container,
      .cp-home-lab-audience-section-v2 .cp-container,
      .cp-home-lab-live-section-v2 .cp-container,
      .cp-home-lab-outcome-v2 .cp-container {
        max-width: 1380px !important;
        width: min(1380px, calc(100vw - 56px)) !important;
      }

      .cp-home-lab-hero-v2:after {
        content: "";
        position: absolute;
        left: 50%;
        top: 8%;
        width: 1px;
        height: 82%;
        background: linear-gradient(180deg, transparent, rgba(255,106,0,.16), transparent);
        pointer-events: none;
      }

      .cp-home-lab-hero-grid {
        display: grid !important;
        grid-template-columns: minmax(0, 1.12fr) minmax(480px, .88fr) !important;
        gap: clamp(34px, 4vw, 68px) !important;
        align-items: center !important;
      }

      .cp-home-lab-copy {
        min-width: 0;
        padding-right: clamp(0px, 1vw, 12px);
      }

      .cp-home-lab-copy h1 {
        max-width: 100% !important;
        width: 100%;
        margin: 24px 0 22px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(56px, 5.5vw, 102px) !important;
        line-height: .92 !important;
        letter-spacing: -3.6px !important;
      }

      .cp-home-lab-title-line {
        display: block;
        white-space: normal !important;
      }

      .cp-home-lab-deliver-line {
        display: block !important;
      }

      .cp-home-lab-typed-word {
        display: inline-block;
        min-width: 300px;
        width: 340px;
        vertical-align: baseline;
        color: var(--forest-800);
        white-space: nowrap;
      }

      .cp-home-lab-copy p {
        max-width: 720px;
        margin: 0 0 32px;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.85;
      }

      .cp-home-lab-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
      }

      .cp-home-lab-proof-cloud {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 28px;
        max-width: 780px;
      }

      .cp-home-lab-proof-cloud span {
        border-radius: 999px;
        border: 1px solid rgba(255,106,0,.12);
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        color: var(--forest-800);
        padding: 9px 13px;
        font-size: 12px;
        font-weight: 850;
        box-shadow: 0 12px 28px rgba(17,17,17,.055);
        backdrop-filter: blur(14px);
      }

      .cp-home-lab-strip {
        display: none !important;
      }

      .cp-home-lab-visual-v2 {
        position: relative;
        justify-self: end;
        width: 100%;
        max-width: 620px;
        min-height: 600px;
        border-radius: 52px;
        overflow: hidden;
        display: grid;
        place-items: center;
        background:
          radial-gradient(circle at 50% 50%, rgba(255,138,61,.24), transparent 28%),
          linear-gradient(128deg, transparent 0 30%, rgba(255,138,61,.38) 36%, color-mix(in srgb, var(--surface-1) 16%, transparent) 41%, transparent 52%),
          repeating-linear-gradient(90deg, color-mix(in srgb, var(--surface-1) 10%, transparent) 0 2px, rgba(17,17,17,.15) 2px 3px, transparent 3px 15px),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
        box-shadow: var(--shadow-lg);
      }

      .cp-home-lab-orbit-ring {
        position: absolute;
        z-index: 1;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        pointer-events: none;
      }

      .cp-home-lab-orbit-ring.one {
        width: 430px;
        height: 430px;
        border-style: dashed;
      }

      .cp-home-lab-orbit-ring.two {
        width: 310px;
        height: 310px;
        border-color: rgba(255,138,61,.35);
      }

      .cp-home-lab-orbit-nodes {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
      }

      .cp-home-lab-orbit-nodes span {
        position: absolute;
        display: inline-flex;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        background: rgba(17,17,17,.74);
        color: var(--ivory);
        padding: 8px 11px;
        font-size: 11px;
        font-weight: 900;
        box-shadow: 0 16px 34px rgba(0,0,0,.18);
        backdrop-filter: blur(14px);
      }

      .cp-home-lab-orbit-nodes .node-1 { left: 50%; top: 46px; transform: translateX(-50%); }
      .cp-home-lab-orbit-nodes .node-2 { right: 48px; top: 145px; }
      .cp-home-lab-orbit-nodes .node-3 { right: 72px; bottom: 128px; }
      .cp-home-lab-orbit-nodes .node-4 { left: 50%; bottom: 46px; transform: translateX(-50%); }
      .cp-home-lab-orbit-nodes .node-5 { left: 58px; bottom: 138px; }
      .cp-home-lab-orbit-nodes .node-6 { left: 54px; top: 145px; }

      .cp-home-lab-console-v2 {
        position: relative;
        z-index: 3;
        width: min(calc(100% - 70px), 470px);
        border-radius: 34px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 44%, transparent);
        background: linear-gradient(145deg, color-mix(in srgb, var(--surface-1) 96%, transparent), color-mix(in srgb, var(--accent-subtle) 88%, transparent));
        box-shadow: var(--shadow-lg);
        padding: 30px;
        transform: translateZ(0);
      }

      .cp-home-lab-console-top {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        margin-bottom: 30px;
      }

      .cp-home-lab-console-top span,
      .cp-home-lab-console-grid small,
      .cp-home-lab-float small {
        color: var(--muted);
        font-size: 10px;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .cp-home-lab-console-top strong {
        border-radius: 999px;
        background: var(--forest-800);
        color: var(--ivory);
        padding: 7px 11px;
        font-size: 11px;
        font-weight: 950;
      }

      .cp-home-lab-console h3 {
        margin: 0 0 22px;
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: 36px;
        line-height: 1.04;
        letter-spacing: -1px;
      }

      .cp-home-lab-progress {
        height: 11px;
        border-radius: 999px;
        background: rgba(255,106,0,.09);
        overflow: hidden;
        margin-bottom: 22px;
      }

      .cp-home-lab-progress span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-home-lab-console-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .cp-home-lab-console-grid div {
        border-radius: 18px;
        border: 1px solid var(--line);
        background: color-mix(in srgb, var(--surface-1) 72%, transparent);
        padding: 14px;
      }

      .cp-home-lab-console-grid strong {
        display: block;
        margin-top: 6px;
        color: var(--text-strong);
        font-size: 15px;
      }

      .cp-home-lab-float {
        position: absolute;
        z-index: 3;
        max-width: 255px;
        border-radius: 22px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 22%, transparent);
        background: rgba(17,17,17,.88);
        color: var(--ivory);
        padding: 16px 18px;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-float strong {
        display: block;
        margin-top: 6px;
        color: var(--ivory);
        font-size: 14px;
        line-height: 1.35;
      }

      .cp-home-lab-float small {
        color: color-mix(in srgb, var(--surface-1) 62%, transparent);
      }

      .cp-home-lab-float.one {
        left: 18px;
        top: 78px;
      }

      .cp-home-lab-float.two {
        right: 18px;
        bottom: 74px;
      }

      .cp-home-lab-stats-v2 {
        background: transparent !important;
        color: var(--ink) !important;
        padding: 20px 0 56px !important;
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stats-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        border: 0 !important;
        gap: 16px;
        overflow: visible;
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stat {
        border: 1px solid var(--line) !important;
        border-radius: 28px;
        background: color-mix(in srgb, var(--surface-1) 78%, transparent);
        color: var(--text-strong);
        box-shadow: var(--shadow-sm);
        backdrop-filter: blur(18px);
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stat strong {
        color: var(--forest-800);
      }

      .cp-home-lab-stats-v2 .cp-home-lab-stat p {
        color: var(--muted);
      }

      .cp-home-lab-intro-v2 {
        padding-top: clamp(54px, 7vw, 86px);
        background:
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.16), transparent 32%);
      }

      .cp-home-lab-pillar-grid-v2 {
        align-items: stretch;
      }

      .cp-home-lab-pillar-v2 {
        min-height: 340px;
        border-radius: 36px;
        padding: 30px;
        background: color-mix(in srgb, var(--surface-1) 72%, transparent);
      }

      .cp-home-lab-pillar-v2:after {
        content: "";
        position: absolute;
        inset: auto 24px 24px auto;
        width: 72px;
        height: 72px;
        border-radius: 24px;
        background:
          linear-gradient(128deg, transparent 0 32%, rgba(255,138,61,.34) 40%, transparent 54%),
          rgba(255,106,0,.08);
        border: 1px solid rgba(255,106,0,.10);
        pointer-events: none;
      }

      .cp-pillar-number {
        position: absolute !important;
        right: 24px;
        top: 20px;
        color: rgba(255,106,0,.08);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: 74px;
        line-height: 1;
        font-weight: 800;
      }

      .cp-home-lab-workflow-section-v2 {
        background:
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.18), transparent 30%),
          linear-gradient(135deg, var(--forest-950), var(--forest-900)) !important;
      }

      .cp-home-lab-workflow-v2 {
        align-items: stretch;
      }

      .cp-home-lab-step-v2 {
        border-radius: 30px;
        background: color-mix(in srgb, var(--surface-1) 6.5%, transparent);
        backdrop-filter: blur(14px);
      }

      .cp-home-lab-step-v2:after {
        content: "";
        position: absolute;
        width: 110px;
        height: 110px;
        border-radius: 999px;
        right: -44px;
        bottom: -44px;
        background: radial-gradient(circle, rgba(255,138,61,.24), transparent 68%);
        pointer-events: none;
      }

      .cp-home-lab-workspace-section-v2 {
        background:
          radial-gradient(circle at 88% 0%, rgba(255,138,61,.15), transparent 30%),
          linear-gradient(180deg, color-mix(in srgb, var(--surface-1) 72%, transparent), color-mix(in srgb, var(--accent-subtle) 24%, transparent));
      }

      .cp-home-lab-workspace-grid-v2 {
        gap: 18px;
      }

      .cp-home-lab-workspace-card-v2 {
        border-radius: 34px;
        min-height: 320px;
        padding: 28px;
      }

      .cp-home-lab-workspace-card-v2.accent-dark {
        background: var(--forest-900);
        color: var(--ivory);
      }

      .cp-home-lab-workspace-card-v2.accent-dark:before {
        background:
          linear-gradient(128deg, transparent 0 34%, rgba(255,138,61,.24) 42%, transparent 56%),
          linear-gradient(135deg, var(--forest-950), var(--forest-800));
      }

      .cp-home-lab-workspace-card-v2.accent-dark h3 {
        color: var(--ivory);
      }

      .cp-home-lab-workspace-card-v2.accent-dark p {
        color: color-mix(in srgb, var(--surface-1) 70%, transparent);
      }

      .cp-home-lab-workspace-card-v2.accent-dark div span {
        color: var(--ivory);
        background: color-mix(in srgb, var(--surface-1) 12%, transparent);
        border-color: color-mix(in srgb, var(--surface-1) 16%, transparent);
      }

      .cp-home-lab-workspace-card-v2.accent-dark em {
        color: var(--text-strong);
        background: var(--sage-500);
      }

      .cp-home-lab-workspace-card-v2.accent-forest {
        background:
          linear-gradient(145deg, rgba(255,106,0,.12), color-mix(in srgb, var(--surface-1) 72%, transparent));
      }

      .cp-home-lab-workspace-card-v2.accent-sage {
        background:
          linear-gradient(145deg, rgba(255,138,61,.24), color-mix(in srgb, var(--surface-1) 78%, transparent));
      }

      .cp-home-lab-workspace-card-v2.accent-mint {
        background:
          linear-gradient(145deg, color-mix(in srgb, var(--accent-subtle) 76%, transparent), color-mix(in srgb, var(--surface-1) 88%, transparent));
      }

      .cp-home-lab-audience-section-v2 {
        background:
          radial-gradient(circle at 8% 8%, rgba(255,138,61,.15), transparent 30%),
          linear-gradient(180deg, color-mix(in srgb, var(--page-bg) 92%, transparent), color-mix(in srgb, var(--surface-1) 72%, transparent));
      }

      .cp-home-lab-audience-list-v2 .cp-home-lab-audience-item {
        backdrop-filter: blur(18px);
        transition:
          transform .22s var(--ease),
          box-shadow .22s var(--ease),
          border-color .22s var(--ease);
      }

      .cp-home-lab-audience-list-v2 .cp-home-lab-audience-item:hover {
        border-color: var(--line-strong);
        box-shadow: var(--shadow-md);
      }

      .cp-home-lab-live-section-v2 {
        background:
          radial-gradient(circle at 92% 0%, rgba(255,138,61,.14), transparent 30%),
          linear-gradient(180deg, color-mix(in srgb, var(--accent-subtle) 22%, transparent), color-mix(in srgb, var(--surface-1) 72%, transparent));
      }

      .cp-home-lab-outcome-v2 {
        margin-top: 0;
      }

      @media (max-width: 1240px) {
        .cp-home-lab-hero-grid {
          grid-template-columns: minmax(0, 1fr) minmax(420px, .86fr) !important;
        }

        .cp-home-lab-copy h1 {
          font-size: clamp(50px, 5vw, 86px) !important;
        }
      }

      @media (max-width: 1100px) {
        .cp-home-lab-hero-grid {
          grid-template-columns: 1fr !important;
        }

        .cp-home-lab-title-line {
          white-space: normal !important;
        }

        .cp-home-lab-deliver-line {
          display: block !important;
        }

        .cp-home-lab-typed-word {
          width: clamp(250px, 48vw, 420px);
          min-width: clamp(250px, 48vw, 420px);
        }

        .cp-home-lab-visual-v2 {
          justify-self: center;
          max-width: 720px;
        }
      }

      @media (max-width: 900px) {
        .cp-home-lab-hero-v2:after {
          display: none;
        }

        .cp-home-lab-orbit-ring,
        .cp-home-lab-orbit-nodes {
          display: none;
        }

        .cp-home-lab-pillar-v2,
        .cp-home-lab-workspace-card-v2 {
          min-height: auto;
        }

        .cp-home-lab-hero-v2 .cp-container,
        .cp-home-lab-stats-v2 .cp-container,
        .cp-home-lab-intro-v2 .cp-container,
        .cp-home-lab-workflow-section-v2 .cp-container,
        .cp-home-lab-workspace-section-v2 .cp-container,
        .cp-home-lab-audience-section-v2 .cp-container,
        .cp-home-lab-live-section-v2 .cp-container,
        .cp-home-lab-outcome-v2 .cp-container {
          width: min(100vw - 32px, 1380px) !important;
        }
      }

      @media (max-width: 640px) {
        .cp-home-lab-copy h1 {
          font-size: 44px !important;
          letter-spacing: -2px !important;
        }

        .cp-home-lab-title-line {
          white-space: normal !important;
        }

        .cp-home-lab-deliver-line {
          display: block !important;
        }

        .cp-home-lab-typed-word {
          display: block;
          width: 100%;
          min-width: 0;
          margin-top: 4px;
        }

        .cp-home-lab-proof-cloud span {
          font-size: 11px;
          padding: 8px 11px;
        }

        .cp-home-lab-visual-v2 {
          min-height: 430px;
          max-width: 100%;
          border-radius: 32px;
        }

        .cp-home-lab-console-v2 {
          width: min(calc(100% - 24px), 420px);
          padding: 22px;
        }

        .cp-home-lab-float {
          transform: scale(.92);
        }

        .cp-home-lab-float.one {
          left: 4px;
          top: 20px;
        }

        .cp-home-lab-float.two {
          right: 4px;
          bottom: 18px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .cp-home-lab-proof-cloud span,
        .cp-home-lab-console-v2,
        .cp-home-lab-float,
        .cp-home-lab-pillar-v2,
        .cp-home-lab-step-v2,
        .cp-home-lab-workspace-card-v2 {
          animation: none !important;
          transform: none !important;
        }
      }

            /* AUTH PAGE - FINAL PREMIUM GLASS + SMOOTH SLIDE */
      .cp-auth-page {
        position: fixed !important;
        inset: 0 !important;
        z-index: 500 !important;
        width: 100vw !important;
        min-height: 100vh !important;
        padding: 0 !important;
        margin: 0 !important;
        display: block !important;
        overflow: hidden !important;
        background: var(--brand-black) !important;
      }

      .cp-auth-shell-full {
        width: 100vw !important;
        height: 100vh !important;
        min-height: 100vh !important;
        margin: 0 !important;
        padding: 0 !important;
        display: block !important;
        overflow: hidden !important;
      }

      .cp-auth-photo-stage {
        --auth-bg-image: url("/bg3.jpeg");
        position: relative !important;
        width: 100% !important;
        height: 100vh !important;
        min-height: 100vh !important;
        overflow: hidden !important;
        isolation: isolate !important;
        background:
          linear-gradient(90deg, rgba(4, 14, 11, .52), rgba(13, 37, 31, .30)),
          var(--auth-bg-image),
          linear-gradient(135deg, var(--brand-black), var(--brand-orange)) !important;
        background-size: auto, cover, auto !important;
        background-position: center, center, center !important;
        background-repeat: no-repeat !important;
      }

      .cp-auth-photo-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          radial-gradient(circle at 18% 10%, rgba(255,138,61,.16), transparent 32%),
          radial-gradient(circle at 86% 84%, rgba(0,0,0,.34), transparent 38%),
          linear-gradient(90deg, rgba(0,0,0,.30), rgba(0,0,0,.08));
        pointer-events: none;
      }

      .cp-auth-photo-stage::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        background:
          repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--surface-1) 1.8%, transparent) 0 1px,
            transparent 1px 15px
          );
        pointer-events: none;
      }

      .cp-auth-top-logo {
        position: absolute;
        top: clamp(18px, 3vw, 34px);
        left: clamp(18px, 4vw, 54px);
        z-index: 30;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 16%, transparent);
        border-radius: 999px;
        background: rgba(7, 18, 15, .44);
        color: var(--surface-1);
        padding: 9px 15px 9px 9px;
        cursor: pointer;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        box-shadow: 0 18px 44px rgba(0,0,0,.18);
        transition:
          transform .24s cubic-bezier(.16,1,.3,1),
          background .24s ease,
          border-color .24s ease;
      }

      .cp-auth-top-logo:hover {
        transform: translateY(-2px);
        background: rgba(7, 18, 15, .64);
        border-color: color-mix(in srgb, var(--surface-1) 28%, transparent);
      }

      .cp-auth-logo-mark {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, var(--brand-orange-soft), var(--accent-subtle));
        color: var(--text-strong);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: 22px;
        font-weight: 900;
        line-height: 1;
      }

      .cp-auth-logo-text {
        display: grid;
        gap: 1px;
        text-align: left;
      }

      .cp-auth-logo-text strong {
        color: var(--surface-1);
        font-size: 14px;
        font-weight: 950;
        letter-spacing: -.2px;
      }

      .cp-auth-logo-text small {
        color: color-mix(in srgb, var(--surface-1) 58%, transparent);
        font-size: 9px;
        font-weight: 850;
        text-transform: uppercase;
        letter-spacing: .8px;
      }

      .cp-auth-photo-stage.is-register .cp-auth-top-logo {
        left: auto;
        right: clamp(18px, 4vw, 54px);
      }

      .cp-auth-image-side {
        position: absolute !important;
        top: 0 !important;
        bottom: 0 !important;
        width: 50% !important;
        z-index: 4 !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: flex-end !important;
        padding: clamp(118px, 9vw, 150px) clamp(28px, 5vw, 76px) clamp(42px, 6vw, 86px) !important;
        color: var(--surface-1) !important;
        pointer-events: none !important;
      }

      .cp-auth-photo-stage.is-login .cp-auth-image-side,
      .cp-auth-photo-stage.is-change-password .cp-auth-image-side {
        left: 0 !important;
        right: auto !important;
        text-align: left !important;
        align-items: flex-start !important;
      }

      .cp-auth-photo-stage.is-register .cp-auth-image-side {
        right: 0 !important;
        left: auto !important;
        text-align: right !important;
        align-items: flex-end !important;
      }

      .cp-auth-brand-chip {
        width: fit-content;
        border-radius: 999px;
        padding: 9px 15px !important;
        border: 1px solid color-mix(in srgb, var(--surface-1) 18%, transparent);
        background: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        color: color-mix(in srgb, var(--surface-1) 84%, transparent);
        font-size: 12px !important;
        font-weight: 950;
        text-transform: uppercase;
        letter-spacing: 1.2px;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }

      .cp-auth-image-side h2 {
        max-width: 760px !important;
        margin: 22px 0 10px !important;
        color: var(--surface-1) !important;
        font-family: "Poppins", Inter, system-ui, sans-serif !important;
        font-size: clamp(56px, 6.6vw, 108px) !important;
        line-height: .88 !important;
        letter-spacing: -4.6px !important;
        text-shadow: 0 28px 74px rgba(0,0,0,.32);
      }

      .cp-auth-kicker {
        display: block;
        max-width: 760px;
        color: var(--brand-orange-soft);
        font-family: "Poppins", Inter, ui-sans-serif, system-ui, sans-serif;
        font-size: clamp(34px, 4vw, 64px);
        line-height: .96;
        letter-spacing: -2.2px;
        margin: 0 0 18px;
        text-shadow: 0 20px 58px rgba(0,0,0,.28);
      }

      .cp-auth-image-side p {
        max-width: 620px !important;
        margin: 0 !important;
        color: color-mix(in srgb, var(--surface-1) 76%, transparent) !important;
        font-size: clamp(16px, 1.35vw, 21px) !important;
        line-height: 1.75 !important;
        text-shadow: 0 16px 44px rgba(0,0,0,.22);
      }

      .cp-auth-photo-stage.is-register .cp-auth-image-side h2,
      .cp-auth-photo-stage.is-register .cp-auth-kicker,
      .cp-auth-photo-stage.is-register .cp-auth-image-side p {
        margin-left: auto !important;
      }

      .cp-auth-floating-words {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
      }

      .cp-auth-floating-words span {
        position: absolute;
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 16%, transparent);
        background: rgba(7, 18, 15, .38);
        color: color-mix(in srgb, var(--surface-1) 74%, transparent);
        padding: 8px 12px;
        font-size: 11px;
        font-weight: 900;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 16px 38px rgba(0,0,0,.16);
      }

      .cp-auth-floating-words .word-1 { left: 12%; top: 22%; }
      .cp-auth-floating-words .word-2 { left: 62%; top: 18%; }
      .cp-auth-floating-words .word-3 { left: 8%; bottom: 34%; }
      .cp-auth-floating-words .word-4 { left: 58%; bottom: 28%; }
      .cp-auth-floating-words .word-5 { left: 30%; top: 42%; }
      .cp-auth-floating-words .word-6 { left: 72%; bottom: 48%; }

      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-1 { left: auto; right: 12%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-2 { left: auto; right: 62%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-3 { left: auto; right: 8%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-4 { left: auto; right: 58%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-5 { left: auto; right: 30%; }
      .cp-auth-photo-stage.is-register .cp-auth-floating-words .word-6 { left: auto; right: 72%; }

      .cp-auth-glass-pane {
        position: absolute !important;
        top: 0 !important;
        bottom: 0 !important;
        left: 0 !important;
        width: 50% !important;
        z-index: 10 !important;
        display: grid !important;
        place-items: center !important;
        padding: clamp(24px, 4vw, 70px) !important;
        background:
          linear-gradient(
            145deg,
            rgba(14, 36, 30, .54),
            rgba(255,106,0,.27)
          ) !important;
        border-left: 1px solid color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        border-right: 1px solid color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        box-shadow:
          0 0 76px rgba(0,0,0,.22),
          inset 1px 0 0 color-mix(in srgb, var(--surface-1) 8%, transparent),
          inset -1px 0 0 color-mix(in srgb, var(--surface-1) 6%, transparent) !important;
        transition: transform .54s cubic-bezier(.16, 1, .3, 1) !important;
        will-change: transform !important;
        backface-visibility: hidden !important;
        contain: layout paint !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }

      .cp-auth-glass-pane::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background:
          linear-gradient(
            128deg,
            transparent 0 30%,
            color-mix(in srgb, var(--surface-1) 10%, transparent) 36%,
            rgba(255,138,61,.08) 42%,
            transparent 54%
          ),
          radial-gradient(circle at 12% 0%, rgba(255,138,61,.17), transparent 34%),
          radial-gradient(circle at 88% 100%, rgba(0,0,0,.24), transparent 36%);
        pointer-events: none;
      }

      .cp-auth-form-box {
        position: relative !important;
        z-index: 2 !important;
        width: min(440px, 100%) !important;
        max-height: calc(100vh - 112px) !important;
        overflow: auto !important;
        color: var(--surface-1) !important;
        padding: clamp(20px, 2.8vw, 30px) !important;
        border: 0 !important;
        background: transparent !important;
        box-shadow: none !important;
        transition:
          opacity .16s ease,
          transform .16s ease !important;
      }

      .cp-auth-form-box.is-changing {
        opacity: 0 !important;
        transform: translateY(8px) !important;
      }

      .cp-auth-form-box::-webkit-scrollbar {
        width: 5px;
      }

      .cp-auth-form-box::-webkit-scrollbar-track {
        background: transparent;
      }

      .cp-auth-form-box::-webkit-scrollbar-thumb {
        background: color-mix(in srgb, var(--surface-1) 20%, transparent);
        border-radius: 999px;
      }

      .cp-auth-form-motion {
        will-change: transform, opacity;
        backface-visibility: hidden;
      }

      .cp-auth-title {
        text-align: center !important;
        margin-bottom: 32px !important;
      }

      .cp-auth-title span {
        display: inline-flex;
        width: fit-content;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--surface-1) 14%, transparent);
        background: color-mix(in srgb, var(--surface-1) 8%, transparent);
        color: color-mix(in srgb, var(--surface-1) 72%, transparent);
        padding: 7px 13px;
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-bottom: 14px;
      }

      .cp-auth-title h1 {
        margin: 0 0 10px !important;
        color: var(--surface-1) !important;
        font-family: "Poppins", Inter, system-ui, sans-serif !important;
        font-size: clamp(34px, 4vw, 50px) !important;
        line-height: 1.04 !important;
        letter-spacing: -1.8px !important;
        font-weight: 950 !important;
      }

      .cp-auth-title p {
        margin: 0 !important;
        color: color-mix(in srgb, var(--surface-1) 60%, transparent) !important;
        font-size: 13px !important;
        line-height: 1.7 !important;
      }

      .cp-auth-clean-form {
        display: grid !important;
        gap: 21px !important;
      }

      .cp-auth-clean-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 18px !important;
      }

      .cp-auth-clean-field {
        display: grid !important;
        gap: 8px !important;
      }

      .cp-auth-clean-field.full {
        grid-column: 1 / -1 !important;
      }

      .cp-auth-clean-field label,
      .cp-auth-clean-field span {
        color: color-mix(in srgb, var(--surface-1) 86%, transparent) !important;
        font-size: 13px !important;
        font-weight: 850 !important;
      }

      .cp-auth-line-input {
        width: 100% !important;
        border: 0 !important;
        border-bottom: 1px solid color-mix(in srgb, var(--surface-1) 22%, transparent) !important;
        border-radius: 0 !important;
        background: transparent !important;
        color: var(--surface-1) !important;
        min-height: 44px !important;
        padding: 8px 0 11px !important;
        outline: none !important;
        font-size: 14px !important;
        font-family: "Poppins", Inter, system-ui, sans-serif !important;
        transition:
          border-color .2s ease,
          box-shadow .2s ease !important;
      }

      .cp-auth-line-input::placeholder {
        color: color-mix(in srgb, var(--surface-1) 40%, transparent) !important;
      }

      .cp-auth-line-input:focus {
        border-bottom-color: rgba(255,138,61,.96) !important;
        box-shadow: 0 10px 22px rgba(255,138,61,.06) !important;
      }

      .cp-auth-line-input option {
        color: var(--text-strong) !important;
        background: var(--surface-1) !important;
      }

      .cp-auth-row {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 16px !important;
        flex-wrap: wrap !important;
        color: color-mix(in srgb, var(--surface-1) 60%, transparent) !important;
        font-size: 12px !important;
      }

      .cp-auth-check {
        display: inline-flex !important;
        align-items: center !important;
        gap: 8px !important;
        cursor: pointer !important;
      }

      .cp-auth-check input {
        accent-color: var(--brand-orange-soft) !important;
      }

      .cp-auth-link {
        border: 0 !important;
        background: transparent !important;
        color: color-mix(in srgb, var(--surface-1) 88%, transparent) !important;
        cursor: pointer !important;
        padding: 0 !important;
        font-size: 12px !important;
        font-weight: 850 !important;
      }

      .cp-auth-link:hover {
        text-decoration: underline !important;
      }

      .cp-auth-submit {
        width: 100% !important;
        min-height: 54px !important;
        border: 0 !important;
        border-radius: 7px !important;
        background: var(--brand-black) !important;
        color: var(--surface-1) !important;
        cursor: pointer !important;
        font-size: 14px !important;
        font-weight: 950 !important;
        box-shadow: 0 20px 44px rgba(0,0,0,.24) !important;
        transition:
          transform .22s cubic-bezier(.16,1,.3,1),
          background .22s ease,
          box-shadow .22s ease !important;
      }

      .cp-auth-submit:hover {
        transform: translateY(-2px) !important;
        background: var(--brand-black) !important;
        box-shadow: 0 26px 58px rgba(0,0,0,.30) !important;
      }

      .cp-auth-submit:disabled {
        opacity: .48 !important;
        cursor: not-allowed !important;
        pointer-events: none !important;
      }

      .cp-auth-bottom-text {
        margin: 0 !important;
        text-align: center !important;
        color: color-mix(in srgb, var(--surface-1) 58%, transparent) !important;
        font-size: 12px !important;
      }

      .cp-auth-bottom-text button {
        border: 0 !important;
        background: transparent !important;
        color: var(--surface-1) !important;
        cursor: pointer !important;
        font-size: 12px !important;
        font-weight: 850 !important;
        padding: 0 3px !important;
      }

      .cp-auth-bottom-text button:hover {
        text-decoration: underline !important;
      }

      .cp-auth-form-box .cp-inline-message {
        background: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        border-color: color-mix(in srgb, var(--surface-1) 14%, transparent) !important;
        color: color-mix(in srgb, var(--surface-1) 88%, transparent) !important;
      }

      .cp-auth-form-box .cp-inline-message.error {
        color: #ffd7ce !important;
        background: rgba(194,65,12,.16) !important;
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent) !important;
      }

      .cp-auth-form-box .cp-inline-message.success {
        color: var(--success-bg) !important;
        background: rgba(255,138,61,.16) !important;
        border-color: color-mix(in srgb, var(--surface-1) 12%, transparent) !important;
      }

      .cp-auth-form-box .cp-field-error {
        background: rgba(194,65,12,.20) !important;
        border-color: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        color: #ffd7ce !important;
      }

      .cp-auth-form-box .cp-password-strength {
        display: inline-flex !important;
        width: fit-content !important;
        border-radius: 999px !important;
        border: 1px solid color-mix(in srgb, var(--surface-1) 12%, transparent) !important;
        background: color-mix(in srgb, var(--surface-1) 10%, transparent) !important;
        color: color-mix(in srgb, var(--surface-1) 78%, transparent) !important;
        padding: 5px 8px !important;
        font-size: 10px !important;
        font-weight: 850 !important;
      }

      .cp-auth-form-box .cp-password-strength.strong {
        color: var(--success-bg) !important;
        background: rgba(255,138,61,.18) !important;
      }

      @media (max-width: 1180px) {
        .cp-auth-image-side h2 {
          font-size: clamp(48px, 6vw, 82px) !important;
        }

        .cp-auth-kicker {
          font-size: clamp(30px, 3.6vw, 52px) !important;
        }

        .cp-auth-image-side p {
          font-size: 16px !important;
        }

        .cp-auth-form-box {
          width: min(410px, 100%) !important;
        }
      }

      @media (max-width: 980px) {
        .cp-auth-photo-stage {
          min-height: 100vh !important;
          overflow-y: auto !important;
        }

        .cp-auth-top-logo {
          left: 24px !important;
          right: auto !important;
          top: 22px !important;
        }

        .cp-auth-image-side {
          display: none !important;
        }

        .cp-auth-glass-pane {
          position: relative !important;
          width: 100% !important;
          min-height: 100vh !important;
          transform: none !important;
          padding: 104px 24px 32px !important;
        }

        .cp-auth-form-box {
          max-height: none !important;
          width: min(460px, 100%) !important;
        }
      }

      @media (max-width: 640px) {
        .cp-auth-glass-pane {
          padding: 96px 22px 28px !important;
        }

        .cp-auth-clean-grid {
          grid-template-columns: 1fr !important;
        }

        .cp-auth-title h1 {
          font-size: 36px !important;
        }

        .cp-auth-row {
          align-items: flex-start !important;
        }
      }

      @media (max-width: 520px) {
        .cp-auth-top-logo {
          padding: 8px 12px 8px 8px !important;
        }

        .cp-auth-logo-mark {
          width: 34px !important;
          height: 34px !important;
          font-size: 20px !important;
        }

        .cp-auth-logo-text strong {
          font-size: 13px !important;
        }

        .cp-auth-logo-text small {
          display: none !important;
        }

        .cp-auth-form-box {
          padding: 18px 4px !important;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .cp-auth-glass-pane,
        .cp-auth-image-side,
        .cp-auth-brand-chip,
        .cp-auth-image-side h2,
        .cp-auth-kicker,
        .cp-auth-image-side p,
        .cp-auth-floating-words span,
        .cp-auth-form-motion {
          animation: none !important;
          transition-duration: .01ms !important;
          transform: none !important;
        }
      }


      /* ============================================================
         COURSE CATALOGUE / MY COURSES / COURSE DETAIL ADDITIONS
         ============================================================ */

      .cp-account-menu-divider {
        height: 1px;
        margin: 7px 5px;
        background: var(--line);
      }

      .cp-account-menu button.is-active {
        color: var(--forest-800);
        background: rgba(255,106,0,.09);
      }

      .cp-courses-page,
      .cp-course-detail-page,
      .cp-my-courses-page {
        min-height: calc(100vh - 156px);
        padding-top: 46px;
      }

      .cp-courses-page .cp-listing-hero,
      .cp-my-courses-page .cp-my-classes-head {
        position: relative;
      }

      .cp-courses-page .cp-listing-hero:after {
        content: "";
        display: block;
        width: 88px;
        height: 3px;
        margin-top: 24px;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--forest-800), var(--sage-500));
      }

      .cp-course-filter-panel {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--line);
        border-radius: 24px;
        background:
          radial-gradient(circle at 100% 0, rgba(255,138,61,.18), transparent 34%),
          color-mix(in srgb, var(--surface-1) 82%, transparent);
        box-shadow: var(--shadow-sm);
        backdrop-filter: blur(18px);
      }

      .cp-course-filter-panel:before {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 4px;
        background: linear-gradient(180deg, var(--forest-800), var(--sage-500));
      }

      .cp-course-filter-panel > * {
        position: relative;
        z-index: 1;
        min-width: 0;
      }

      .cp-course-filter-panel label > span,
      .cp-course-filter-panel .cp-search-shell > span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 900;
      }

      .cp-course-filter-panel .cp-input {
        width: 100%;
        max-width: none;
      }

      .cp-premium-class-grid,
      .cp-course-grid,
      .cp-my-course-grid {
        align-items: stretch;
      }

      .cp-course-grid > div,
      .cp-my-course-grid > div {
        display: flex;
        min-width: 0;
      }

      .cp-course-card,
      .cp-my-course-grid .cp-class-card {
        width: 100%;
        min-width: 0;
        min-height: 100%;
      }

      .cp-course-card {
        border-color: rgba(255,106,0,.14);
      }

      .cp-course-card:hover {
        border-color: rgba(255,106,0,.30);
      }

      .cp-course-card .cp-class-tag,
      .cp-my-course-grid .cp-class-tag {
        margin-bottom: 0;
      }

      .cp-course-card .cp-meta,
      .cp-my-course-grid .cp-meta {
        width: 100%;
      }

      .cp-course-card .cp-meta span,
      .cp-my-course-grid .cp-meta span {
        min-width: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        text-align: center;
        line-height: 1.35;
      }

      .cp-course-card > .cp-btn,
      .cp-my-course-grid .cp-form-actions {
        margin-top: auto;
      }

      .cp-course-card:focus-visible,
      .cp-my-course-grid .cp-class-card:focus-visible {
        outline: 3px solid rgba(255,106,0,.24);
        outline-offset: 4px;
      }

      .cp-my-courses-page .cp-portal-summary {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }

      .cp-my-courses-page .cp-portal-card {
        position: relative;
        min-width: 0;
        overflow: hidden;
      }

      .cp-my-courses-page .cp-portal-card:before {
        content: "";
        position: absolute;
        right: -34px;
        top: -34px;
        width: 92px;
        height: 92px;
        border-radius: 999px;
        background: rgba(255,138,61,.13);
      }

      .cp-my-courses-page .cp-portal-card > * {
        position: relative;
        z-index: 1;
      }

      .cp-my-courses-page .cp-session-filter {
        width: 100%;
      }

      .cp-my-courses-page .cp-session-filter label {
        min-width: 0;
      }

      .cp-my-courses-page .cp-session-filter .cp-input {
        width: 100%;
      }

      .cp-my-course-grid .cp-class-card {
        padding: 20px;
      }

      .cp-my-course-grid .cp-my-class-registered {
        overflow-wrap: anywhere;
      }

      .cp-my-course-grid .cp-my-class-actions {
        align-items: stretch;
      }

      .cp-my-course-grid .cp-my-class-actions .cp-btn {
        min-height: 42px;
      }

      .cp-course-detail-page .cp-detail-layout {
        grid-template-columns: minmax(0, 1fr) minmax(290px, 350px);
      }

      .cp-course-detail-page .cp-detail-main-card,
      .cp-course-detail-page .cp-detail-side-card {
        min-width: 0;
      }

      .cp-course-detail-page .cp-detail-main-card > h3 {
        margin-top: 28px;
      }

      .cp-course-detail-page .cp-detail-stat-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .cp-course-detail-page .cp-module-card {
        min-width: 0;
      }

      .cp-course-detail-page .cp-module-card details,
      .cp-course-detail-page .cp-module-card summary {
        min-width: 0;
      }

      .cp-course-detail-page .cp-module-card summary {
        cursor: pointer;
      }

      .cp-course-detail-page .cp-detail-side-card {
        top: 96px;
      }

      .cp-course-detail-page .cp-detail-action-stack .cp-btn:disabled {
        opacity: .55;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      .cp-course-detail-page .cp-trainer-card {
        min-width: 0;
      }

      .cp-course-detail-page .cp-trainer-card > div {
        min-width: 0;
      }

      .cp-course-detail-page .cp-trainer-card p,
      .cp-course-detail-page .cp-trainer-card strong {
        overflow-wrap: anywhere;
      }

      .cp-dynamic-enroll-form {
        width: min(820px, 100%);
      }

      .cp-dynamic-enroll-form .cp-form {
        min-width: 0;
      }

      .cp-dynamic-enroll-form .cp-input {
        width: 100%;
      }

      .cp-dynamic-enroll-form button:disabled,
      .cp-course-detail-page button:disabled,
      .cp-my-courses-page button:disabled {
        opacity: .55;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      .cp-icon-btn {
        width: 40px;
        height: 40px;
        flex: 0 0 40px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--line);
        border-radius: 13px;
        background: color-mix(in srgb, var(--surface-1) 90%, transparent);
        color: var(--forest-800);
        cursor: pointer;
        transition:
          transform .2s var(--ease),
          background .2s var(--ease),
          border-color .2s var(--ease),
          color .2s var(--ease);
      }

      .cp-icon-btn:hover {
        transform: translateY(-2px);
        border-color: var(--line-strong);
        background: var(--surface-1);
      }

      .cp-spin {
        animation: cpSpin .8s linear infinite;
      }

      @media (max-width: 1080px) {
        .cp-my-courses-page .cp-portal-summary {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .cp-course-detail-page .cp-detail-layout {
          grid-template-columns: minmax(0, 1fr) 310px;
        }

        .cp-course-filter-panel {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
      }

      @media (max-width: 900px) {
        .cp-course-detail-page .cp-detail-layout {
          grid-template-columns: minmax(0, 1fr);
        }

        .cp-course-detail-page .cp-detail-side-card {
          position: static;
        }

        .cp-course-grid,
        .cp-my-course-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .cp-course-detail-page .cp-detail-stat-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .cp-my-courses-page .cp-session-filter {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }

        .cp-my-courses-page .cp-session-filter > button {
          width: 100%;
        }
      }

      @media (max-width: 680px) {
        .cp-courses-page,
        .cp-course-detail-page,
        .cp-my-courses-page {
          padding-top: 34px;
        }

        .cp-course-filter-panel,
        .cp-my-courses-page .cp-session-filter {
          grid-template-columns: minmax(0, 1fr) !important;
          padding: 15px !important;
          border-radius: 19px;
        }

        .cp-course-filter-panel > div[style*="grid-column"] {
          grid-column: auto !important;
          align-items: stretch;
          flex-direction: column;
        }

        .cp-course-filter-panel > div[style*="grid-column"] > div,
        .cp-course-filter-panel > div[style*="grid-column"] > button {
          width: 100%;
        }

        .cp-course-filter-panel > div[style*="grid-column"] > div > button {
          flex: 1 1 150px;
        }

        .cp-course-grid,
        .cp-my-course-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        .cp-my-courses-page .cp-portal-summary {
          grid-template-columns: minmax(0, 1fr) !important;
        }

        .cp-my-courses-page .cp-my-classes-head {
          align-items: flex-start;
          flex-direction: column;
        }

        .cp-my-courses-page .cp-my-classes-head > div:last-child {
          width: 100%;
        }

        .cp-my-courses-page .cp-my-classes-head > div:last-child > button {
          flex: 1 1 160px;
        }

        .cp-course-detail-page .cp-detail-stat-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        .cp-course-detail-page .cp-detail-hero-meta {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .cp-course-detail-page .cp-detail-hero-meta span {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .cp-course-card .cp-meta,
        .cp-my-course-grid .cp-meta {
          grid-template-columns: minmax(0, 1fr) !important;
        }

        .cp-course-card .cp-meta span,
        .cp-my-course-grid .cp-meta span {
          justify-content: flex-start;
        }
      }

      @media (max-width: 480px) {
        .cp-course-detail-page .cp-detail-hero-meta {
          grid-template-columns: minmax(0, 1fr);
        }

        .cp-course-card,
        .cp-my-course-grid .cp-class-card {
          border-radius: 20px;
        }

        .cp-my-course-grid .cp-my-class-actions {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
        }

        .cp-my-course-grid .cp-my-class-actions .cp-btn {
          width: 100%;
        }
      }


      /* ========================================================
         SSP LIVE + MORPHQORE BRAND AND APPEARANCE MENU
      ======================================================== */

      .cp-logo {
        flex: 0 1 auto;
        min-width: 0;
        gap: 14px;
      }

      .cp-ssp-brand,
      .cp-morph-brand {
        display: inline-flex;
        align-items: center;
        min-width: 0;
      }

      .cp-ssp-brand {
        gap: 10px;
        flex: 0 0 auto;
      }

      .cp-brand-divider {
        width: 1px;
        height: 34px;
        flex: 0 0 1px;
        background: var(--line);
      }

      .cp-morph-brand {
        position: relative;
        width: 145px;
        height: 40px;
        overflow: hidden;
        flex: 0 0 145px;
      }

      .cp-morph-logo {
        position: absolute;
        inset: 50% auto auto 0;
        display: block;
        width: 100%;
        max-height: 38px;
        object-fit: contain;
        object-position: left center;
        transform: translateY(-50%);
      }

      html[data-theme="light"] .cp-morph-logo--dark,
      html[data-theme="dark"] .cp-morph-logo--light {
        display: none;
      }

      .cp-logo-text span,
      .cp-footer-morph span {
        color: var(--brand-orange);
      }

      .cp-theme-control {
        position: relative;
        flex: 0 0 auto;
      }

      .cp-theme-trigger {
        min-height: 44px;
        display: inline-flex;
        align-items: center;
        gap: 9px;
        border: 1px solid var(--line);
        border-radius: 999px;
        padding: 6px 11px 6px 7px;
        color: var(--text-primary);
        background: color-mix(in srgb, var(--surface-1) 90%, transparent);
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          transform .22s var(--ease),
          border-color .22s var(--ease),
          background .22s var(--ease),
          box-shadow .22s var(--ease);
      }

      .cp-theme-trigger:hover,
      .cp-theme-trigger.is-open {
        transform: translateY(-1px);
        border-color: rgba(255, 106, 0, .44);
        box-shadow: 0 14px 34px rgba(17, 17, 17, .12);
      }

      .cp-theme-trigger-icon,
      .cp-theme-menu-head-icon,
      .cp-theme-option-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--brand-orange);
        background: var(--accent-subtle);
        border: 1px solid var(--accent-border);
      }

      .cp-theme-trigger-icon {
        width: 31px;
        height: 31px;
        flex: 0 0 31px;
        border-radius: 999px;
      }

      .cp-theme-trigger-copy {
        display: grid;
        min-width: 66px;
        text-align: left;
        line-height: 1.08;
      }

      .cp-theme-trigger-copy small {
        color: var(--text-muted);
        font-size: 9px;
        font-weight: 700;
        letter-spacing: .35px;
      }

      .cp-theme-trigger-copy strong {
        margin-top: 3px;
        color: var(--text-strong);
        font-size: 12px;
        font-weight: 800;
      }

      .cp-theme-trigger-chevron {
        color: var(--text-muted);
        transition: transform .22s var(--ease);
      }

      .cp-theme-trigger.is-open .cp-theme-trigger-chevron {
        transform: rotate(180deg);
      }

      .cp-theme-menu {
        position: absolute;
        top: calc(100% + 13px);
        right: 0;
        z-index: 420;
        width: min(320px, calc(100vw - 28px));
        padding: 10px;
        border: 1px solid var(--line);
        border-radius: 22px;
        color: var(--text-primary);
        background: color-mix(in srgb, var(--surface-elevated) 96%, transparent);
        box-shadow: 0 30px 90px rgba(0, 0, 0, .22);
        backdrop-filter: blur(24px) saturate(130%);
      }

      .cp-theme-menu:before {
        content: "";
        position: absolute;
        top: -7px;
        right: 26px;
        width: 13px;
        height: 13px;
        border-left: 1px solid var(--line);
        border-top: 1px solid var(--line);
        background: var(--surface-elevated);
        transform: rotate(45deg);
      }

      .cp-theme-menu-head {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 9px 9px 13px;
        border-bottom: 1px solid var(--line);
      }

      .cp-theme-menu-head-icon,
      .cp-theme-option-icon {
        width: 36px;
        height: 36px;
        flex: 0 0 36px;
        border-radius: 12px;
      }

      .cp-theme-menu-head > span:last-child,
      .cp-theme-option-copy {
        min-width: 0;
        display: grid;
        text-align: left;
      }

      .cp-theme-menu-head strong,
      .cp-theme-option-copy strong {
        color: var(--text-strong);
        font-size: 13px;
        font-weight: 800;
      }

      .cp-theme-menu-head small,
      .cp-theme-option-copy small {
        margin-top: 3px;
        color: var(--text-muted);
        font-size: 10px;
        line-height: 1.3;
      }

      .cp-theme-options {
        display: grid;
        gap: 6px;
        padding-top: 8px;
      }

      .cp-theme-option {
        width: 100%;
        display: grid;
        grid-template-columns: 36px minmax(0, 1fr) 24px;
        align-items: center;
        gap: 10px;
        border: 1px solid transparent;
        border-radius: 15px;
        padding: 9px;
        color: var(--text-primary);
        background: transparent;
        cursor: pointer;
        transition:
          background .18s ease,
          border-color .18s ease,
          transform .18s ease;
      }

      .cp-theme-option:hover {
        transform: translateX(2px);
        background: var(--surface-3);
      }

      .cp-theme-option.is-active {
        border-color: rgba(255, 106, 0, .32);
        background: var(--accent-subtle);
      }

      .cp-theme-option.is-active .cp-theme-option-icon {
        color: #ffffff;
        border-color: var(--brand-orange);
        background: var(--brand-orange);
      }

      .cp-theme-option-check {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--brand-orange);
      }

      .cp-theme-option:disabled {
        cursor: wait;
        opacity: .64;
      }

      .cp-account-menu-divider {
        height: 1px;
        margin: 6px 4px;
        background: var(--line);
      }

      .cp-account-menu button.is-active {
        color: var(--brand-orange);
        background: var(--accent-subtle);
      }

      .cp-footer {
        color: var(--text-muted);
        background: color-mix(in srgb, var(--surface-1) 88%, transparent);
        border-top-color: var(--line);
      }

      .cp-footer-brand-pair {
        display: inline-flex;
        align-items: center;
        gap: 9px;
      }

      .cp-footer-brand-pair > strong:first-child {
        color: var(--text-strong);
      }

      .cp-footer-brand-divider {
        width: 1px;
        height: 18px;
        background: var(--line);
      }

      .cp-footer-morph {
        color: var(--text-strong);
        font-size: 12px;
        font-weight: 900;
        letter-spacing: .5px;
      }


      /* ========================================================
         FOOTER CONTACT + MORPHQORE LINK
      ======================================================== */
      .cp-footer {
        display: block;
        padding: 0;
        color: var(--text-muted);
        background:
          radial-gradient(circle at 10% 0%, rgba(255,106,0,.12), transparent 32%),
          color-mix(in srgb, var(--surface-1) 94%, var(--page-bg));
        border-top: 1px solid var(--line);
      }

      .cp-footer-main {
        display: grid;
        grid-template-columns: minmax(240px, 1.5fr) minmax(180px, .75fr) minmax(180px, .75fr);
        gap: clamp(28px, 5vw, 72px);
        align-items: start;
        width: min(1180px, calc(100% - 36px));
        margin: 0 auto;
        padding: clamp(38px, 5vw, 62px) 0 clamp(30px, 4vw, 44px);
      }

      .cp-footer-brand-block {
        max-width: 460px;
      }

      .cp-footer-brand-block p {
        max-width: 410px;
        margin: 16px 0 0;
        color: var(--text-muted);
        font-size: 13px;
        line-height: 1.75;
      }

      .cp-footer-brand-pair {
        display: inline-flex;
        align-items: center;
        gap: 11px;
      }

      .cp-footer-brand-pair > strong:first-child {
        color: var(--text-strong);
        font-size: 16px;
        font-weight: 800;
        letter-spacing: -.25px;
      }

      .cp-footer-brand-divider {
        width: 1px;
        height: 22px;
        background: var(--line);
      }

      .cp-footer-morph {
        color: var(--text-strong);
        font-size: 14px;
        font-weight: 900;
        letter-spacing: .55px;
      }

      .cp-footer-morph span {
        color: var(--brand-orange);
      }

      .cp-footer-contact-block {
        display: grid;
        gap: 10px;
      }

      .cp-footer-label {
        color: var(--text-strong);
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 1.15px;
        text-transform: uppercase;
      }

      .cp-footer-contact-block a {
        width: fit-content;
        color: var(--text-primary);
        font-size: 14px;
        font-weight: 600;
        line-height: 1.5;
        text-decoration: none;
        text-underline-offset: 4px;
        transition:
          color .2s var(--ease),
          transform .2s var(--ease),
          text-decoration-color .2s var(--ease);
      }

      .cp-footer-contact-block a:hover,
      .cp-footer-contact-block a:focus-visible {
        color: var(--brand-orange);
        text-decoration: underline;
        text-decoration-color: var(--brand-orange);
        transform: translateY(-1px);
        outline: none;
      }

      .cp-footer-bottom {
        display: flex;
        justify-content: space-between;
        gap: 18px;
        width: min(1180px, calc(100% - 36px));
        margin: 0 auto;
        padding: 18px 0 22px;
        color: var(--text-muted);
        border-top: 1px solid var(--line);
        font-size: 12px;
      }

      html[data-theme="dark"] .cp-footer {
        background:
          radial-gradient(circle at 10% 0%, rgba(255,106,0,.14), transparent 34%),
          #111111;
      }

      @media (max-width: 820px) {
        .cp-footer-main {
          grid-template-columns: 1fr 1fr;
        }

        .cp-footer-brand-block {
          grid-column: 1 / -1;
          max-width: 560px;
        }
      }

      @media (max-width: 560px) {
        .cp-footer-main {
          grid-template-columns: 1fr;
          gap: 28px;
          width: min(100% - 30px, 1180px);
          padding-top: 34px;
        }

        .cp-footer-brand-block {
          grid-column: auto;
        }

        .cp-footer-bottom {
          flex-direction: column;
          width: min(100% - 30px, 1180px);
          padding-bottom: 20px;
        }
      }

      /* ========================================================
         DARK THEME SURFACE POLISH
      ======================================================== */

      html[data-theme="dark"] .crystal-pro-page {
        background:
          radial-gradient(circle at 12% -10%, rgba(255, 106, 0, .17), transparent 34%),
          radial-gradient(circle at 92% 4%, rgba(255, 138, 61, .09), transparent 32%),
          linear-gradient(180deg, var(--page-bg) 0%, #101010 50%, #0d0d0d 100%);
      }

      html[data-theme="dark"] .crystal-pro-page:before {
        opacity: .2;
        filter: saturate(1) contrast(1.12);
      }

      html[data-theme="dark"] .crystal-pro-page:after {
        background:
          radial-gradient(circle at 50% 0%, rgba(255, 106, 0, .055), transparent 40%),
          linear-gradient(180deg, rgba(13, 13, 13, .72), rgba(13, 13, 13, .82) 42%, rgba(13, 13, 13, .94));
      }

      html[data-theme="dark"] .cp-nav {
        background: color-mix(in srgb, var(--surface-1) 84%, transparent);
        border-bottom-color: var(--line);
      }

      html[data-theme="dark"] :is(
        .cp-account-trigger,
        .cp-account-menu,
        .cp-theme-trigger,
        .cp-theme-menu,
        .cp-nav-secondary
      ) {
        background: color-mix(in srgb, var(--surface-elevated) 94%, transparent);
      }

      html[data-theme="dark"] :is(
        input,
        textarea,
        select,
        .cp-input,
        .cp-textarea,
        .cp-select
      ) {
        color: var(--text-primary);
        background-color: var(--surface-2);
      }

      html[data-theme="dark"] :is(input, textarea)::placeholder {
        color: #7f7f7f;
      }

      html[data-theme="dark"] img {
        color-scheme: dark;
      }

      @media (max-width: 1180px) {
        .cp-morph-brand {
          width: 118px;
          flex-basis: 118px;
        }

        .cp-theme-trigger-copy {
          display: none;
        }

        .cp-theme-trigger {
          padding-right: 8px;
        }
      }

      @media (max-width: 760px) {
        .cp-morph-brand {
          width: 105px;
          flex-basis: 105px;
        }

        .cp-brand-divider {
          height: 30px;
        }
      }

      @media (max-width: 640px) {
        .cp-logo {
          width: 100%;
          justify-content: center;
        }

        .cp-theme-control,
        .cp-theme-trigger {
          width: 100%;
        }

        .cp-theme-trigger {
          justify-content: center;
        }

        .cp-theme-trigger-copy {
          display: grid;
        }

        .cp-theme-menu {
          left: 0;
          right: auto;
          width: 100%;
        }

        .cp-theme-menu:before {
          left: 50%;
          right: auto;
          transform: translateX(-50%) rotate(45deg);
        }
      }

      @media (max-width: 430px) {
        .cp-morph-brand {
          width: 92px;
          flex-basis: 92px;
        }

        .cp-logo-text {
          font-size: 19px;
        }

        .cp-logo-mark {
          width: 34px;
          height: 34px;
          border-radius: 12px;
        }
      }

    `}</style>
  );
}