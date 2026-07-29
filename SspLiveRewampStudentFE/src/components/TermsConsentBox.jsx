import { useCallback, useEffect, useMemo, useState } from "react";
import { commonApi, getStoredTerms } from "../api/masterclassApi";

const DEFAULT_CHECKBOX_LABELS = {
  enrollment_page:
    "I have read and agree to the Student Data Terms & Conditions and Student Course Payment Terms & Conditions.",
  lead_form:
    "I agree to the Student Lead Form Terms & Conditions and consent to be contacted via phone, email, SMS or WhatsApp regarding courses, admissions, events and related services.",
  career_page:
    "I confirm that the information, profile photo, resume and documents submitted by me are accurate and genuine. I agree to the Trainer Terms & Conditions.",
  student_payment_page:
    "I agree to the Student Course Payment Terms & Conditions before making payment.",
};

export const VALID_TERMS_FLOWS = new Set([
  "class_enrollment",
  "lead_form",
  "career_application",
  "payment",
  "other",
]);

export const normalizeTermsFlow = (flow) =>
  VALID_TERMS_FLOWS.has(flow) ? flow : "other";

export const isTermsSubmitDisabled = (consent) =>
  Boolean(consent?.loading || consent?.error || (consent?.shouldRender && !consent?.accepted));

export const getCurrentSourceUrl = () =>
  typeof window === "undefined" ? "" : window.location.href;

const asArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.terms_conditions)) return data.terms_conditions;
  if (Array.isArray(data?.terms)) return data.terms;
  if (Array.isArray(data?.items)) return data.items;
  return [];
};

export const normalizeTermsResponse = (data) =>
  asArray(data).filter((term) => term && term.is_active !== false && term.active !== false);

export const getTermId = (term = {}) =>
  term.id ?? term.pk ?? term.term_id ?? term.terms_condition_id ?? term.termsConditionId;

const toComparableId = (value) => String(value ?? "");

const getAcceptedTermsForUiPage = (uiPage) => {
  const storedTerms = getStoredTerms();
  const acceptedIds = storedTerms?.accepted_terms_condition_ids || [];
  const pageAcceptedIds = storedTerms?.accepted_terms_by_ui_page?.[uiPage] || [];

  return new Set([...acceptedIds, ...pageAcceptedIds].map(toComparableId));
};

export const getPendingTermsForUiPage = (terms = [], uiPage = "") => {
  const accepted = getAcceptedTermsForUiPage(uiPage);
  return terms.filter((term) => !accepted.has(toComparableId(getTermId(term))));
};

export const getTermTitle = (term = {}) =>
  term.name || term.title || term.label || term.terms_name || `Terms #${getTermId(term) || ""}`;

const formatObject = (value) => {
  try {
    return JSON.stringify(value, null, 2);
  } catch (_error) {
    return String(value || "");
  }
};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const sanitizeHtml = (value = "") =>
  String(value)
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*("|')/gi, '$1="#"');

const looksLikeHtml = (value = "") => /<\/?[a-z][\s\S]*>/i.test(String(value));

const parseJsonMaybe = (value) => {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (!trimmed || (!trimmed.startsWith("{") && !trimmed.startsWith("["))) return value;
  try {
    return JSON.parse(trimmed);
  } catch (_error) {
    return value;
  }
};

const htmlFromString = (value = "") => {
  const stringValue = String(value || "").trim();
  if (!stringValue) return "";

  if (looksLikeHtml(stringValue)) return sanitizeHtml(stringValue);

  return `<p>${escapeHtml(stringValue).replace(/\n{2,}/g, "</p><p>").replace(/\n/g, "<br />")}</p>`;
};

const extractDirectHtmlFromObject = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return "";

  const directHtmlKeys = [
    "html",
    "content_html",
    "body_html",
    "description_html",
    "rendered_html",
  ];

  for (const key of directHtmlKeys) {
    if (typeof value[key] === "string" && value[key].trim()) {
      return htmlFromString(value[key]);
    }
  }

  const directContentKeys = ["content", "description", "body", "text", "details"];
  for (const key of directContentKeys) {
    if (typeof value[key] === "string" && value[key].trim() && looksLikeHtml(value[key])) {
      return htmlFromString(value[key]);
    }
  }

  return "";
};

const objectToHtml = (value) => {
  const parsed = parseJsonMaybe(value);

  if (parsed === null || parsed === undefined || parsed === "") return "";

  if (typeof parsed === "string" || typeof parsed === "number" || typeof parsed === "boolean") {
    return htmlFromString(parsed);
  }

  if (Array.isArray(parsed)) {
    return parsed
      .map((item) => objectToHtml(item))
      .filter(Boolean)
      .join("");
  }

  const directHtml = extractDirectHtmlFromObject(parsed);
  if (directHtml) return directHtml;

  return Object.entries(parsed)
    .map(([key, item]) => {
      const label = String(key || "").replace(/_/g, " ");
      const contentHtml = objectToHtml(item);
      if (!contentHtml) return "";
      return `<section><h5>${escapeHtml(label)}</h5>${contentHtml}</section>`;
    })
    .filter(Boolean)
    .join("");
};

const getTermRawContent = (term = {}) => {
  // Public terms API stores the detailed modal/page body in content_json.
  // Keep this first so the UI renders the admin-configured full terms,
  // not only a short description.
  return (
    term.content_json ??
    term.snapshot_content_json ??
    term.content_html ??
    term.html ??
    term.content ??
    term.description ??
    term.details ??
    term.body ??
    term.text ??
    term.content_text ??
    ""
  );
};

export const getTermContentText = (term = {}) => {
  const raw = getTermRawContent(term);

  if (!raw) return "Detailed terms will be shown here when configured from admin.";
  if (typeof raw === "object") return formatObject(raw);

  const value = String(raw);
  const parsed = parseJsonMaybe(value);
  if (parsed && typeof parsed === "object") return formatObject(parsed);

  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
};

export const getTermContentHtml = (term = {}) => {
  const raw = getTermRawContent(term);

  if (!raw) return "<p>Detailed terms will be shown here when configured from admin.</p>";

  const parsed = parseJsonMaybe(raw);
  const html = objectToHtml(parsed);
  if (html) return sanitizeHtml(html);

  return `<pre>${escapeHtml(formatObject(raw))}</pre>`;
};

export const buildTermsConditionPayload = ({ accepted = true, flow, terms = [] }) => {
  const ids = terms.map(getTermId).filter((id) => id !== undefined && id !== null);
  if (!ids.length) return null;

  return {
    accepted: Boolean(accepted),
    flow: normalizeTermsFlow(flow),
    source_url: getCurrentSourceUrl(),
    ids,
  };
};

export const useTermsConsent = ({ uiPage, flow, enabled = true, checkboxLabel = "" }) => {
  const [terms, setTerms] = useState([]);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(Boolean(enabled && uiPage));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled || !uiPage) {
      setLoading(false);
      setTerms([]);
      setError("");
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError("");
    setAccepted(false);

    commonApi
      .termsConditions({ ui_page: uiPage })
      .then(({ data }) => {
        if (!active) return;
        setTerms(normalizeTermsResponse(data));
      })
      .catch(() => {
        if (!active) return;
        setTerms([]);
        setError("Terms & Conditions could not be loaded. Please refresh and try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [enabled, uiPage]);

  const pendingTerms = useMemo(() => getPendingTermsForUiPage(terms, uiPage), [terms, uiPage]);
  const hasRequiredTerms = pendingTerms.length > 0;
  const shouldRender = loading || Boolean(error) || hasRequiredTerms;
  const effectiveCheckboxLabel =
    checkboxLabel ||
    pendingTerms.find((term) => term.checkbox_label)?.checkbox_label ||
    DEFAULT_CHECKBOX_LABELS[uiPage] ||
    "I have read and agree to the Terms & Conditions.";

  const buildPayload = useCallback(
    () => buildTermsConditionPayload({ accepted: true, flow, terms: pendingTerms }),
    [flow, pendingTerms],
  );

  return {
    uiPage,
    flow: normalizeTermsFlow(flow),
    terms,
    pendingTerms,
    accepted,
    setAccepted,
    loading,
    error,
    hasRequiredTerms,
    shouldRender,
    checkboxLabel: effectiveCheckboxLabel,
    buildPayload,
  };
};

export const getTermsValidationMessage = (consent) => {
  if (!consent) return "";
  if (consent.loading) return "Please wait while Terms & Conditions are loading.";
  if (consent.error) return consent.error;
  if (consent.shouldRender && !consent.accepted) {
    return "Please accept the Terms & Conditions before submitting.";
  }
  return "";
};

export default function TermsConsentBox({ consent, className = "" }) {
  const [modalOpen, setModalOpen] = useState(false);

  if (!consent?.shouldRender) return null;

  return (
    <div className={`terms-consent-box ${className}`.trim()}>
      {consent.loading ? <p className="terms-consent-muted">Loading Terms & Conditions...</p> : null}
      {consent.error ? <p className="terms-consent-error">{consent.error}</p> : null}

      {consent.hasRequiredTerms ? (
        <>
          <label className="terms-consent-checkbox">
            <input
              type="checkbox"
              checked={consent.accepted}
              onChange={(event) => consent.setAccepted(event.target.checked)}
              required
            />
            <span>{consent.checkboxLabel}</span>
          </label>

          <button type="button" className="terms-view-btn" onClick={() => setModalOpen(true)}>
            Visit Terms & Conditions
          </button>
        </>
      ) : null}

      {modalOpen ? (
        <div className="terms-modal-overlay" role="dialog" aria-modal="true">
          <div className="terms-modal-card">
            <button type="button" className="terms-modal-close" onClick={() => setModalOpen(false)}>
              ×
            </button>
            <span className="terms-modal-kicker">Terms & Conditions</span>
            <h3>Please review before submitting</h3>
            <div className="terms-modal-list">
              {consent.pendingTerms.map((term) => (
                <article className="terms-modal-item" key={getTermId(term)}>
                  <h4>{getTermTitle(term)}</h4>
                  <div
                    className="terms-modal-content"
                    dangerouslySetInnerHTML={{ __html: getTermContentHtml(term) }}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
