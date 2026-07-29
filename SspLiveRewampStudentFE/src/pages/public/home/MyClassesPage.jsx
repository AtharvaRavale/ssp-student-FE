// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getStoredAccessToken, getStoredStudent, studentApi } from "../../../api/masterclassApi";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";
// import { AnimIn } from "./animation.jsx";
// import {
//   buildClassDetailUrl,
//   getEnrollmentId,
//   getEnrollmentStatusLabel,
//   getFormResponseEntries,
//   getMasterclassIdFromEnrollment,
//   getSessionDescription,
//   getSessionTitle,
//   mapSessionToCard,
//   normalizeEnrollmentItems,
// } from "./sessionUtils.js";

// export function MyClassesPage({ setPage }) {
//   const navigate = useNavigate();
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState("");
//   const [shareMessage, setShareMessage] = useState("");

//   useEffect(() => {
//     if (!getStoredStudent()) {
//       navigate("/login", { replace: true });
//       return undefined;
//     }

//     let mounted = true;
//     setLoading(true);
//     setMessage("");
//     setShareMessage("");

//     studentApi
//       .myEnrolled()
//       .then(async ({ data }) => {
//         const enrolledItems = asArray(data);
//         const enrichedItems = await Promise.all(
//           enrolledItems.map(async (item) => {
//             const masterclassId = getMasterclassIdFromEnrollment(item);
//             if (!masterclassId) return item;

//             try {
//               const { data: detail } = await publicSessionApi.detail(masterclassId);
//               return { ...item, masterclass_detail: detail };
//             } catch (_error) {
//               return item;
//             }
//           }),
//         );

//         if (mounted) setItems(enrichedItems);
//       })
//       .catch((error) => {
//         if (mounted)
//           setMessage(getApiErrorMessage(error, "Could not load your classes."));
//       })
//       .finally(() => mounted && setLoading(false));

//     return () => {
//       mounted = false;
//     };
//   }, [navigate]);

//   const shareMyClass = async ({ title, desc, url }) => {
//     setShareMessage("");

//     const absoluteUrl =
//       typeof window === "undefined" ? url : new URL(url, window.location.origin).href;

//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title,
//           text: desc,
//           url: absoluteUrl,
//         });
//         setShareMessage("Share sheet opened.");
//         return;
//       }

//       await navigator.clipboard.writeText(absoluteUrl);
//       setShareMessage("Class link copied.");
//     } catch (_error) {
//       try {
//         await navigator.clipboard.writeText(absoluteUrl);
//         setShareMessage("Class link copied.");
//       } catch (_copyError) {
//         setShareMessage("Copy this URL from address bar to share.");
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <main className="cp-section cp-my-classes-page">
//         <div className="cp-container">
//           <LoaderBlock label="Loading my classes..." />
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="cp-section cp-my-classes-page">
//       <div className="cp-container">
//         <AnimIn>
//           <span className="cp-section-label">Student</span>
//           <h1 className="cp-section-title">My Classes</h1>
//         </AnimIn>
//         <InlineMessage type="error">{message}</InlineMessage>
//         <InlineMessage type="success">{shareMessage}</InlineMessage>

//         {!items.length ? (
//           <EmptyBlock
//             title="No classes yet"
//             text="Enroll in a masterclass and it will appear here."
//           />
//         ) : (
//           <div className="cp-class-grid cp-my-class-grid">
//             {items.map((item, index) => {
//               const session = getEnrollmentClass(item);
//               const enrollmentId = getEnrollmentId(item);
//               const masterclassId = getMasterclassIdFromEnrollment(item);
//               const card = mapSessionToCard(session, index, {
//                 color: ["#0D9488", "#0891B2", "#7C3AED"][index % 3],
//                 colorEnd: ["#0EA5E9", "#2563EB", "#DB2777"][index % 3],
//                 bg: "rgba(13,148,136,.08)",
//               });
//               const liveLink = firstValue(
//                 item.meeting_link,
//                 item.live_link,
//                 item.join_url,
//                 session.meeting_link,
//                 session.live_link,
//                 session.join_url,
//               );
//               const recordingLink = firstValue(
//                 item.recording_url,
//                 item.recording_link,
//                 session.recording_url,
//                 session.recording_link,
//               );
//               const detailUrl = buildClassDetailUrl(masterclassId || card.id, {
//                 masterclass_id: masterclassId || card.id,
//                 enrollment_id: enrollmentId,
//                 from: "my-classes",
//               });
//               const publicShareUrl = buildClassDetailUrl(masterclassId || card.id, {
//                 masterclass_id: masterclassId || card.id,
//               });
//               const formName = firstValue(
//                 item.form_response?.full_name,
//                 item.form_response?.name,
//                 getStoredStudent()?.name,
//                 getStoredStudent()?.email,
//               );
//               const openDetail = () => navigate(detailUrl);

//               return (
//                 <AnimIn key={enrollmentId || card.id || index} delay={index * 0.06}>
//                   <article
//                     className="cp-class-card cp-my-class-card"
//                     role="button"
//                     tabIndex={0}
//                     onClick={openDetail}
//                     onKeyDown={(event) => {
//                       if (event.key === "Enter" || event.key === " ") openDetail();
//                     }}
//                   >
//                     <button
//                       className="cp-share-icon-btn cp-card-share-icon-btn"
//                       type="button"
//                       onClick={(event) => {
//                         event.stopPropagation();
//                         shareMyClass({
//                           title: card.title,
//                           desc: card.desc,
//                           url: publicShareUrl,
//                         });
//                       }}
//                       aria-label="Share this class"
//                       title="Share this class"
//                     >
//                       <svg viewBox="0 0 24 24" aria-hidden="true">
//                         <path d="M18 16.1c-.76 0-1.44.3-1.96.77L8.91 12.72c.05-.23.09-.47.09-.72s-.04-.49-.09-.72l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .25.04.49.09.72L8.04 9.83A3 3 0 1 0 8.04 14.17l7.12 4.18c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.9Z" />
//                       </svg>
//                     </button>
//                     <div className="cp-class-icon">🎓</div>
//                     <span className="cp-class-tag">
//                       {getEnrollmentStatusLabel(item, session) || card.tag}
//                     </span>
//                     <h3>{card.title}</h3>
//                     <p>{card.desc}</p>
//                     <div className="cp-meta">
//                       <span>{card.date}</span>
//                       <span>{card.time}</span>
//                       <span>{card.duration}</span>
//                       <span>{card.price}</span>
//                     </div>
//                     {formName ? (
//                       <div className="cp-my-class-registered">
//                         <small>Registered as</small>
//                         <strong>{formName}</strong>
//                       </div>
//                     ) : null}
//                     <ul>
//                       {card.topics.slice(0, 4).map((topic) => (
//                         <li key={topic}>{topic}</li>
//                       ))}
//                     </ul>
//                     <div className="cp-form-actions full cp-my-class-actions">
//                       {liveLink && isSessionLive(session) ? (
//                         <a
//                           className="cp-btn cp-btn-solid cp-small-link"
//                           href={liveLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           onClick={(event) => event.stopPropagation()}
//                         >
//                           Join Live
//                         </a>
//                       ) : null}
//                       {recordingLink ? (
//                         <a
//                           className="cp-btn cp-btn-light cp-small-link"
//                           href={recordingLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           onClick={(event) => event.stopPropagation()}
//                         >
//                           Recording
//                         </a>
//                       ) : null}
//                       <button
//                         className="cp-btn cp-btn-light cp-small-link"
//                         type="button"
//                         onClick={(event) => {
//                           event.stopPropagation();
//                           openDetail();
//                         }}
//                       >
//                         View Details
//                       </button>
//                     </div>
//                   </article>
//                 </AnimIn>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  getStoredStudent,
  publicSessionApi,
  studentApi,
} from "../../../api/masterclassApi";
import { getApiErrorMessage } from "../../../utils/apiError";
import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";
import { AnimIn } from "./animation.jsx";
import {
  asArray,
  buildClassDetailUrl,
  firstValue,
  getEnrollmentClass,
  getEnrollmentId,
  getEnrollmentStatusLabel,
  getMasterclassIdFromEnrollment,
  isSessionLive,
  mapSessionToCard,
} from "./sessionUtils.js";

export function MyClassesPage({ setPage }) {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    if (!getStoredStudent()) {
      navigate("/login", { replace: true });
      return undefined;
    }

    let mounted = true;

    setLoading(true);
    setMessage("");
    setShareMessage("");

    studentApi
      .myEnrolled()
      .then(async ({ data }) => {
        const enrolledItems = asArray(data);

        const enrichedItems = await Promise.all(
          enrolledItems.map(async (item) => {
            const masterclassId = getMasterclassIdFromEnrollment(item);
            if (!masterclassId) return item;

            try {
              const { data: detail } =
                await publicSessionApi.detail(masterclassId);

              return { ...item, masterclass_detail: detail };
            } catch (_error) {
              return item;
            }
          }),
        );

        if (mounted) setItems(enrichedItems);
      })
      .catch((error) => {
        if (mounted) {
          setMessage(getApiErrorMessage(error, "Could not load your classes."));
        }
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [navigate]);

  const shareMyClass = async ({ title, desc, url }) => {
    setShareMessage("");

    const absoluteUrl =
      typeof window === "undefined"
        ? url
        : new URL(url, window.location.origin).href;

    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text: desc,
          url: absoluteUrl,
        });

        setShareMessage("Share sheet opened.");
        return;
      }

      await navigator.clipboard.writeText(absoluteUrl);
      setShareMessage("Class link copied.");
    } catch (_error) {
      try {
        await navigator.clipboard.writeText(absoluteUrl);
        setShareMessage("Class link copied.");
      } catch (_copyError) {
        setShareMessage("Copy this URL from address bar to share.");
      }
    }
  };

  if (loading) {
    return (
      <main className="cp-section cp-my-classes-page">
        <div className="cp-container">
          <LoaderBlock label="Loading my classes..." />
        </div>
      </main>
    );
  }

  const liveCount = items.filter((item) =>
    isSessionLive(getEnrollmentClass(item)),
  ).length;

  const recordingCount = items.filter((item) => {
    const session = getEnrollmentClass(item);

    return firstValue(
      item.recording_url,
      item.recording_link,
      session?.recording_url,
      session?.recording_link,
    );
  }).length;

  return (
    <main className="cp-section cp-my-classes-page">
      <div className="cp-container">
        <AnimIn>
          <div className="cp-my-classes-head">
            <div>
              <span className="cp-section-label">Student portal</span>
              <h1 className="cp-section-title">My Classes</h1>
            </div>

            <button
              className="cp-btn cp-btn-light"
              type="button"
              onClick={() => setPage("masterclasses")}
            >
              Browse More
            </button>
          </div>
        </AnimIn>

        <div className="cp-portal-summary">
          <div className="cp-portal-card">
            <small>Total enrolled</small>
            <strong>{items.length}</strong>
            <span>Classes linked to your account</span>
          </div>

          <div className="cp-portal-card">
            <small>Live now</small>
            <strong>{liveCount}</strong>
            <span>Sessions currently marked live</span>
          </div>

          <div className="cp-portal-card">
            <small>Recordings</small>
            <strong>{recordingCount}</strong>
            <span>Classes with recording links</span>
          </div>
        </div>

        <InlineMessage type="error">{message}</InlineMessage>
        <InlineMessage type="success">{shareMessage}</InlineMessage>

        {!items.length ? (
          <EmptyBlock
            title="No classes yet"
            text="Enroll in a masterclass and it will appear here."
          />
        ) : (
          <div className="cp-class-grid cp-my-class-grid">
            {items.map((item, index) => {
              const session = getEnrollmentClass(item);
              const enrollmentId = getEnrollmentId(item);
              const masterclassId = getMasterclassIdFromEnrollment(item);

              const card = mapSessionToCard(session || item, index, {
                color: ["#235347", "#1B3F35", "#6F967A"][index % 3],
                colorEnd: ["#8EB69B", "#8EB69B", "#235347"][index % 3],
                bg: "rgba(35,83,71,.08)",
              });

              const liveLink = firstValue(
                item.meeting_link,
                item.live_link,
                item.join_url,
                session?.meeting_link,
                session?.live_link,
                session?.join_url,
              );

              const recordingLink = firstValue(
                item.recording_url,
                item.recording_link,
                session?.recording_url,
                session?.recording_link,
              );

              const detailUrl = buildClassDetailUrl(masterclassId || card.id, {
                masterclass_id: masterclassId || card.id,
                enrollment_id: enrollmentId,
                from: "my-classes",
              });

              const publicShareUrl = buildClassDetailUrl(
                masterclassId || card.id,
                {
                  masterclass_id: masterclassId || card.id,
                },
              );

              const formName = firstValue(
                item.form_response?.full_name,
                item.form_response?.name,
                getStoredStudent()?.name,
                getStoredStudent()?.email,
              );

              const openDetail = () => navigate(detailUrl);

              return (
                <AnimIn
                  key={enrollmentId || card.id || index}
                  delay={index * 0.06}
                >
                  <motion.article
                    className="cp-class-card cp-my-class-card cp-premium-class-card"
                    role="button"
                    tabIndex={0}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={openDetail}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        openDetail();
                      }
                    }}
                  >
                    <button
                      className="cp-share-icon-btn cp-card-share-icon-btn"
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        shareMyClass({
                          title: card.title,
                          desc: card.desc,
                          url: publicShareUrl,
                        });
                      }}
                      aria-label="Share this class"
                      title="Share this class"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18 16.1c-.76 0-1.44.3-1.96.77L8.91 12.72c.05-.23.09-.47.09-.72s-.04-.49-.09-.72l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .25.04.49.09.72L8.04 9.83A3 3 0 1 0 8.04 14.17l7.12 4.18c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.9Z" />
                      </svg>
                    </button>

                    <span className="cp-class-meta-label">
                      {getEnrollmentStatusLabel(item, session) || card.tag}
                    </span>

                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>

                    <div className="cp-meta">
                      <span>{card.date}</span>
                      <span>{card.time}</span>
                      <span>{card.duration}</span>
                      <span>{card.price}</span>
                    </div>

                    {formName ? (
                      <div className="cp-my-class-registered">
                        <small>Registered as</small>
                        <strong>{formName}</strong>
                      </div>
                    ) : null}

                    <ul>
                      {card.topics.slice(0, 4).map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>

                    <div className="cp-form-actions full cp-my-class-actions">
                      {liveLink && isSessionLive(session) ? (
                        <a
                          className="cp-btn cp-btn-solid cp-small-link"
                          href={liveLink}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          Join Live
                        </a>
                      ) : null}

                      {recordingLink ? (
                        <a
                          className="cp-btn cp-btn-light cp-small-link"
                          href={recordingLink}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          Recording
                        </a>
                      ) : null}

                      <button
                        className="cp-btn cp-btn-light cp-small-link"
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          openDetail();
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </motion.article>
                </AnimIn>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}