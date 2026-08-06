// import { useEffect, useMemo, useRef, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   getStoredAccessToken,
//   publicSessionApi,
//   studentApi,
//   getStoredStudent,
// } from "../../../api/masterclassApi";
// import {
//   mapSessionToCard,
//   normalizeEnrollmentItems,
//   toDisplayLabel,
// } from "../../../pages/public/home/sessionUtils.js";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { AnimIn } from "./animation.jsx";
// import {
//   DynamicEnrollmentForm,
//   normalizeRegistrationFields,
// } from "./DynamicEnrollmentForm.jsx";
// import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";
// import {
//   asArray,
//   buildClassDetailUrl,
//   firstValue,
//   formatDurationLabel,
//   formatLongDateTime,
//   formatPrice,
//   formatSessionDate,
//   formatSessionTime,
//   getCoTrainerName,
//   getEnrollmentFromResponse,
//   getEnrollmentId,
//   getFormResponseEntries,
//   getHotPoints,
//   getInstructorName,
//   getSessionDescription,
//   getSessionTag,
//   getSessionTitle,
//   getSessionTopics,
//   isSessionLive,
// } from "./sessionUtils.js";

// const getFieldId = (field = {}) =>
//   field.id || field.key || field.name || field.label || "";

// const getPersonName = (person = {}) =>
//   firstValue(
//     person.full_name,
//     person.fullName,
//     person.name,
//     person.display_name,
//     person.email,
//     "",
//   );
  
// export function ClassDetailPage({ detailId, setPage }) {
//   const location = useLocation();
//   const queryParams = useMemo(
//     () => new URLSearchParams(location.search),
//     [location.search],
//   );
//   const queryMasterclassId = firstValue(
//     queryParams.get("masterclass_id"),
//     queryParams.get("session_id"),
//     queryParams.get("id"),
//     "",
//   );
//   const queryEnrollmentId = firstValue(
//     queryParams.get("enrollment_id"),
//     queryParams.get("my_class_id"),
//     "",
//   );
//   const effectiveDetailId = firstValue(detailId, queryMasterclassId);

//   const [session, setSession] = useState(null);
//   const [enrollmentContext, setEnrollmentContext] = useState(null);
//   const [checkingEnrollment, setCheckingEnrollment] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState("");
//   const [shareMessage, setShareMessage] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [formOpen, setFormOpen] = useState(false);
//   const formRef = useRef(null);

//   const isEnrolledView = Boolean(enrollmentContext);

//   useEffect(() => {
//     if (!effectiveDetailId) return;
//     setLoading(true);
//     setMessage("");
//     setShareMessage("");
//     setSuccess(false);
//     setFormOpen(false);

//     publicSessionApi
//       .detail(effectiveDetailId)
//       .then(({ data }) => setSession(data))
//       .catch((error) =>
//         setMessage(getApiErrorMessage(error, "Could not load class details.")),
//       )
//       .finally(() => setLoading(false));
//   }, [effectiveDetailId]);

//   useEffect(() => {
//     const token = getStoredAccessToken();

//     if (!effectiveDetailId || !token || !getStoredStudent()) {
//       setEnrollmentContext(null);
//       setCheckingEnrollment(false);
//       return undefined;
//     }

//     let mounted = true;
//     setCheckingEnrollment(true);

//     studentApi
//       .myEnrolledByMasterclass(effectiveDetailId)
//       .then(({ data }) => {
//         if (!mounted) return;
//         setEnrollmentContext(
//           getEnrollmentFromResponse(data, effectiveDetailId, queryEnrollmentId),
//         );
//       })
//       .catch(() => {
//         if (mounted) setEnrollmentContext(null);
//       })
//       .finally(() => mounted && setCheckingEnrollment(false));

//     return () => {
//       mounted = false;
//     };
//   }, [effectiveDetailId, queryEnrollmentId]);

//   const showEnrollmentForm = () => {
//     if (isEnrolledView) {
//       setSuccess(true);
//       setMessage("You are already enrolled in this masterclass.");
//       return;
//     }

//     setFormOpen(true);
//     setMessage("");
//     setSuccess(false);
//     window.setTimeout(
//       () =>
//         formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
//       80,
//     );
//   };

//   if (loading) {
//     return (
//       <main className="cp-section cp-detail-page-wrap">
//         <div className="cp-container">
//           <LoaderBlock label="Loading class details..." />
//         </div>
//       </main>
//     );
//   }

//   if (!session) {
//     return (
//       <main className="cp-section cp-detail-page-wrap">
//         <div className="cp-container">
//           <EmptyBlock
//             title="Class not found"
//             text="This masterclass is not available right now."
//           />
//         </div>
//       </main>
//     );
//   }

//   const card = mapSessionToCard(session, 0, {
//     color: "#0D9488",
//     colorEnd: "#0EA5E9",
//     bg: "rgba(13,148,136,.08)",
//     lightColor: "#99F6E4",
//     shadow: "rgba(13,148,136,.30)",
//   });
//   const enrollmentId = firstValue(
//     queryEnrollmentId,
//     enrollmentContext ? getEnrollmentId(enrollmentContext) : "",
//   );
//   const publicDetailUrl = buildClassDetailUrl(effectiveDetailId || card.id, {
//     masterclass_id: effectiveDetailId || card.id,
//   });
//   const absoluteDetailUrl =
//     typeof window === "undefined"
//       ? publicDetailUrl
//       : new URL(publicDetailUrl, window.location.origin).href;
//   const modules = asArray(session.modules || session.session_modules).filter(
//     (module) => module?.is_active !== false,
//   );
//   const hotPoints = getHotPoints(session);
//   const formFields = normalizeRegistrationFields(
//     session.registration_form_detail || session.registration_form,
//   );
//   const formResponseEntries = getFormResponseEntries(
//     enrollmentContext?.form_response || {},
//   );
//   const liveLink = firstValue(
//     enrollmentContext?.meeting_link,
//     enrollmentContext?.live_link,
//     enrollmentContext?.join_url,
//     session.meeting_link,
//     session.live_link,
//     session.join_url,
//   );
//   const canJoinLive = isEnrolledView && Boolean(liveLink) && isSessionLive(session);
//   const trainers = [
//     {
//       title: "Instructor",
//       detail: session.instructor_detail,
//       fallbackName: card.instructor,
//       photo:
//         session.instructor_photo ||
//         session.instructor_detail?.photo_url ||
//         session.instructor_detail?.photo,
//     },
//     {
//       title: "Co-trainer",
//       detail: session.co_trainer_detail,
//       fallbackName: card.coTrainer,
//       photo:
//         session.co_trainer_detail?.photo_url ||
//         session.co_trainer_detail?.photo,
//     },
//   ].filter((trainer) => trainer.detail || trainer.fallbackName);

//   const shareClass = async () => {
//     setShareMessage("");

//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title: card.title,
//           text: card.desc,
//           url: absoluteDetailUrl,
//         });
//         setShareMessage("Share sheet opened.");
//         return;
//       }

//       await navigator.clipboard.writeText(absoluteDetailUrl);
//       setShareMessage("Class link copied.");
//     } catch (_error) {
//       try {
//         await navigator.clipboard.writeText(absoluteDetailUrl);
//         setShareMessage("Class link copied.");
//       } catch (_copyError) {
//         setShareMessage("Copy this URL from address bar to share.");
//       }
//     }
//   };

//   return (
//     <main className="cp-section cp-detail-page-wrap">
//       <div className="cp-container">
//         <AnimIn>
//           <span className="cp-section-label">Class Detail</span>
//           <h1 className="cp-section-title">{card.title}</h1>
//         </AnimIn>

//         <div className="cp-detail-layout">
//           <section className="cp-detail-main-card">
//             <button
//               className="cp-share-icon-btn"
//               type="button"
//               onClick={shareClass}
//               aria-label="Share this class"
//               title="Share this class"
//             >
//               <svg viewBox="0 0 24 24" aria-hidden="true">
//                 <path d="M18 16.1c-.76 0-1.44.3-1.96.77L8.91 12.72c.05-.23.09-.47.09-.72s-.04-.49-.09-.72l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .25.04.49.09.72L8.04 9.83A3 3 0 1 0 8.04 14.17l7.12 4.18c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.9Z" />
//               </svg>
//             </button>
//             <span className="cp-class-tag">{card.tag}</span>
//             <p>{card.desc}</p>

//             <div className="cp-detail-stat-grid">
//               <div>
//                 <span>Date</span>
//                 <strong>{card.date}</strong>
//               </div>
//               <div>
//                 <span>Time</span>
//                 <strong>{card.time}</strong>
//               </div>
//               <div>
//                 <span>Duration</span>
//                 <strong>{card.duration}</strong>
//               </div>
//               <div>
//                 <span>Price</span>
//                 <strong>{card.price}</strong>
//               </div>
//               <div>
//                 <span>Seats</span>
//                 <strong>{card.seats}</strong>
//               </div>
//               <div>
//                 <span>Status</span>
//                 <strong>{toDisplayLabel(session.status || "Open")}</strong>
//               </div>
//             </div>

//             {isEnrolledView ? (
//               <div className="cp-enrolled-box">
//                 <div>
//                   <small>Enrollment</small>
//                   <strong>Already enrolled</strong>
//                   {enrollmentId ? <span>ID: {enrollmentId}</span> : null}
//                 </div>
//                 <p>
//                   Enroll button is hidden because this class is already linked
//                   with your student account.
//                 </p>
//               </div>
//             ) : null}

//             {formResponseEntries.length ? (
//               <>
//                 <h3>Your submitted details</h3>
//                 <div className="cp-response-grid">
//                   {formResponseEntries.map((item) => (
//                     <div key={item.key}>
//                       <span>{item.label}</span>
//                       <strong>{item.value}</strong>
//                     </div>
//                   ))}
//                 </div>
//               </>
//             ) : null}

//             <h3>What you will get</h3>
//             {hotPoints.length ? (
//               <div className="cp-detail-topic-list cp-hot-point-list">
//                 {hotPoints.map((point, index) => (
//                   <span key={`${point}-${index}`}>✓ {point}</span>
//                 ))}
//               </div>
//             ) : (
//               <p className="cp-muted-text">Highlights will be announced soon.</p>
//             )}

//             {modules.length ? (
//               <>
//                 <h3>Modules</h3>
//                 <div className="cp-module-list">
//                   {modules.map((module, index) => {
//                     const topics = asArray(
//                       module?.topics || module?.mapped_topics,
//                     ).filter((topic) => topic?.is_active !== false);
//                     return (
//                       <article
//                         className="cp-module-card"
//                         key={module?.id || module?.session_module_id || index}
//                       >
//                         <strong>
//                           {module?.name ||
//                             module?.module_name ||
//                             `Module ${index + 1}`}
//                         </strong>
//                         <p>
//                           {module?.description || module?.module_description || ""}
//                         </p>
//                         {topics.length ? (
//                           <ul>
//                             {topics.map((topic, topicIndex) => (
//                               <li
//                                 key={
//                                   topic?.id ||
//                                   topic?.session_module_topic_id ||
//                                   topicIndex
//                                 }
//                               >
//                                 {topic?.custom_name ||
//                                   topic?.name ||
//                                   topic?.topic_name ||
//                                   topic?.title ||
//                                   topic}
//                               </li>
//                             ))}
//                           </ul>
//                         ) : null}
//                       </article>
//                     );
//                   })}
//                 </div>
//               </>
//             ) : null}

//             {formFields.length && !isEnrolledView ? (
//               <>
//                 <h3>Registration form fields</h3>
//                 <div className="cp-form-field-preview">
//                   {formFields.map((field) => (
//                     <span key={getFieldId(field)}>
//                       {field.label || getFieldId(field)} · {field.type || "text"}
//                       {field.required ? " · required" : ""}
//                     </span>
//                   ))}
//                 </div>
//               </>
//             ) : null}
//           </section>

//           <aside className="cp-detail-side-card">
//             <h3>Session Info</h3>
//             <p>
//               <strong>Instructor:</strong> {card.instructor}
//             </p>
//             {card.coTrainer ? (
//               <p>
//                 <strong>Co-trainer:</strong> {card.coTrainer}
//               </p>
//             ) : null}
//             <p>
//               <strong>Seats:</strong> {card.seats}
//             </p>
//             <p>
//               <strong>Price:</strong> {card.price}
//             </p>
//             <p>
//               <strong>Schedule:</strong> {`${card.date} · ${card.time}`}
//             </p>
//             <p>
//               <strong>Duration:</strong> {card.duration}
//             </p>

//             {checkingEnrollment ? (
//               <p className="cp-muted-text">Checking enrollment...</p>
//             ) : null}

//             {trainers.length ? (
//               <div className="cp-trainer-list">
//                 {trainers.map((trainer) => {
//                   const name = getPersonName(trainer.detail) || trainer.fallbackName;
//                   return (
//                     <article className="cp-trainer-card" key={trainer.title}>
//                       {trainer.photo ? (
//                         <img src={trainer.photo} alt={name} />
//                       ) : (
//                         <span>{name.charAt(0).toUpperCase()}</span>
//                       )}
//                       <div>
//                         <small>{trainer.title}</small>
//                         <strong>{name}</strong>
//                         {trainer.detail?.role ? (
//                           <em>{String(trainer.detail.role).replaceAll("_", " ")}</em>
//                         ) : null}
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             ) : null}

//             <InlineMessage type={success ? "success" : "error"}>
//               {message}
//             </InlineMessage>
//             <InlineMessage type="success">{shareMessage}</InlineMessage>

//             <div className="cp-detail-action-stack">
//               {canJoinLive ? (
//                 <a
//                   className="cp-btn cp-btn-solid"
//                   href={liveLink}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   Join Live
//                 </a>
//               ) : null}

//               {!isEnrolledView && !formOpen && !checkingEnrollment ? (
//                 <button
//                   className="cp-btn cp-btn-solid"
//                   type="button"
//                   onClick={showEnrollmentForm}
//                 >
//                   Enroll Now
//                 </button>
//               ) : null}

//               {isEnrolledView && !canJoinLive ? (
//                 <button className="cp-btn cp-btn-light" type="button" disabled>
//                   Already Enrolled
//                 </button>
//               ) : null}


//               <button
//                 className="cp-btn cp-btn-light"
//                 type="button"
//                 onClick={() => setPage("masterclasses")}
//               >
//                 Browse More
//               </button>
//             </div>
//           </aside>
//         </div>

//         {formOpen && !isEnrolledView ? (
//           <section className="cp-enroll-form-shell" ref={formRef}>
//             <DynamicEnrollmentForm
//               session={session}
//               setPage={setPage}
//               onSuccess={(msg) => {
//                 setSuccess(true);
//                 setMessage(msg);
//               }}
//             />
//           </section>
//         ) : null}
//       </div>
//     </main>
//   );
// }


import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  getStoredAccessToken,
  getStoredStudent,
  publicSessionApi,
  studentApi,
} from "../../../api/masterclassApi";
import { getApiErrorMessage } from "../../../utils/apiError";
import { AnimIn } from "./animation.jsx";
import {
  DynamicEnrollmentForm,
  normalizeRegistrationFields,
} from "./DynamicEnrollmentForm.jsx";
import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";
import {
  asArray,
  buildClassDetailUrl,
  firstValue,
  getEnrollmentFromResponse,
  getEnrollmentId,
  getFormResponseEntries,
  getHotPoints,
  isSessionLive,
  mapSessionToCard,
  toDisplayLabel,
} from "./sessionUtils.js";
import { resolveMedia } from "../../../utils/sessionDisplay.js";
const getFieldId = (field = {}) =>
  field.id || field.key || field.name || field.label || "";

const getPersonName = (person = {}) =>
  firstValue(
    person.full_name,
    person.fullName,
    person.name,
    person.display_name,
    person.email,
    "",
  );

export function ClassDetailPage({ detailId, setPage }) {
  const location = useLocation();

  const queryParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );

  const queryMasterclassId = firstValue(
    queryParams.get("masterclass_id"),
    queryParams.get("session_id"),
    queryParams.get("id"),
    "",
  );

  const queryEnrollmentId = firstValue(
    queryParams.get("enrollment_id"),
    queryParams.get("my_class_id"),
    "",
  );

  const effectiveDetailId = firstValue(detailId, queryMasterclassId);

  const [session, setSession] = useState(null);
  const [enrollmentContext, setEnrollmentContext] = useState(null);
  const [checkingEnrollment, setCheckingEnrollment] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const formRef = useRef(null);
  const isEnrolledView = Boolean(enrollmentContext);

  useEffect(() => {
    if (!effectiveDetailId) return;

    setLoading(true);
    setMessage("");
    setShareMessage("");
    setSuccess(false);
    setFormOpen(false);

    publicSessionApi
      .detail(effectiveDetailId)
      .then(({ data }) => setSession(data))
      .catch((error) =>
        setMessage(getApiErrorMessage(error, "Could not load class details.")),
      )
      .finally(() => setLoading(false));
  }, [effectiveDetailId]);

  useEffect(() => {
    const token = getStoredAccessToken();

    if (!effectiveDetailId || !token || !getStoredStudent()) {
      setEnrollmentContext(null);
      setCheckingEnrollment(false);
      return undefined;
    }

    let mounted = true;
    setCheckingEnrollment(true);

    studentApi
      .myEnrolledByMasterclass(effectiveDetailId)
      .then(({ data }) => {
        if (!mounted) return;

        setEnrollmentContext(
          getEnrollmentFromResponse(data, effectiveDetailId, queryEnrollmentId),
        );
      })
      .catch(() => {
        if (mounted) setEnrollmentContext(null);
      })
      .finally(() => mounted && setCheckingEnrollment(false));

    return () => {
      mounted = false;
    };
  }, [effectiveDetailId, queryEnrollmentId]);

  const showEnrollmentForm = () => {
    if (isEnrolledView) {
      setSuccess(true);
      setMessage("You are already enrolled in this masterclass.");
      return;
    }

    setFormOpen(true);
    setMessage("");
    setSuccess(false);

    window.setTimeout(
      () =>
        formRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      80,
    );
  };

  if (loading) {
    return (
      <main className="cp-section cp-detail-page-wrap">
        <div className="cp-container">
          <LoaderBlock label="Loading class details..." />
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="cp-section cp-detail-page-wrap">
        <div className="cp-container">
          <EmptyBlock
            title="Class not found"
            text="This masterclass is not available right now."
          />
        </div>
      </main>
    );
  }

  const card = mapSessionToCard(session, 0, {
    color: "#235347",
    colorEnd: "#8EB69B",
    bg: "rgba(35,83,71,.08)",
    lightColor: "#BFD4C5",
    shadow: "rgba(35,83,71,.28)",
  });
const detailBackgroundImage = resolveMedia(
  firstValue(
    session.background_image,
    session.background_image_url,
    session.poster_url,
    session.course_detail?.thumbnail_url,
    session.course_detail?.thumbnail,
    "",
  ),
);
  const enrollmentId = firstValue(
    queryEnrollmentId,
    enrollmentContext ? getEnrollmentId(enrollmentContext) : "",
  );

  const publicDetailUrl = buildClassDetailUrl(effectiveDetailId || card.id, {
    masterclass_id: effectiveDetailId || card.id,
  });

  const absoluteDetailUrl =
    typeof window === "undefined"
      ? publicDetailUrl
      : new URL(publicDetailUrl, window.location.origin).href;

  const modules = asArray(session.modules || session.session_modules).filter(
    (module) => module?.is_active !== false,
  );

  const hotPoints = getHotPoints(session);

  const formFields = normalizeRegistrationFields(
    session.registration_form_detail || session.registration_form,
  );

  const formResponseEntries = getFormResponseEntries(
    enrollmentContext?.form_response || {},
  );

  const liveLink = firstValue(
    enrollmentContext?.meeting_link,
    enrollmentContext?.live_link,
    enrollmentContext?.join_url,
    session.meeting_link,
    session.live_link,
    session.join_url,
  );

  const canJoinLive =
    isEnrolledView && Boolean(liveLink) && isSessionLive(session);

  const trainers = [
    {
      title: "Instructor",
      detail: session.instructor_detail,
      fallbackName: card.instructor,
      photo:
        session.instructor_photo ||
        session.instructor_detail?.photo_url ||
        session.instructor_detail?.photo,
    },
    {
      title: "Co-trainer",
      detail: session.co_trainer_detail,
      fallbackName: card.coTrainer,
      photo:
        session.co_trainer_detail?.photo_url ||
        session.co_trainer_detail?.photo,
    },
  ].filter((trainer) => trainer.detail || trainer.fallbackName);

  const shareClass = async () => {
    setShareMessage("");

    try {
      if (navigator.share) {
        await navigator.share({
          title: card.title,
          text: card.desc,
          url: absoluteDetailUrl,
        });

        setShareMessage("Share sheet opened.");
        return;
      }

      await navigator.clipboard.writeText(absoluteDetailUrl);
      setShareMessage("Class link copied.");
    } catch (_error) {
      try {
        await navigator.clipboard.writeText(absoluteDetailUrl);
        setShareMessage("Class link copied.");
      } catch (_copyError) {
        setShareMessage("Copy this URL from address bar to share.");
      }
    }
  };

  return (
    <main className="cp-section cp-detail-page-wrap">
      <div className="cp-container">
        <AnimIn>
 <section
    className={`cp-detail-hero ${
      detailBackgroundImage ? "has-background-image" : ""
    }`}
    style={
      detailBackgroundImage
        ? {
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(8, 28, 23, 0.92) 0%,
                rgba(8, 28, 23, 0.76) 42%,
                rgba(8, 28, 23, 0.45) 100%
              ),
              url("${detailBackgroundImage}")
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }
        : undefined
    }
  >            <span className="cp-section-label">Class detail</span>
            <h1 className="cp-section-title">{card.title}</h1>
            <p>{card.desc}</p>

            <div className="cp-detail-hero-meta">
              <span>{card.date}</span>
              <span>{card.time}</span>
              <span>{card.duration}</span>
              <span>{card.price}</span>
              <span>{card.seats} seats</span>
            </div>
          </section>
        </AnimIn>

        <div className="cp-detail-layout">
          <motion.section
            className="cp-detail-main-card is-premium"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              className="cp-share-icon-btn"
              type="button"
              onClick={shareClass}
              aria-label="Share this class"
              title="Share this class"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 16.1c-.76 0-1.44.3-1.96.77L8.91 12.72c.05-.23.09-.47.09-.72s-.04-.49-.09-.72l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .25.04.49.09.72L8.04 9.83A3 3 0 1 0 8.04 14.17l7.12 4.18c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.9Z" />
              </svg>
            </button>

            <span className="cp-class-tag">{card.tag}</span>
            <p>{card.desc}</p>

            <div className="cp-detail-stat-grid">
              <div>
                <span>Date</span>
                <strong>{card.date}</strong>
              </div>
              <div>
                <span>Time</span>
                <strong>{card.time}</strong>
              </div>
              <div>
                <span>Duration</span>
                <strong>{card.duration}</strong>
              </div>
              <div>
                <span>Price</span>
                <strong>{card.price}</strong>
              </div>
              <div>
                <span>Seats</span>
                <strong>{card.seats}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{toDisplayLabel(session.status || "Open")}</strong>
              </div>
            </div>

            {isEnrolledView ? (
              <div className="cp-enrolled-box">
                <div>
                  <small>Enrollment</small>
                  <strong>Already enrolled</strong>
                  {enrollmentId ? <span>ID: {enrollmentId}</span> : null}
                </div>
                <p>
                  Enroll button is hidden because this class is already linked
                  with your student account.
                </p>
              </div>
            ) : null}

            {formResponseEntries.length ? (
              <>
                <h3>Your submitted details</h3>
                <div className="cp-response-grid">
                  {formResponseEntries.map((item) => (
                    <div key={item.key}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </>
            ) : null}

            <h3>What you will get</h3>
            {hotPoints.length ? (
              <div className="cp-detail-topic-list cp-hot-point-list">
                {hotPoints.map((point, index) => (
                  <span key={`${point}-${index}`}>✓ {point}</span>
                ))}
              </div>
            ) : (
              <p className="cp-muted-text">Highlights will be announced soon.</p>
            )}

            {modules.length ? (
              <>
                <h3>Modules</h3>
                <div className="cp-module-list">
                  {modules.map((module, index) => {
                    const topics = asArray(
                      module?.topics || module?.mapped_topics,
                    ).filter((topic) => topic?.is_active !== false);

                    return (
                      <article
                        className="cp-module-card"
                        key={module?.id || module?.session_module_id || index}
                      >
                        <strong>
                          {module?.name ||
                            module?.module_name ||
                            `Module ${index + 1}`}
                        </strong>
                        <p>
                          {module?.description ||
                            module?.module_description ||
                            ""}
                        </p>

                        {topics.length ? (
                          <ul>
                            {topics.map((topic, topicIndex) => (
                              <li
                                key={
                                  topic?.id ||
                                  topic?.session_module_topic_id ||
                                  topicIndex
                                }
                              >
                                {topic?.custom_name ||
                                  topic?.name ||
                                  topic?.topic_name ||
                                  topic?.title ||
                                  topic}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              </>
            ) : null}

            {formFields.length && !isEnrolledView ? (
              <>
                <h3>Registration form fields</h3>
                <div className="cp-form-field-preview">
                  {formFields.map((field) => (
                    <span key={getFieldId(field)}>
                      {field.label || getFieldId(field)} ·{" "}
                      {field.type || "text"}
                      {field.required ? " · required" : ""}
                    </span>
                  ))}
                </div>
              </>
            ) : null}
          </motion.section>

          <motion.aside
            className="cp-detail-side-card is-premium"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <h3>Session Info</h3>

            <p>
              <strong>Instructor:</strong> {card.instructor}
            </p>

            {card.coTrainer ? (
              <p>
                <strong>Co-trainer:</strong> {card.coTrainer}
              </p>
            ) : null}

            <p>
              <strong>Seats:</strong> {card.seats}
            </p>
            <p>
              <strong>Price:</strong> {card.price}
            </p>
            <p>
              <strong>Schedule:</strong> {`${card.date} · ${card.time}`}
            </p>
            <p>
              <strong>Duration:</strong> {card.duration}
            </p>

            {checkingEnrollment ? (
              <p className="cp-muted-text">Checking enrollment...</p>
            ) : null}

            {trainers.length ? (
              <div className="cp-trainer-list">
                {trainers.map((trainer) => {
                  const name =
                    getPersonName(trainer.detail) || trainer.fallbackName;

                  return (
                    <article className="cp-trainer-card" key={trainer.title}>
                      {trainer.photo ? (
                        <img src={trainer.photo} alt={name} />
                      ) : (
                        <span>{name.charAt(0).toUpperCase()}</span>
                      )}

                      <div>
                        <small>{trainer.title}</small>
                        <strong>{name}</strong>
                        {trainer.detail?.role ? (
                          <em>
                            {String(trainer.detail.role).replaceAll("_", " ")}
                          </em>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}

            <InlineMessage type={success ? "success" : "error"}>
              {message}
            </InlineMessage>
            <InlineMessage type="success">{shareMessage}</InlineMessage>

            <div className="cp-detail-action-stack">
              {canJoinLive ? (
                <a
                  className="cp-btn cp-btn-solid"
                  href={liveLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join Live
                </a>
              ) : null}

              {!isEnrolledView && !formOpen && !checkingEnrollment ? (
                <button
                  className="cp-btn cp-btn-solid"
                  type="button"
                  onClick={showEnrollmentForm}
                >
                  Enroll Now
                </button>
              ) : null}

              {isEnrolledView && !canJoinLive ? (
                <button className="cp-btn cp-btn-light" type="button" disabled>
                  Already Enrolled
                </button>
              ) : null}

              <button
                className="cp-btn cp-btn-light"
                type="button"
                onClick={() => setPage("masterclasses")}
              >
                Browse More
              </button>
            </div>
          </motion.aside>
        </div>

        {formOpen && !isEnrolledView ? (
          <section className="cp-enroll-form-shell" ref={formRef}>
            <DynamicEnrollmentForm
              session={session}
              setPage={setPage}
              onSuccess={(msg) => {
                setSuccess(true);
                setMessage(msg);
              }}
            />
          </section>
        ) : null}
      </div>
    </main>
  );
}