import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { publicLeadApi } from "../api/masterclassApi";
import TermsConsentBox, {
  getTermsValidationMessage,
  isTermsSubmitDisabled,
  useTermsConsent,
} from "./TermsConsentBox";

const STORAGE_KEY = "ssplive_public_inquiry_submitted_v4";
const AUTH_KEYS = ["mc_access", "mc_refresh"];

const POPUP_DELAY_MS = 60 * 1000;
const POPUP_RETRY_MS = 10 * 1000;

const pageNameMap = {
  "/": "home page",
  "/masterclasses": "classlist page",
  "/why-ssplive": "why ssplive page",
};

const getPageName = (pathname = "") => {
  if (/^\/classes\/[^/]+/.test(pathname)) return "class detail page";
  return pageNameMap[pathname] || "public page";
};

const getCurrentFrontendUrl = () => {
  if (typeof window === "undefined") return "";
  return window.location.href;
};

const hasAuthSession = () =>
  AUTH_KEYS.some((key) => {
    try {
      return Boolean(localStorage.getItem(key));
    } catch {
      return false;
    }
  });

const hasSubmittedInquiry = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

const saveSubmittedInquiry = (payload) => {
  try {
    localStorage.setItem(STORAGE_KEY, "true");
    localStorage.setItem(
      "ssplive_public_inquiry_details_v4",
      JSON.stringify(payload),
    );
  } catch {
    // localStorage can be blocked. Component state still prevents popup in this visit.
  }
};

export default function InquiryPopup() {
  const location = useLocation();

  const isAuthorized = useMemo(() => hasAuthSession(), []);
  const [submitted, setSubmitted] = useState(() => hasSubmittedInquiry());
  const [visible, setVisible] = useState(false);
  const [retryTick, setRetryTick] = useState(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const termsConsent = useTermsConsent({
    uiPage: "lead_form",
    flow: "lead_form",
    enabled: visible,
  });

  const shouldAsk = useCallback(
    () => !hasSubmittedInquiry() && !hasAuthSession(),
    [],
  );

  useEffect(() => {
    if (isAuthorized || submitted || visible) return undefined;

    const popupTimer = window.setTimeout(
      () => {
        if (shouldAsk()) setVisible(true);
      },
      retryTick === 0 ? POPUP_DELAY_MS : POPUP_RETRY_MS,
    );

    return () => window.clearTimeout(popupTimer);
  }, [isAuthorized, retryTick, shouldAsk, submitted, visible]);

  if (isAuthorized || submitted || !visible) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStatus("");
  };

  const closeForNow = () => {
    setVisible(false);
    setRetryTick((value) => value + 1);
    setStatus("");
  };

  const submitInquiry = async (event) => {
    event.preventDefault();

    const termsError = getTermsValidationMessage(termsConsent);
    if (termsError) {
      setStatus(termsError);
      return;
    }

    setSubmitting(true);
    setStatus("");

    const message =
      form.message.trim() || "I want to know more about this class";
    const termsPayload = termsConsent.buildPayload();

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message,
      frontend_url: getCurrentFrontendUrl(),
      source: "website_popup",
      stage: "new",
      consent: true,
      notes: message,
      interested_topics: [getPageName(location.pathname)],
      utm_source: getCurrentFrontendUrl(),
      details: {
        source: "website_popup",
        page_name: getPageName(location.pathname),
        page_path: location.pathname,
        frontend_url: getCurrentFrontendUrl(),
      },
      ...(termsPayload ? { terms_condition: termsPayload } : {}),
    };

    try {
      await publicLeadApi.create(payload);

      saveSubmittedInquiry(payload);
      setSubmitted(true);
      setVisible(false);
    } catch (error) {
      setStatus(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Unable to submit. Please check details and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="inquiry-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-popup-title"
    >
      <div className="inquiry-popup-card inquiry-popup-card-small">
        <button
          type="button"
          className="inquiry-popup-close"
          aria-label="Close inquiry form"
          onClick={closeForNow}
        >
          ×
        </button>

        <div className="inquiry-popup-content inquiry-popup-content-small">
          <span className="accent-label">GET CLASS UPDATES</span>
          <h2 id="inquiry-popup-title">Find the right live class</h2>
          <p>Share your details. Our team will guide you.</p>
        </div>

        <form
          className="inquiry-popup-form inquiry-popup-form-small"
          onSubmit={submitInquiry}
        >
          <label>
            Full Name
            <input
              type="text"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Mobile Number
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="Your mobile number"
              required
            />
          </label>

          <label>
            Message
            <textarea
              rows="3"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Which class are you interested in?"
            />
          </label>

          <TermsConsentBox consent={termsConsent} />

          {status ? <p className="inquiry-popup-error">{status}</p> : null}

          <div className="inquiry-popup-actions">
            <button
              className="btn btn-primary inquiry-submit-btn"
              disabled={submitting || isTermsSubmitDisabled(termsConsent)}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>

            <button
              type="button"
              className="btn btn-secondary inquiry-cancel-btn"
              onClick={closeForNow}
            >
              Later
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
