// import { AnimIn } from "./animation.jsx";
// import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";

// export function ThemeMasterclassesContent({
//   classSearch,
//   setClassSearch,
//   loadingSessions,
//   loadingMoreSessions,
//   sessionError,
//   sessions,
//   crystalClasses,
//   openClass,
//   sessionSentinelRef,
//   hasMoreSessions,
//   setPage,
// }) {
//   return (
// <main className="cp-section cp-masterclasses-page">
//       <div className="cp-container">
//         <AnimIn>
//           <span className="cp-section-label">All Sessions</span>
//           <h1 className="cp-section-title">Upcoming Masterclasses</h1>
//         </AnimIn>
//         <div className="cp-session-filter">
//           <input
//             className="cp-input"
//             type="search"
//             value={classSearch}
//             onChange={(event) => setClassSearch(event.target.value)}
//             placeholder="Search masterclasses..."
//           />
//         </div>
//         {loadingSessions ? (
//           <LoaderBlock label="Loading live sessions..." />
//         ) : null}
//         <InlineMessage type="error">
//           {sessionError && !sessions.length ? sessionError : ""}
//         </InlineMessage>
//         {!loadingSessions &&
//         !sessionError &&
//         !crystalClasses.length ? (
//           <EmptyBlock
//             title="No masterclasses found"
//             text="Try another search or add an active session from admin."
//           />
//         ) : null}
//         {crystalClasses.length ? (
//           <div className="cp-class-grid">
//             {crystalClasses.map((mc, i) => (
//               <AnimIn key={mc.id} delay={(i % 9) * 0.05}>
//                 <article
//                   className="cp-class-card"
//                   role="button"
//                   tabIndex={0}
//                   onClick={() => openClass(mc.id)}
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter" || event.key === " ") openClass(mc.id);
//                   }}
//                 >
//                   <div className="cp-class-icon">{mc.icon}</div>
//                   <span className="cp-class-tag">{mc.tag}</span>
//                   <h3>{mc.title}</h3>
//                   <p>{mc.desc}</p>
//                   <div className="cp-meta">
//                     <span>{mc.date}</span>
//                     <span>{mc.time}</span>
//                     <span>{mc.duration}</span>
//                     <span>{mc.price}</span>
//                     <span>{mc.seats} seats</span>
//                   </div>
//                   <ul>
//                     {mc.topics.map((topic) => (
//                       <li key={topic}>{topic}</li>
//                     ))}
//                   </ul>
//                   <button
//                     className="cp-btn cp-btn-solid"
//                     type="button"
//                     onClick={(event) => {
//                       event.stopPropagation();
//                       openClass(mc.id);
//                     }}
//                     style={{
//                       width: "100%",
//                       background: `linear-gradient(135deg,${mc.color},#0EA5E9)`,
//                     }}
//                   >
//                     View Details →
//                   </button>
//                 </article>
//               </AnimIn>
//             ))}
//           </div>
//         ) : null}
//         <div className="cp-scroll-sentinel" ref={sessionSentinelRef}>
//           {loadingMoreSessions ? (
//             <LoaderBlock label="Loading more masterclasses..." />
//           ) : hasMoreSessions ? (
//             <span>Scroll for more masterclasses</span>
//           ) : crystalClasses.length ? (
//             <span>You reached the end.</span>
//           ) : null}
//         </div>
//         <button
//           className="cp-btn cp-btn-light"
//           type="button"
//           onClick={() => setPage("home")}
//           style={{ marginTop: 18 }}
//         >
//           ← Back to Home
//         </button>
//       </div>
//     </main>
//       );
// }


import { motion } from "framer-motion";
import { AnimIn } from "./animation.jsx";
import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";
import { resolveMedia } from "../../../utils/sessionDisplay.js";

export function ThemeMasterclassesContent({
  classSearch,
  setClassSearch,
  loadingSessions,
  loadingMoreSessions,
  sessionError,
  sessions,
  crystalClasses,
  openClass,
  sessionSentinelRef,
  hasMoreSessions,
  setPage,
}) {
  return (
    <main className="cp-section cp-masterclasses-page">
      <div className="cp-container">
        <AnimIn>
          <div className="cp-listing-hero">
            <span className="cp-section-label">Live sessions</span>
            <h1 className="cp-section-title">Choose your next masterclass</h1>
            <p>
              Browse upcoming live classes, check the schedule, review topics,
              and reserve your seat through the connected enrollment flow.
            </p>
          </div>
        </AnimIn>

        <AnimIn delay={0.08}>
          <div className="cp-session-filter">
            <div className="cp-search-shell">
              <span>Search</span>
              <input
                className="cp-input"
                type="search"
                value={classSearch}
                onChange={(event) => setClassSearch(event.target.value)}
                placeholder="Search by topic, trainer, skill..."
              />
            </div>

            <button
              className="cp-btn cp-btn-light"
              type="button"
              onClick={() => setPage("home")}
            >
              Back Home
            </button>
          </div>
        </AnimIn>

        {loadingSessions ? (
          <LoaderBlock label="Loading live sessions..." />
        ) : null}

        <InlineMessage type="error">
          {sessionError && !sessions.length ? sessionError : ""}
        </InlineMessage>

        {!loadingSessions && !sessionError && !crystalClasses.length ? (
          <EmptyBlock
            title="No masterclasses found"
            text="Try another search or add an active session from admin."
          />
        ) : null}

        {crystalClasses.length ? (
          <div className="cp-class-grid cp-premium-class-grid">
            {crystalClasses.map((mc, index) => {
              const backgroundImage = resolveMedia(
                mc.backgroundImage ||
                  mc.raw?.background_image ||
                  mc.raw?.background_image_url ||
                  mc.raw?.poster_url ||
                  "",
              );

              return (
                <AnimIn key={mc.id} delay={(index % 9) * 0.05}>
                  <motion.article
                    className={`cp-class-card cp-premium-class-card ${
                      backgroundImage ? "has-session-background" : ""
                    }`}
                    role="button"
                    tabIndex={0}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => openClass(mc.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        openClass(mc.id);
                      }
                    }}
                  >
                    {backgroundImage ? (
                      <div className="cp-session-card-background" aria-hidden="true">
                        <img
                          src={backgroundImage}
                          alt=""
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                            console.error(
                              "Masterclass background failed to load:",
                              backgroundImage,
                            );
                          }}
                        />
                        <div className="cp-session-card-overlay" />
                      </div>
                    ) : null}

                    <div className="cp-card-topline">
                    <span className="cp-class-tag">{mc.tag}</span>
                    <span className="cp-card-price">{mc.price}</span>
                  </div>

                  <h3>{mc.title}</h3>
                  <p>{mc.desc}</p>

                  <div className="cp-meta">
                    <span>{mc.date}</span>
                    <span>{mc.time}</span>
                    <span>{mc.duration}</span>
                    <span>{mc.seats} seats</span>
                  </div>

                  <ul>
                    {mc.topics.slice(0, 4).map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>

                  <button
                    className="cp-btn cp-btn-solid"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      openClass(mc.id);
                    }}
                  >
                    View Details
                  </button>
                  </motion.article>
                </AnimIn>
              );
            })}
          </div>
        ) : null}

        <div className="cp-scroll-sentinel" ref={sessionSentinelRef}>
          {loadingMoreSessions ? (
            <LoaderBlock label="Loading more masterclasses..." />
          ) : hasMoreSessions ? (
            <span>Scroll for more masterclasses</span>
          ) : crystalClasses.length ? (
            <span>You reached the end.</span>
          ) : null}
        </div>
      </div>
    </main>
  );
}