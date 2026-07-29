// import { useState } from "react";
// import { AnimIn } from "./animation.jsx";

// export function CrystalDetailCard({ mc, idx, setPage, onOpen }) {
//   const [open, setOpen] = useState(false);
//   const openGradient =
//     mc.openGradient || `linear-gradient(135deg, ${mc.color}, #0EA5E9)`;

//   const handlePointerMove = (event) => {
//     const rect = event.currentTarget.getBoundingClientRect();
//     event.currentTarget.style.setProperty(
//       "--mx",
//       `${((event.clientX - rect.left) / rect.width) * 100}%`,
//     );
//     event.currentTarget.style.setProperty(
//       "--my",
//       `${((event.clientY - rect.top) / rect.height) * 100}%`,
//     );
//   };

//   return (
//     <AnimIn delay={idx * 0.06}>
//       <article
//         className={`cp-detail-card ${open ? "open" : ""}`}
//         style={{
//           "--accent": mc.color,
//           background: open
//             ? openGradient
//             : "linear-gradient(135deg, rgba(255,255,255,.95), rgba(240,253,250,.76))",
//           borderColor: open ? "transparent" : "rgba(13,148,136,.14)",
//           color: open ? "#fff" : "inherit",
//           boxShadow: open
//             ? `0 24px 58px ${mc.shadow || `${mc.color}30`}`
//             : "0 12px 28px rgba(13,148,136,.055)",
//         }}
//         onPointerMove={handlePointerMove}
//         onClick={() => setOpen((value) => !value)}
//       >
//         <div className="cp-detail-head">
//           <div className="cp-detail-copy">
//             <span
//               className="cp-class-tag"
//               style={{
//                 background: open ? "rgba(255,255,255,.20)" : mc.bg,
//                 color: open ? "#fff" : mc.color,
//                 border: open
//                   ? "1px solid rgba(255,255,255,.22)"
//                   : "1px solid rgba(13,148,136,.10)",
//               }}
//             >
//               {mc.tag}
//             </span>
//             <h3 style={{ color: open ? "#fff" : "#083F3A" }}>{mc.title}</h3>
//             <p style={{ color: open ? "rgba(255,255,255,.86)" : "#3B8079" }}>
//               {mc.desc}
//             </p>
//           </div>

//           <div
//             className="cp-detail-meta-box"
//             style={{ alignItems: "flex-end" }}
//           >
//             <button
//               type="button"
//               aria-label={open ? "Close class details" : "Open class details"}
//               onClick={(event) => {
//                 event.stopPropagation();
//                 setOpen((value) => !value);
//               }}
//               className={`cp-detail-toggle ${open ? "open" : ""}`}
//               style={{
//                 width: 44,
//                 height: 44,
//                 border: open
//                   ? "1px solid rgba(255,255,255,.24)"
//                   : `1px solid ${mc.color}28`,
//                 borderRadius: "50%",
//                 background: open ? "rgba(255,255,255,.20)" : mc.bg,
//                 color: open ? "#fff" : mc.color,
//                 cursor: "pointer",
//               }}
//             >
//               <span className="cp-detail-toggle-line" />
//               <span className="cp-detail-toggle-line" />
//             </button>

//             {!open && (
//               <div className="cp-meta cp-detail-meta">
//                 <span>{mc.date}</span>
//                 <span>{mc.time}</span>
//                 <span>{mc.duration}</span>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="cp-detail-body">
//           <div className="cp-detail-inner">
//             <div
//               className="cp-topic-grid"
//               style={{
//                 padding: 0,
//                 marginTop: 18,
//                 marginBottom: 18,
//               }}
//             >
//               {mc.topics.map((topic, topicIndex) => (
//                 <span
//                   key={topic}
//                   style={{
//                     transitionDelay: open ? `${90 + topicIndex * 35}ms` : "0ms",
//                   }}
//                 >
//                   → {topic}
//                 </span>
//               ))}
//             </div>

//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 gap: 16,
//                 alignItems: "center",
//                 flexWrap: "wrap",
//               }}
//             >
//               <div className="cp-meta cp-detail-meta" style={{ margin: 0 }}>
//                 {[mc.date, mc.time, mc.duration, mc.level].map((item) => (
//                   <span
//                     key={item}
//                     style={{
//                       background: "rgba(255,255,255,.20)",
//                       color: "#fff",
//                       border: "1px solid rgba(255,255,255,.18)",
//                     }}
//                   >
//                     {item}
//                   </span>
//                 ))}
//               </div>
//               <button
//                 className="cp-btn cp-btn-light cp-detail-cta"
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   if (onOpen) onOpen(mc.id);
//                   else setPage("register");
//                 }}
//                 style={{
//                   background: "#fff",
//                   color: mc.color,
//                   boxShadow: "none",
//                   padding: "12px 24px",
//                 }}
//               >
//                 View details →
//               </button>
//             </div>
//           </div>
//         </div>
//       </article>
//     </AnimIn>
//   );
// }



import { useState } from "react";
import { motion } from "framer-motion";
import { AnimIn } from "./animation.jsx";

export function CrystalDetailCard({ mc, idx, setPage, onOpen }) {
  const [open, setOpen] = useState(false);
  const topics = Array.isArray(mc.topics) ? mc.topics.slice(0, 6) : [];

  const handleOpenClass = (event) => {
    event.stopPropagation();

    if (onOpen) onOpen(mc.id);
    else setPage("register");
  };

  return (
    <AnimIn delay={idx * 0.06}>
      <motion.article
        className={`cp-detail-card ${open ? "open" : ""}`}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setOpen((value) => !value)}
      >
        <div className="cp-detail-card-bg" />

        <div className="cp-detail-head">
          <div className="cp-detail-copy">
            <span className="cp-class-tag">{mc.tag}</span>
            <h3>{mc.title}</h3>
            <p>{mc.desc}</p>
          </div>

          <div className="cp-detail-meta-box">
            <button
              type="button"
              aria-label={open ? "Close class details" : "Open class details"}
              onClick={(event) => {
                event.stopPropagation();
                setOpen((value) => !value);
              }}
              className={`cp-detail-toggle ${open ? "open" : ""}`}
            >
              <span className="cp-detail-toggle-line" />
              <span className="cp-detail-toggle-line" />
            </button>

            {!open ? (
              <div className="cp-meta cp-detail-meta">
                <span>{mc.date}</span>
                <span>{mc.time}</span>
                <span>{mc.duration}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="cp-detail-body">
          <div className="cp-detail-inner">
            {topics.length ? (
              <div className="cp-topic-grid">
                {topics.map((topic, topicIndex) => (
                  <span
                    key={`${topic}-${topicIndex}`}
                    style={{
                      transitionDelay: open
                        ? `${80 + topicIndex * 34}ms`
                        : "0ms",
                    }}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="cp-detail-expanded-row">
              <div className="cp-meta cp-detail-meta open-meta">
                {[mc.date, mc.time, mc.duration, mc.price, `${mc.seats} seats`]
                  .filter(Boolean)
                  .map((item) => (
                    <span key={item}>{item}</span>
                  ))}
              </div>

              <button
                className="cp-btn cp-btn-light cp-detail-cta"
                type="button"
                onClick={handleOpenClass}
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </AnimIn>
  );
}
