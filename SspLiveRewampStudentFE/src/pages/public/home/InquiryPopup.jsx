// import { useEffect, useState } from "react";
// import {
//   getStoredStudent,
//   publicLeadApi,
// } from "../../../api/masterclassApi";
// import TermsConsentBox, {
//   getTermsValidationMessage,
//   useTermsConsent,
// } from "../../../components/TermsConsentBox";
// import { getApiErrorMessage } from "../../../utils/apiError";

// export const INQUIRY_STORAGE_KEY = "ssplive_public_inquiry_submitted_crystal_v1";
// export const INQUIRY_DETAILS_KEY = "ssplive_public_inquiry_details_crystal_v1";
// export const INQUIRY_FIRST_DELAY_MS = 10 * 1000;
// export const INQUIRY_RETRY_DELAY_MS = 60 * 1000;

// export const getCurrentFrontendUrl = () =>
//   typeof window === "undefined" ? "" : window.location.href;

// export const inquiryPageName = (page = "", pathname = "") => {
//   if (/^\/(classes|masterclasses)\/[^/]+/.test(pathname) || page === "detail")
//     return "class detail page";
//   if (page === "masterclasses" || pathname === "/masterclasses")
//     return "classlist page";
//   if (page === "career" || pathname === "/career") return "career page";
//   if (page === "home" || pathname === "/") return "home page";
//   return "public page";
// };

// export const hasStoredInquiry = () => {
//   try {
//     return localStorage.getItem(INQUIRY_STORAGE_KEY) === "true";
//   } catch (_error) {
//     return false;
//   }
// };

// export const saveStoredInquiry = (payload) => {
//   try {
//     localStorage.setItem(INQUIRY_STORAGE_KEY, "true");
//     localStorage.setItem(INQUIRY_DETAILS_KEY, JSON.stringify(payload));
//   } catch (_error) {
//     // Browser storage can be blocked. Component state still hides it this visit.
//   }
// };

// export function InquiryPopup({ page }) {
//   const [authed, setAuthed] = useState(() => Boolean(getStoredStudent()));
//   const [submitted, setSubmitted] = useState(() => hasStoredInquiry());
//   const [visible, setVisible] = useState(false);
//   const [retryTick, setRetryTick] = useState(0);
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [status, setStatus] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const termsConsent = useTermsConsent({
//     uiPage: "lead_form",
//     flow: "lead_form",
//     enabled: visible,
//   });

//   const blockedPages = [
//     "login",
//     "register",
//     "change-password",
//     "my-classes",
//     "not-found",
//   ];
//   const shouldAsk = () =>
//     !blockedPages.includes(page) && !hasStoredInquiry() && !getStoredStudent();

//   useEffect(() => {
//     const refreshAuth = () => {
//       const hasUser = Boolean(getStoredStudent());
//       setAuthed(hasUser);
//       if (hasUser) setVisible(false);
//     };
//     window.addEventListener("ssp_student_auth_changed", refreshAuth);
//     window.addEventListener("storage", refreshAuth);
//     return () => {
//       window.removeEventListener("ssp_student_auth_changed", refreshAuth);
//       window.removeEventListener("storage", refreshAuth);
//     };
//   }, []);

//   useEffect(() => {
//     if (authed || submitted || visible || blockedPages.includes(page))
//       return undefined;
//     const delay =
//       retryTick === 0 ? INQUIRY_FIRST_DELAY_MS : INQUIRY_RETRY_DELAY_MS;
//     const timer = window.setTimeout(() => {
//       if (shouldAsk()) setVisible(true);
//     }, delay);
//     return () => window.clearTimeout(timer);
//   }, [authed, submitted, visible, retryTick, page]);

//   if (authed || submitted || !visible || blockedPages.includes(page))
//     return null;

//   const updateField = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setStatus("");
//   };

//   const closeForNow = () => {
//     setVisible(false);
//     setRetryTick((value) => value + 1);
//     setStatus("");
//   };

//   const submitInquiry = async (event) => {
//     event.preventDefault();
//     const termsError = getTermsValidationMessage(termsConsent);
//     if (termsError) {
//       setStatus(termsError);
//       return;
//     }

//     setSubmitting(true);
//     setStatus("");

//     const pathname =
//       typeof window === "undefined" ? "" : window.location.pathname;
//     const frontendUrl = getCurrentFrontendUrl();
//     const pageName = inquiryPageName(page, pathname);
//     const message =
//       form.message.trim() || "I want to know more about this class";

//     const termsPayload = termsConsent.buildPayload();

//     const payload = {
//       name: form.name.trim(),
//       email: form.email.trim(),
//       phone: form.phone.trim(),
//       message,
//       frontend_url: frontendUrl,
//       source: "website_popup",
//       stage: "new",
//       consent: true,
//       notes: message,
//       interested_topics: [pageName],
//       utm_source: frontendUrl,
//       details: {
//         source: "website_popup",
//         page_name: pageName,
//         page_path: pathname,
//         experience: message,
//         frontend_url: frontendUrl,
//       },
//       ...(termsPayload ? { terms_condition: termsPayload } : {}),
//     };

//     try {
//       await publicLeadApi.create(payload);
//       saveStoredInquiry(payload);
//       setSubmitted(true);
//       setVisible(false);
//     } catch (error) {
//       setStatus(
//         getApiErrorMessage(
//           error,
//           "Unable to submit. Please check details and try again.",
//         ),
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const submitDisabled =
//     submitting ||
//     termsConsent.loading ||
//     Boolean(termsConsent.error) ||
//     (termsConsent.hasRequiredTerms && !termsConsent.accepted);

//   return (
//     <div
//       className="cp-inquiry-overlay"
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="cp-inquiry-title"
//     >
//       <div className="cp-inquiry-card">
//         <button
//           type="button"
//           className="cp-inquiry-close"
//           aria-label="Close inquiry form"
//           onClick={closeForNow}
//         >
//           ×
//         </button>
//         <div className="cp-inquiry-copy">
//           <span className="cp-section-label">Get Class Updates</span>
//           <h2 id="cp-inquiry-title">Find the right live class</h2>
//           <p>Share your details. Our team will guide you.</p>
//         </div>
//         <form className="cp-inquiry-form" onSubmit={submitInquiry}>
//           <label>
//             <span>Full Name</span>
//             <input
//               className="cp-input"
//               type="text"
//               value={form.name}
//               onChange={(event) => updateField("name", event.target.value)}
//               placeholder="Your name"
//               required
//             />
//           </label>
//           <label>
//             <span>Email</span>
//             <input
//               className="cp-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => updateField("email", event.target.value)}
//               placeholder="you@example.com"
//               required
//             />
//           </label>
//           <label>
//             <span>Mobile Number</span>
//             <input
//               className="cp-input"
//               type="tel"
//               value={form.phone}
//               onChange={(event) => updateField("phone", event.target.value)}
//               placeholder="Your mobile number"
//               required
//             />
//           </label>
//           <label className="full">
//             <span>Message</span>
//             <textarea
//               className="cp-input cp-textarea"
//               rows={3}
//               value={form.message}
//               onChange={(event) => updateField("message", event.target.value)}
//               placeholder="Which class are you interested in?"
//             />
//           </label>
//           <TermsConsentBox consent={termsConsent} />
//           {status ? <p className="cp-inquiry-error">{status}</p> : null}
//           <div className="cp-inquiry-actions">
//             <button
//               className="cp-btn cp-btn-solid"
//               type="submit"
//               disabled={submitDisabled}
//             >
//               {submitting ? "Submitting..." : "Submit"}
//             </button>
//             <button
//               className="cp-btn cp-btn-light"
//               type="button"
//               onClick={closeForNow}
//             >
//               Later
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getStoredStudent, publicLeadApi } from "../../../api/masterclassApi";
import TermsConsentBox, {
  getTermsValidationMessage,
  isTermsSubmitDisabled,
  useTermsConsent,
} from "../../../components/TermsConsentBox";
import { getApiErrorMessage } from "../../../utils/apiError";

export const INQUIRY_STORAGE_KEY =
  "ssplive_public_inquiry_submitted_crystal_v1";
export const INQUIRY_DETAILS_KEY =
  "ssplive_public_inquiry_details_crystal_v1";
export const INQUIRY_FIRST_DELAY_MS = 10 * 1000;
export const INQUIRY_RETRY_DELAY_MS = 60 * 1000;

export const getCurrentFrontendUrl = () =>
  typeof window === "undefined" ? "" : window.location.href;

export const inquiryPageName = (page = "", pathname = "") => {
  if (/^\/(classes|masterclasses)\/[^/]+/.test(pathname) || page === "detail") {
    return "class detail page";
  }

  if (page === "masterclasses" || pathname === "/masterclasses") {
    return "classlist page";
  }

  if (page === "career" || pathname === "/career") return "career page";
  if (page === "home" || pathname === "/") return "home page";

  return "public page";
};

export const hasStoredInquiry = () => {
  try {
    return localStorage.getItem(INQUIRY_STORAGE_KEY) === "true";
  } catch (_error) {
    return false;
  }
};

export const saveStoredInquiry = (payload) => {
  try {
    localStorage.setItem(INQUIRY_STORAGE_KEY, "true");
    localStorage.setItem(INQUIRY_DETAILS_KEY, JSON.stringify(payload));
  } catch (_error) {
    // Browser storage can be blocked. Component state still hides it this visit.
  }
};

export function InquiryPopup({ page }) {
  const [authed, setAuthed] = useState(() => Boolean(getStoredStudent()));
  const [submitted, setSubmitted] = useState(() => hasStoredInquiry());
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

  const blockedPages = [
    "login",
    "register",
    "change-password",
    "my-classes",
    "not-found",
  ];

  const shouldAsk = () =>
    !blockedPages.includes(page) && !hasStoredInquiry() && !getStoredStudent();

  useEffect(() => {
    const refreshAuth = () => {
      const hasUser = Boolean(getStoredStudent());
      setAuthed(hasUser);

      if (hasUser) setVisible(false);
    };

    window.addEventListener("ssp_student_auth_changed", refreshAuth);
    window.addEventListener("storage", refreshAuth);

    return () => {
      window.removeEventListener("ssp_student_auth_changed", refreshAuth);
      window.removeEventListener("storage", refreshAuth);
    };
  }, []);

  useEffect(() => {
    if (authed || submitted || visible || blockedPages.includes(page)) {
      return undefined;
    }

    const delay =
      retryTick === 0 ? INQUIRY_FIRST_DELAY_MS : INQUIRY_RETRY_DELAY_MS;

    const timer = window.setTimeout(() => {
      if (shouldAsk()) setVisible(true);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [authed, submitted, visible, retryTick, page]);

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

    const pathname =
      typeof window === "undefined" ? "" : window.location.pathname;
    const frontendUrl = getCurrentFrontendUrl();
    const pageName = inquiryPageName(page, pathname);
    const message =
      form.message.trim() || "I want to know more about this class";

    const termsPayload = termsConsent.buildPayload();

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message,
      frontend_url: frontendUrl,
      source: "website_popup",
      stage: "new",
      consent: true,
      notes: message,
      interested_topics: [pageName],
      utm_source: frontendUrl,
      details: {
        source: "website_popup",
        page_name: pageName,
        page_path: pathname,
        experience: message,
        frontend_url: frontendUrl,
      },
      ...(termsPayload ? { terms_condition: termsPayload } : {}),
    };

    try {
      await publicLeadApi.create(payload);

      saveStoredInquiry(payload);
      setSubmitted(true);
      setVisible(false);
    } catch (error) {
      setStatus(
        getApiErrorMessage(
          error,
          "Unable to submit. Please check details and try again.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const hidden =
    authed || submitted || blockedPages.includes(page) || !visible;

  const submitDisabled =
    submitting || isTermsSubmitDisabled(termsConsent);

  return (
    <AnimatePresence>
      {!hidden ? (
        <motion.div
          className="cp-inquiry-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cp-inquiry-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={closeForNow}
        >
          <motion.div
            className="cp-inquiry-card is-premium"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="cp-inquiry-close"
              aria-label="Close inquiry form"
              onClick={closeForNow}
            >
              ×
            </button>

            <div className="cp-inquiry-copy">
              <span className="cp-section-label">Class guidance</span>
              <h2 id="cp-inquiry-title">Find the right live class</h2>
              <p>
                Share your details and the team will guide you to the right
                masterclass.
              </p>
            </div>

            <form className="cp-inquiry-form" onSubmit={submitInquiry}>
              <label>
                <span>Full Name</span>
                <input
                  className="cp-input"
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                <span>Email</span>
                <input
                  className="cp-input"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                <span>Mobile Number</span>
                <input
                  className="cp-input"
                  type="tel"
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="Your mobile number"
                  required
                />
              </label>

              <label className="full">
                <span>Message</span>
                <textarea
                  className="cp-input cp-textarea"
                  rows={3}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Which class are you interested in?"
                />
              </label>

              <TermsConsentBox consent={termsConsent} />

              {status ? <p className="cp-inquiry-error">{status}</p> : null}

              <div className="cp-inquiry-actions">
                <button
                  className="cp-btn cp-btn-solid"
                  type="submit"
                  disabled={submitDisabled}
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>

                <button
                  className="cp-btn cp-btn-light"
                  type="button"
                  onClick={closeForNow}
                >
                  Later
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}