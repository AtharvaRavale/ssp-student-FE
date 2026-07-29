// import { useState } from "react";
// import { publicTrainerApi } from "../../../api/masterclassApi";
// import TermsConsentBox, {
//   getTermsValidationMessage,
//   isTermsSubmitDisabled,
//   useTermsConsent,
// } from "../../../components/TermsConsentBox";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { InlineMessage } from "./UiBlocks.jsx";
// import { SimpleFormHeader, toDateInputValue } from "./AuthPages.jsx";

// export function CareerPage() {
//   const [form, setForm] = useState({
//     full_name: "",
//     email: "",
//     phone: "",
//     bio: "",
//     teaching_experience: "",
//     expertise_tags_text: "",
//     linkedin_url: "",
//     portfolio_url: "",
//   });
//   const [photo, setPhoto] = useState(null);
//   const [resume, setResume] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);
//   const termsConsent = useTermsConsent({
//     uiPage: "career_page",
//     flow: "career_application",
//   });

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setMessage("");
//     setSuccess(false);

//     const termsError = getTermsValidationMessage(termsConsent);
//     if (termsError) {
//       setMessage(termsError);
//       return;
//     }

//     setLoading(true);

//     try {
//       const payload = new FormData();
//       Object.entries(form).forEach(([key, value]) =>
//         payload.append(key, value || ""),
//       );
//       payload.append("application_type", "permanent");
//       if (photo) {
//         payload.append("headshot", photo);
//         payload.append("photo", photo);
//       }
//       if (resume) payload.append("resume", resume);
//       const termsPayload = termsConsent.buildPayload();
//       if (termsPayload)
//         payload.append("terms_condition", JSON.stringify(termsPayload));

//       const { data } = await publicTrainerApi.apply(payload);
//       setSuccess(true);
//       setMessage(data?.detail || "Application submitted successfully.");
//       setForm({
//         full_name: "",
//         email: "",
//         phone: "",
//         bio: "",
//         teaching_experience: "",
//         expertise_tags_text: "",
//         linkedin_url: "",
//         portfolio_url: "",
//       });
//       setPhoto(null);
//       setResume(null);
//     } catch (error) {
//       setMessage(
//         getApiErrorMessage(error, "Could not submit trainer application."),
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="cp-page-wrap">
//       <section className="cp-container cp-auth-shell">
//         <div className="cp-form-card cp-career-card">
//           <SimpleFormHeader label="Career" title="Teach with SSPLive" />

//           <form className="cp-form" onSubmit={submit}>
//             <div className="cp-career-step">
//               <div className="cp-step-heading">
//                 <small>1</small>
//                 <h2>Profile files</h2>
//               </div>
//               <div className="cp-upload-grid">
//                 <label className="cp-file-drop">
//                   <strong>Photo</strong>
//                   <span>{photo?.name || "Choose file"}</span>
//                   <small>PNG, JPG up to 2 MB</small>
//                   <input
//                     type="file"
//                     accept="image/png,image/jpeg"
//                     onChange={(event) =>
//                       setPhoto(event.target.files?.[0] || null)
//                     }
//                   />
//                 </label>
//                 <label className="cp-file-drop">
//                   <strong>Resume</strong>
//                   <span>{resume?.name || "Choose file"}</span>
//                   <small>PDF, DOC, DOCX up to 5 MB</small>
//                   <input
//                     type="file"
//                     accept=".pdf,.doc,.docx"
//                     onChange={(event) =>
//                       setResume(event.target.files?.[0] || null)
//                     }
//                   />
//                 </label>
//               </div>
//               <label className="cp-field full">
//                 <span>Application type</span>
//                 <input
//                   className="cp-input"
//                   value="Permanent Trainer Review"
//                   readOnly
//                 />
//               </label>
//             </div>

//             <div className="cp-career-step">
//               <div className="cp-step-heading">
//                 <small>2</small>
//                 <h2>Basic information</h2>
//               </div>
//               <div className="cp-form-grid">
//                 <label className="cp-field">
//                   <span>Full name</span>
//                   <input
//                     className="cp-input"
//                     type="text"
//                     value={form.full_name}
//                     onChange={(event) =>
//                       update("full_name", event.target.value)
//                     }
//                     placeholder="Enter full name"
//                     required
//                   />
//                 </label>
//                 <label className="cp-field">
//                   <span>Email</span>
//                   <input
//                     className="cp-input"
//                     type="email"
//                     value={form.email}
//                     onChange={(event) => update("email", event.target.value)}
//                     placeholder="Enter email"
//                     required
//                   />
//                 </label>
//                 <label className="cp-field full">
//                   <span>Phone</span>
//                   <input
//                     className="cp-input"
//                     type="tel"
//                     value={form.phone}
//                     onChange={(event) => update("phone", event.target.value)}
//                     placeholder="Enter mobile number"
//                   />
//                 </label>
//               </div>
//             </div>

//             <div className="cp-career-step">
//               <div className="cp-step-heading">
//                 <small>3</small>
//                 <h2>Professional profile</h2>
//               </div>
//               <div className="cp-form-grid">
//                 <label className="cp-field full">
//                   <span>Professional summary</span>
//                   <textarea
//                     className="cp-input cp-textarea"
//                     value={form.bio}
//                     onChange={(event) => update("bio", event.target.value)}
//                     placeholder="Short professional background"
//                   />
//                 </label>
//                 <label className="cp-field full">
//                   <span>Teaching experience</span>
//                   <textarea
//                     className="cp-input cp-textarea"
//                     value={form.teaching_experience}
//                     onChange={(event) =>
//                       update("teaching_experience", event.target.value)
//                     }
//                     placeholder="Teaching, mentoring or training experience"
//                   />
//                 </label>
//                 <label className="cp-field full">
//                   <span>Expertise / skills</span>
//                   <input
//                     className="cp-input"
//                     type="text"
//                     value={form.expertise_tags_text}
//                     onChange={(event) =>
//                       update("expertise_tags_text", event.target.value)
//                     }
//                     placeholder="Python, Django, React, Data Science"
//                   />
//                 </label>
//               </div>
//             </div>

//             <div className="cp-career-step">
//               <div className="cp-step-heading">
//                 <small>4</small>
//                 <h2>Professional links</h2>
//               </div>
//               <div className="cp-form-grid">
//                 <label className="cp-field">
//                   <span>LinkedIn URL</span>
//                   <input
//                     className="cp-input"
//                     type="url"
//                     value={form.linkedin_url}
//                     onChange={(event) =>
//                       update("linkedin_url", event.target.value)
//                     }
//                     placeholder="https://linkedin.com/in/..."
//                   />
//                 </label>
//                 <label className="cp-field">
//                   <span>Portfolio URL</span>
//                   <input
//                     className="cp-input"
//                     type="url"
//                     value={form.portfolio_url}
//                     onChange={(event) =>
//                       update("portfolio_url", event.target.value)
//                     }
//                     placeholder="https://yourportfolio.com"
//                   />
//                 </label>
//               </div>
//             </div>

//             <TermsConsentBox consent={termsConsent} />
//             <InlineMessage type={success ? "success" : "error"}>
//               {message}
//             </InlineMessage>
//             <div className="cp-form-actions full">
//               <button
//                 className="cp-btn cp-btn-solid"
//                 type="submit"
//                 disabled={loading || isTermsSubmitDisabled(termsConsent)}
//               >
//                 {loading ? "Submitting..." : "Submit application"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </section>
//     </main>
//   );
// }


import { useState } from "react";
import { motion } from "framer-motion";
import { publicTrainerApi } from "../../../api/masterclassApi";
import TermsConsentBox, {
  getTermsValidationMessage,
  isTermsSubmitDisabled,
  useTermsConsent,
} from "../../../components/TermsConsentBox";
import { getApiErrorMessage } from "../../../utils/apiError";
import { InlineMessage } from "./UiBlocks.jsx";

export function CareerPage() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    bio: "",
    teaching_experience: "",
    expertise_tags_text: "",
    linkedin_url: "",
    portfolio_url: "",
  });

  const [photo, setPhoto] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const termsConsent = useTermsConsent({
    uiPage: "career_page",
    flow: "career_application",
  });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMessage("");
    setSuccess(false);
  };

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    setSuccess(false);

    const termsError = getTermsValidationMessage(termsConsent);
    if (termsError) {
      setMessage(termsError);
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();

      Object.entries(form).forEach(([key, value]) =>
        payload.append(key, value || ""),
      );

      payload.append("application_type", "permanent");

      if (photo) {
        payload.append("headshot", photo);
        payload.append("photo", photo);
      }

      if (resume) payload.append("resume", resume);

      const termsPayload = termsConsent.buildPayload();
      if (termsPayload) {
        payload.append("terms_condition", JSON.stringify(termsPayload));
      }

      const { data } = await publicTrainerApi.apply(payload);

      setSuccess(true);
      setMessage(data?.detail || "Application submitted successfully.");

      setForm({
        full_name: "",
        email: "",
        phone: "",
        bio: "",
        teaching_experience: "",
        expertise_tags_text: "",
        linkedin_url: "",
        portfolio_url: "",
      });

      setPhoto(null);
      setResume(null);
    } catch (error) {
      setMessage(
        getApiErrorMessage(error, "Could not submit trainer application."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="cp-page-wrap">
      <section className="cp-container">
        <motion.div
          className="cp-career-hero"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="cp-section-label">Teach with SSP Live</span>
          <h1>Apply to become a trainer</h1>
          <p>
            Share your teaching profile, expertise, professional links and
            supporting files. Admin will review your trainer application and
            continue the onboarding flow.
          </p>

          <div className="cp-career-badges">
            <span>Permanent trainer review</span>
            <span>Profile verification</span>
            <span>Expertise-based onboarding</span>
          </div>
        </motion.div>

        <motion.div
          className="cp-form-card cp-career-card is-premium"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <form className="cp-form" onSubmit={submit}>
            <div className="cp-career-step">
              <div className="cp-step-heading">
                <small>1</small>
                <h2>Profile files</h2>
              </div>

              <div className="cp-upload-grid">
                <label className="cp-file-drop">
                  <strong>Photo</strong>
                  <span>{photo?.name || "Choose file"}</span>
                  <small>PNG, JPG up to 2 MB</small>
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={(event) =>
                      setPhoto(event.target.files?.[0] || null)
                    }
                  />
                </label>

                <label className="cp-file-drop">
                  <strong>Resume</strong>
                  <span>{resume?.name || "Choose file"}</span>
                  <small>PDF, DOC, DOCX up to 5 MB</small>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(event) =>
                      setResume(event.target.files?.[0] || null)
                    }
                  />
                </label>
              </div>

              <label className="cp-field full">
                <span>Application type</span>
                <input
                  className="cp-input"
                  value="Permanent Trainer Review"
                  readOnly
                />
              </label>
            </div>

            <div className="cp-career-step">
              <div className="cp-step-heading">
                <small>2</small>
                <h2>Basic information</h2>
              </div>

              <div className="cp-form-grid">
                <label className="cp-field">
                  <span>Full name</span>
                  <input
                    className="cp-input"
                    type="text"
                    value={form.full_name}
                    onChange={(event) =>
                      update("full_name", event.target.value)
                    }
                    placeholder="Enter full name"
                    required
                  />
                </label>

                <label className="cp-field">
                  <span>Email</span>
                  <input
                    className="cp-input"
                    type="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    placeholder="Enter email"
                    required
                  />
                </label>

                <label className="cp-field full">
                  <span>Phone</span>
                  <input
                    className="cp-input"
                    type="tel"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="Enter mobile number"
                  />
                </label>
              </div>
            </div>

            <div className="cp-career-step">
              <div className="cp-step-heading">
                <small>3</small>
                <h2>Professional profile</h2>
              </div>

              <div className="cp-form-grid">
                <label className="cp-field full">
                  <span>Professional summary</span>
                  <textarea
                    className="cp-input cp-textarea"
                    value={form.bio}
                    onChange={(event) => update("bio", event.target.value)}
                    placeholder="Short professional background"
                  />
                </label>

                <label className="cp-field full">
                  <span>Teaching experience</span>
                  <textarea
                    className="cp-input cp-textarea"
                    value={form.teaching_experience}
                    onChange={(event) =>
                      update("teaching_experience", event.target.value)
                    }
                    placeholder="Teaching, mentoring or training experience"
                  />
                </label>

                <label className="cp-field full">
                  <span>Expertise / skills</span>
                  <input
                    className="cp-input"
                    type="text"
                    value={form.expertise_tags_text}
                    onChange={(event) =>
                      update("expertise_tags_text", event.target.value)
                    }
                    placeholder="Python, Django, React, Data Science"
                  />
                </label>
              </div>
            </div>

            <div className="cp-career-step">
              <div className="cp-step-heading">
                <small>4</small>
                <h2>Professional links</h2>
              </div>

              <div className="cp-form-grid">
                <label className="cp-field">
                  <span>LinkedIn URL</span>
                  <input
                    className="cp-input"
                    type="url"
                    value={form.linkedin_url}
                    onChange={(event) =>
                      update("linkedin_url", event.target.value)
                    }
                    placeholder="https://linkedin.com/in/..."
                  />
                </label>

                <label className="cp-field">
                  <span>Portfolio URL</span>
                  <input
                    className="cp-input"
                    type="url"
                    value={form.portfolio_url}
                    onChange={(event) =>
                      update("portfolio_url", event.target.value)
                    }
                    placeholder="https://yourportfolio.com"
                  />
                </label>
              </div>
            </div>

            <TermsConsentBox consent={termsConsent} />

            <InlineMessage type={success ? "success" : "error"}>
              {message}
            </InlineMessage>

            <div className="cp-form-actions full">
              <button
                className="cp-btn cp-btn-solid"
                type="submit"
                disabled={loading || isTermsSubmitDisabled(termsConsent)}
              >
                {loading ? "Submitting..." : "Submit application"}
              </button>
            </div>
          </form>
        </motion.div>
      </section>
    </main>
  );
}