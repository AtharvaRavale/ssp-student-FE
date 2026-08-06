// import { AnimIn, CountUp } from "./animation.jsx";
// import { problems } from "./homeData.js";
// import { CrystalDetailCard } from "./CrystalDetailCard.jsx";
// import { EmptyBlock, InlineMessage, LoaderBlock } from "./UiBlocks.jsx";

// export function ThemeHomeContent({ typed, setPage, crystalClasses, openClass }) {
//   return (
//         <>
//     <section className="cp-hero">
//       <div className="cp-container cp-hero-grid">
//         <div className="cp-hero-copy">
//           <span className="cp-kicker">🔴 Live · Next session May 31</span>
//           <h1>
//             Stop watching.
//             <br />
//             Start building
//             <br />
//             <span className="cp-type-line">
//               <span className="cp-real-word">Real</span>
//               <span className="cp-gradient-text">{typed}</span>
//               {/* <span className="cp-cursor">|</span> */}
//             </span>
//           </h1>
//           <p>
//             Live project-based masterclasses, short concept videos, and
//             one student portal for real clarity.
//           </p>
//           <div className="cp-actions">
//             <button
//               className="cp-btn cp-btn-solid"
//               type="button"
//               onClick={() => setPage("masterclasses")}
//             >
//               Join Free Masterclass →
//             </button>
//             <button className="cp-btn cp-btn-light" type="button">
//               Watch Shorts
//             </button>
//           </div>
//         </div>
//         <div className="cp-visual">
//           <div className="cp-aurora-panel" aria-hidden="true">
//             <div className="cp-aurora-shape" />
//             <div className="cp-orbit-wrap">
//               <div className="cp-orbit-ring" />
//               <div className="cp-orbit-core">
//                 <span>SSP</span>
//                 <strong>LIVE</strong>
//               </div>
//               <div className="cp-orbit-belt">
//                 {[
//                   {
//                     label: "Frontend",
//                     angle: "0deg",
//                     counter: "0deg",
//                     color: "#0D9488",
//                   },
//                   {
//                     label: "Backend",
//                     angle: "60deg",
//                     counter: "-60deg",
//                     color: "#0891B2",
//                   },
//                   {
//                     label: "Database",
//                     angle: "120deg",
//                     counter: "-120deg",
//                     color: "#059669",
//                   },
//                   {
//                     label: "APIs",
//                     angle: "180deg",
//                     counter: "-180deg",
//                     color: "#0EA5E9",
//                   },
//                   {
//                     label: "Deploy",
//                     angle: "240deg",
//                     counter: "-240deg",
//                     color: "#14B8A6",
//                   },
//                   {
//                     label: "Debug",
//                     angle: "300deg",
//                     counter: "-300deg",
//                     color: "#0F766E",
//                   },
//                 ].map((item) => (
//                   <span
//                     key={item.label}
//                     className="cp-orbit-node"
//                     style={{
//                       "--angle": item.angle,
//                       "--counter": item.counter,
//                       "--orbit-color": item.color,
//                     }}
//                   >
//                     <span className="cp-orbit-chip">{item.label}</span>
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
    
//     <section className="cp-feature-strip" aria-label="SSP Live features">
//       <div className="cp-feature-track">
//         {[
//           "✅ Beginner Friendly",
//           "🔴 Live Online",
//           "⚡ Live Project-Based Learning",
//           "🎬 Short Concept Videos",
//           "📹 Recordings After Class",
//           "🗂 Student Portal Access",
//           "✅ Beginner Friendly",
//           "🔴 Live Online",
//           "⚡ Live Project-Based Learning",
//           "🎬 Short Concept Videos",
//           "📹 Recordings After Class",
//           "🗂 Student Portal Access",
//         ].map((x, i) => (
//           <span key={i}>{x}</span>
//         ))}
//       </div>
//     </section>
    
//     <section className="cp-stats">
//       <div className="cp-container cp-stats-grid">
//         {[
//           { n: 90, s: " min", l: "Per session" },
//           { n: 3, s: "+", l: "Monthly" },
//           { n: 4, s: "", l: "Problems solved" },
//           { n: 1, s: "", l: "Student portal" },
//         ].map((st, i) => (
//           <AnimIn key={st.l} delay={i * 0.08}>
//             <div className="cp-stat">
//               <strong>
//                 <CountUp to={st.n} suffix={st.s} />
//               </strong>
//               <p>{st.l}</p>
//             </div>
//           </AnimIn>
//         ))}
//       </div>
//     </section>
    
//     <section className="cp-section">
//       <div className="cp-container">
//         <AnimIn>
//           <span className="cp-section-label">The Problem</span>
//           <h2 className="cp-section-title">
//             Technical learning breaks after the video ends.
//           </h2>
//         </AnimIn>
//         <div className="cp-problem-grid">
//           {problems.map((p, i) => (
//             <AnimIn key={p.num} delay={i * 0.08}>
//               <article className="cp-problem-card">
//                 <span>{p.num}</span>
//                 <h3>{p.q}</h3>
//                 <p>{p.a}</p>
//               </article>
//             </AnimIn>
//           ))}
//         </div>
//       </div>
//     </section>
    
//     {/* <section className="cp-section cp-class-section">
//       <div className="cp-container">
//         <AnimIn style={{ marginBottom: 28 }}>
//           <div className="cp-section-head">
//             <div>
//               <span className="cp-section-label">Masterclass</span>
//               <h2 className="cp-section-title">
//                 Click to see what's inside.
//               </h2>
//             </div>
//             <button
//               className="cp-btn cp-btn-light"
//               type="button"
//               onClick={() => setPage("masterclasses")}
//             >
//               View All →
//             </button>
//           </div>
//         </AnimIn>
//         {loadingSessions ? <LoaderBlock label="Loading masterclasses..." /> : null}
//         <InlineMessage type="error">{sessionError}</InlineMessage>
//         {!loadingSessions && !sessionError && !crystalClasses.length ? (
//           <EmptyBlock title="No masterclasses found" text="Admin sessions will appear here once available." />
//         ) : null}
//         {crystalClasses.length ? (
//         <div className="cp-class-grid">
//           {crystalClasses.map((mc, i) => (
//             <AnimIn key={mc.id} delay={(i % 9) * 0.05}>
//               <article
//                 className="cp-class-card"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => openClass(mc.id)}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") openClass(mc.id);
//                 }}
//               >
//                 <div className="cp-class-icon">{mc.icon}</div>
//                 <span className="cp-class-tag">{mc.tag}</span>
//                 <h3>{mc.title}</h3>
//                 <p>{mc.desc}</p>
//                 <div className="cp-meta">
//                   <span>{mc.date}</span>
//                   <span>{mc.time}</span>
//                   <span>{mc.duration}</span>
//                   <span>{mc.price}</span>
//                   <span>{mc.seats} seats</span>
//                 </div>
//                 <ul>
//                   {mc.topics.slice(0, 3).map((topic) => (
//                     <li key={topic}>{topic}</li>
//                   ))}
//                 </ul>
//                 <button
//                   className="cp-btn cp-btn-solid"
//                   type="button"
//                   onClick={(event) => {
//                     event.stopPropagation();
//                     openClass(mc.id);
//                   }}
//                   style={{
//                     width: "100%",
//                     background: `linear-gradient(135deg,${mc.color},#0EA5E9)`,
//                   }}
//                 >
//                   View Details →
//                 </button>
//               </article>
//             </AnimIn>
//           ))}
//         </div>
//         ) : null}
//       </div>
//     </section> */}
    
//     <section className="cp-section">
//       <div className="cp-container">
//         <AnimIn style={{ marginBottom: 28 }}>
//           <div className="cp-section-head">
//             <div>
//               <span className="cp-section-label">Class Details</span>
//               <h2 className="cp-section-title">
//                 Click a class to see what’s inside.
//               </h2>
//             </div>
//             <button
//               className="cp-btn cp-btn-light"
//               type="button"
//               onClick={() => setPage("masterclasses")}
//             >
//               All Sessions →
//             </button>
//           </div>
//         </AnimIn>
//         {crystalClasses.length ? (
//           <div className="cp-detail-stack">
//             {crystalClasses.map((mc, i) => (
//               <CrystalDetailCard
//                 key={mc.id}
//                 mc={mc}
//                 idx={i}
//                 setPage={setPage}
//                 onOpen={openClass}
//               />
//             ))}
//           </div>
//         ) : null}
//       </div>
//     </section>
    
//     <section className="cp-section cp-steps">
//       <div className="cp-container">
//         <AnimIn>
//           <span className="cp-section-label">How it works</span>
//           <h2 className="cp-section-title">
//             From stuck to shipping in four steps.
//           </h2>
//         </AnimIn>
//         <div className="cp-step-grid">
//           {[
//             {
//               e: "🔎",
//               t: "Find Session",
//               d: "Browse by topic or where you're stuck.",
//             },
//             {
//               e: "✍️",
//               t: "Register",
//               d: "Tell us your level and challenge.",
//             },
//             {
//               e: "🎯",
//               t: "Learn Live",
//               d: "Attend live. Build real things.",
//             },
//             {
//               e: "📚",
//               t: "Revise Anytime",
//               d: "Access recordings in your portal.",
//             },
//           ].map((s, i) => (
//             <AnimIn key={s.t} delay={i * 0.1}>
//               <article className="cp-step">
//                 <div className="cp-step-icon">{s.e}</div>
//                 <small>Step 0{i + 1}</small>
//                 <h3>{s.t}</h3>
//                 <p>{s.d}</p>
//               </article>
//             </AnimIn>
//           ))}
//         </div>
//       </div>
//     </section>
    
//     <section className="cp-section">
//       <div className="cp-container">
//         <AnimIn>
//           <span className="cp-section-label">Students say</span>
//           <h2 className="cp-section-title">Clarity, not confusion.</h2>
//         </AnimIn>
//         <div className="cp-testimonial-grid">
//           {[
//             "The build-along approach made things click. I finally understood how to start a real project.",
//             "Short revision videos helped me quickly revisit concepts without long lectures.",
//             "One dashboard for recordings, notes, and next steps. No more scattered links.",
//           ].map((txt, i) => (
//             <AnimIn key={txt} delay={i * 0.08}>
//               <article
//                 className={`cp-testimonial ${i === 1 ? "featured" : ""}`}
//               >
//                 <div className="cp-avatar">S</div>
//                 <p>“{txt}”</p>
//               </article>
//             </AnimIn>
//           ))}
//         </div>
//       </div>
//     </section>
    
//     <section className="cp-cta">
//       <AnimIn>
//         <h2>Ready to stop watching?</h2>
//         <p>Next free masterclass — 31 May · 7:00 PM · Live Online</p>
//         <button
//           className="cp-btn cp-btn-light"
//           type="button"
//           onClick={() => setPage("register")}
//         >
//           Reserve My Free Seat →
//         </button>
//       </AnimIn>
//     </section>
//             </>
//       );
// }


// import { AnimIn, CountUp } from "./animation.jsx";
// import { problems } from "./homeData.js";
// import { CrystalDetailCard } from "./CrystalDetailCard.jsx";

// const proofItems = [
//   "Live mentor-led sessions",
//   "Project-based learning",
//   "Recordings after class",
// ];

// const learningCards = [
//   {
//     title: "Clear before joining",
//     text: "Students see class timing, modules, mentor, seats and pricing before submitting interest.",
//     stat: "01",
//   },
//   {
//     title: "Built around live learning",
//     text: "Every session is designed around guided explanation, practical flow and active participation.",
//     stat: "02",
//   },
//   {
//     title: "Student portal ready",
//     text: "Enrolled students can view their classes, live links, details and recordings in one place.",
//     stat: "03",
//   },
// ];

// const methodSteps = [
//   {
//     n: "01",
//     title: "Browse",
//     text: "Find a session by skill, topic, timing or learning goal.",
//   },
//   {
//     n: "02",
//     title: "Register",
//     text: "Submit the dynamic enrollment form connected to the backend.",
//   },
//   {
//     n: "03",
//     title: "Attend live",
//     text: "Join the class, ask questions and learn with structure.",
//   },
//   {
//     n: "04",
//     title: "Revise",
//     text: "Return to your portal for recordings and enrolled class details.",
//   },
// ];

// export function ThemeHomeContent({ typed, setPage, crystalClasses, openClass }) {
//   const featuredClasses = crystalClasses.slice(0, 4);

//   return (
//     <>
//       <section className="cp-hero cp-luxe-hero">
//         <div className="cp-container cp-hero-grid">
//           <div className="cp-hero-copy">
//             <AnimIn>
//               <span className="cp-kicker">Premium live learning</span>

//               <h1>
//                 Learn with structure. Build with{" "}
//                 <span className="cp-gradient-text">
//                   {typed || "confidence."}
//                 </span>
//               </h1>

//               <p>
//                 SSP Live is a refined live-masterclass experience where students
//                 discover classes clearly, reserve seats smoothly, and continue
//                 learning through a focused student portal.
//               </p>

//               <div className="cp-actions">
//                 <button
//                   className="cp-btn cp-btn-solid"
//                   type="button"
//                   onClick={() => setPage("masterclasses")}
//                 >
//                   Explore Masterclasses
//                 </button>

//                 <button
//                   className="cp-btn cp-btn-light"
//                   type="button"
//                   onClick={() => setPage("career")}
//                 >
//                   Teach with SSP Live
//                 </button>
//               </div>

//               <div className="cp-hero-proof">
//                 {proofItems.map((item) => (
//                   <span key={item}>{item}</span>
//                 ))}
//               </div>
//             </AnimIn>
//           </div>

//           <AnimIn dir="left" delay={0.12}>
//             <div className="cp-visual cp-dashboard-visual" aria-hidden="true">
//               <div className="cp-ribbed-frame">
//                 <div className="cp-dashboard-card cp-dashboard-main">
//                   <div className="cp-dashboard-top">
//                     <span>Next live session</span>
//                     <strong>Open</strong>
//                   </div>

//                   <h3>
//                     Full Stack
//                     <br />
//                     Project Masterclass
//                   </h3>

//                   <div className="cp-dashboard-meter">
//                     <span style={{ width: "72%" }} />
//                   </div>

//                   <div className="cp-dashboard-grid">
//                     <div>
//                       <small>Date</small>
//                       <strong>31 May</strong>
//                     </div>
//                     <div>
//                       <small>Seats</small>
//                       <strong>Limited</strong>
//                     </div>
//                     <div>
//                       <small>Mode</small>
//                       <strong>Live</strong>
//                     </div>
//                     <div>
//                       <small>Level</small>
//                       <strong>Beginner</strong>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="cp-floating-card cp-floating-card-one">
//                   <small>Student Portal</small>
//                   <strong>Recordings, enrolled classes and live links.</strong>
//                 </div>

//                 <div className="cp-floating-card cp-floating-card-two">
//                   <small>Trainer-led</small>
//                   <strong>Live guidance, practical flow and Q&A.</strong>
//                 </div>
//               </div>
//             </div>
//           </AnimIn>
//         </div>
//       </section>

//       <section className="cp-feature-strip" aria-label="SSP Live features">
//         <div className="cp-feature-track">
//           {[
//             "Live online classes",
//             "Dynamic enrollment",
//             "Trainer-led learning",
//             "Recordings after session",
//             "Student dashboard",
//             "Clear class details",
//             "Live online classes",
//             "Dynamic enrollment",
//             "Trainer-led learning",
//             "Recordings after session",
//             "Student dashboard",
//             "Clear class details",
//           ].map((item, index) => (
//             <span key={`${item}-${index}`}>{item}</span>
//           ))}
//         </div>
//       </section>

//       <section className="cp-stats">
//         <div className="cp-container cp-stats-grid">
//           {[
//             { n: 90, s: " min", l: "Live format" },
//             { n: 4, s: "", l: "Guided steps" },
//             { n: 1, s: "", l: "Student portal" },
//             { n: 24, s: "/7", l: "Class access flow" },
//           ].map((item, index) => (
//             <AnimIn key={item.l} delay={index * 0.06}>
//               <div className="cp-stat">
//                 <strong>
//                   <CountUp to={item.n} suffix={item.s} />
//                 </strong>
//                 <p>{item.l}</p>
//               </div>
//             </AnimIn>
//           ))}
//         </div>
//       </section>

//       <section className="cp-section cp-intro-section">
//         <div className="cp-container">
//           <AnimIn>
//             <span className="cp-section-label">Designed for clarity</span>
//             <h2 className="cp-section-title">
//               A calmer way to discover, join and revisit live classes.
//             </h2>
//           </AnimIn>

//           <div className="cp-learning-grid">
//             {learningCards.map((card, index) => (
//               <AnimIn key={card.title} delay={index * 0.08}>
//                 <article className="cp-learning-card">
//                   <span>{card.stat}</span>
//                   <h3>{card.title}</h3>
//                   <p>{card.text}</p>
//                 </article>
//               </AnimIn>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="cp-section">
//         <div className="cp-container">
//           <AnimIn>
//             <span className="cp-section-label">The problem</span>
//             <h2 className="cp-section-title">
//               Most learning platforms make discovery harder than learning.
//             </h2>
//           </AnimIn>

//           <div className="cp-problem-grid">
//             {problems.map((item, index) => (
//               <AnimIn key={item.num} delay={index * 0.07}>
//                 <article className="cp-problem-card">
//                   <span>{item.num}</span>
//                   <h3>{item.q}</h3>
//                   <p>{item.a}</p>
//                 </article>
//               </AnimIn>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="cp-section cp-class-section">
//         <div className="cp-container">
//           <AnimIn style={{ marginBottom: 28 }}>
//             <div className="cp-section-head">
//               <div>
//                 <span className="cp-section-label">Featured sessions</span>
//                 <h2 className="cp-section-title">
//                   Upcoming masterclasses with live API data.
//                 </h2>
//               </div>

//               <button
//                 className="cp-btn cp-btn-light"
//                 type="button"
//                 onClick={() => setPage("masterclasses")}
//               >
//                 View all sessions
//               </button>
//             </div>
//           </AnimIn>

//           {featuredClasses.length ? (
//             <div className="cp-detail-stack">
//               {featuredClasses.map((mc, index) => (
//                 <CrystalDetailCard
//                   key={mc.id}
//                   mc={mc}
//                   idx={index}
//                   setPage={setPage}
//                   onOpen={openClass}
//                 />
//               ))}
//             </div>
//           ) : (
//             <div className="cp-empty-block">
//               <h3>No sessions available yet</h3>
//               <p>Active masterclasses will appear here once added from admin.</p>
//             </div>
//           )}
//         </div>
//       </section>

//       <section className="cp-section cp-steps">
//         <div className="cp-container">
//           <AnimIn>
//             <span className="cp-section-label">How it works</span>
//             <h2 className="cp-section-title">
//               From interest to enrolled class in four clean steps.
//             </h2>
//           </AnimIn>

//           <div className="cp-step-grid">
//             {methodSteps.map((step, index) => (
//               <AnimIn key={step.n} delay={index * 0.08}>
//                 <article className="cp-step">
//                   <div className="cp-step-icon">{step.n}</div>
//                   <small>Step {step.n}</small>
//                   <h3>{step.title}</h3>
//                   <p>{step.text}</p>
//                 </article>
//               </AnimIn>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="cp-section">
//         <div className="cp-container">
//           <AnimIn>
//             <span className="cp-section-label">Student experience</span>
//             <h2 className="cp-section-title">
//               Built for trust, speed and repeat learning.
//             </h2>
//           </AnimIn>

//           <div className="cp-testimonial-grid">
//             {[
//               "I can see class details clearly before registering.",
//               "My enrolled classes and recordings stay organized.",
//               "The live format makes learning practical and guided.",
//             ].map((text, index) => (
//               <AnimIn key={text} delay={index * 0.08}>
//                 <article
//                   className={`cp-testimonial ${index === 1 ? "featured" : ""}`}
//                 >
//                   <div className="cp-avatar">S</div>
//                   <p>“{text}”</p>
//                 </article>
//               </AnimIn>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="cp-cta">
//         <AnimIn>
//           <span className="cp-section-label">Start learning live</span>
//           <h2>Explore upcoming masterclasses</h2>
//           <p>
//             Browse live sessions, check details, reserve your seat and continue
//             through the student portal.
//           </p>

//           <button
//             className="cp-btn cp-btn-light"
//             type="button"
//             onClick={() => setPage("masterclasses")}
//           >
//             Browse Masterclasses
//           </button>
//         </AnimIn>
//       </section>
//     </>
//   );
// }


import { motion } from "framer-motion";
import { AnimIn, CountUp, useTypewriter } from "./animation.jsx";
import { CrystalDetailCard } from "./CrystalDetailCard.jsx";

const heroStats = [
  { value: 6, suffix: "+", label: "Execution stages" },
  { value: 1, suffix: "", label: "Student workspace" },
  { value: 90, suffix: " min", label: "Live cohort format" },
];

const labPillars = [
  {
    label: "01",
    eyebrow: "SSPlive",
    title: "Live cohort learning",
    text: "Students learn through structured live classes, guided modules, recordings and instructor-led explanation.",
  },
  {
    label: "02",
    eyebrow: "Morphqore",
    title: "Internship execution",
    text: "Learning moves into sprint-style tasks, project submissions, practical work and mentor-reviewed improvement.",
  },
  {
    label: "03",
    eyebrow: "Verification",
    title: "Capability proof",
    text: "The focus is not just attendance. Students build toward visible work, GitHub proof and QR-verifiable certification.",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Enroll",
    text: "Join a live masterclass or cohort through the connected enrollment flow.",
  },
  {
    step: "02",
    title: "Attend live",
    text: "Learn concepts through instructor-led sessions, class discussions and recordings.",
  },
  {
    step: "03",
    title: "Complete checks",
    text: "Move through module assessments and structured learning checkpoints.",
  },
  {
    step: "04",
    title: "Take sprint work",
    text: "Practice with internship-style tickets that simulate real execution.",
  },
  {
    step: "05",
    title: "Submit proof",
    text: "Submit project work, GitHub links or task outputs for mentor review.",
  },
  {
    step: "06",
    title: "Earn verification",
    text: "Build toward a QR-verifiable certificate backed by work evidence.",
  },
];

const workspaceCards = [
  {
    label: "Sprint Tickets",
    title: "Execution Board",
    text: "A professional task-flow experience where students understand how real development work is assigned, tracked and improved.",
    status: "Coming soon",
    accent: "dark",
  },
  {
    label: "Assessments",
    title: "Module Checks",
    text: "Structured checkpoints to validate understanding before moving toward project execution.",
    status: "Coming soon",
    accent: "sage",
  },
  {
    label: "Mentor Review",
    title: "Feedback Loop",
    text: "Submissions can be reviewed by mentors so students learn how to improve like junior developers.",
    status: "Coming soon",
    accent: "mint",
  },
  {
    label: "GitHub Proof",
    title: "Project Record",
    text: "Students build toward a visible project record with submission-ready work and portfolio evidence.",
    status: "Coming soon",
    accent: "forest",
  },
];

const audienceCards = [
  "Engineering students",
  "BCA / MCA students",
  "Diploma IT students",
  "Career-switching beginners",
  "Students who need project proof",
  "Learners preparing for internships",
];

const outcomeItems = [
  "Live class discipline",
  "Project-based execution",
  "Sprint and ticket exposure",
  "Mentor-reviewed improvement",
  "GitHub-ready proof",
  "QR-verifiable certificate path",
];

const proofChips = [
  "Live Cohorts",
  "Sprint Tickets",
  "Mentor Review",
  "GitHub Submissions",
  "Project Proof",
  "QR Certificate",
];

const orbitNodes = [
 
];

export function ThemeHomeContent({ setPage, crystalClasses, openClass }) {
  const roleWord = useTypewriter([
    "Developer.",
    "Builder.",
    "Problem Solver.",
    "Team Player.",
  ]);

  const featuredClasses = crystalClasses.slice(0, 4);

  return (
    <>
      <section className="cp-home-lab-hero cp-home-lab-hero-v2">
        <div className="cp-container cp-home-lab-hero-grid">
          <div className="cp-home-lab-copy">
            <AnimIn>
              <span className="cp-section-label">SSPlive × Morphqore</span>

              <h1>
  <span className="cp-home-lab-title-line">
    Learn Like a Student.
  </span>
  <span className="cp-home-lab-title-line">
    Work Like an Intern.
  </span>
  <span className="cp-home-lab-title-line">
    Deliver Like a <span className="cp-home-lab-typed-word">{roleWord || "Developer."}</span>
  </span>
</h1>

              <p>
                A modern tech internship lab for students who need more than
                lectures. Learn through live cohorts, move into sprint-style
                execution, submit project work, receive mentor review and build
                proof of capability.
              </p>

              <div className="cp-home-lab-actions">
                <button
                  className="cp-btn cp-btn-solid"
                  type="button"
                  onClick={() => setPage("masterclasses")}
                >
                  Explore Masterclasses
                </button>

                {/* <button
                  className="cp-btn cp-btn-light"
                  type="button"
                  onClick={() => setPage("career")}
                >
                  Teach with SSP Live
                </button> */}
              </div>

              <div className="cp-home-lab-proof-cloud">
                {proofChips.map((chip, index) => (
                  <motion.span
                    key={chip}
                    animate={{ y: [0, index % 2 ? -5 : 5, 0] }}
                    transition={{
                      duration: 4 + index * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {chip}
                  </motion.span>
                ))}
              </div>
            </AnimIn>
          </div>

          <AnimIn dir="left" delay={0.12}>
            <div className="cp-home-lab-visual cp-home-lab-visual-v2">
              <motion.div
                className="cp-home-lab-orbit-ring one"
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="cp-home-lab-orbit-ring two"
                animate={{ rotate: -360 }}
                transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              />

              <div className="cp-home-lab-orbit-nodes">
                {orbitNodes.map((node, index) => (
                  <motion.span
                    key={node}
                    className={`node-${index + 1}`}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 3.8 + index * 0.22,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {node}
                  </motion.span>
                ))}
              </div>

              <motion.div
                className="cp-home-lab-console cp-home-lab-console-v2"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="cp-home-lab-console-top">
                  <span>Internship Lab</span>
                  <strong>Live</strong>
                </div>

                <h3>Capability Path</h3>

                <div className="cp-home-lab-progress">
                  <motion.span
                    initial={{ width: "0%" }}
                    whileInView={{ width: "74%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>

                <div className="cp-home-lab-console-grid">
                  <div>
                    <small>Class</small>
                    <strong>Live Cohort</strong>
                  </div>
                  <div>
                    <small>Work</small>
                    <strong>Sprint Tasks</strong>
                  </div>
                  <div>
                    <small>Proof</small>
                    <strong>GitHub</strong>
                  </div>
                  <div>
                    <small>Review</small>
                    <strong>Mentor</strong>
                  </div>
                </div>
              </motion.div>

              {/* <motion.div
                className="cp-home-lab-float one"
                animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <small>Next step</small>
                <strong>Submit project work for review.</strong>
              </motion.div>

              <motion.div
                className="cp-home-lab-float two"
                animate={{ x: [0, -8, 0], y: [0, 8, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <small>Certificate</small>
                <strong>QR-verifiable progress pathway.</strong>
              </motion.div> */}
            </div>
          </AnimIn>
        </div>
      </section>

      <section className="cp-home-lab-stats cp-home-lab-stats-v2">
        <div className="cp-container cp-home-lab-stats-grid">
          {heroStats.map((item, index) => (
            <AnimIn key={item.label} delay={index * 0.06}>
              <motion.div
                className="cp-home-lab-stat"
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <strong>
                  <CountUp to={item.value} suffix={item.suffix} />
                </strong>
                <p>{item.label}</p>
              </motion.div>
            </AnimIn>
          ))}
        </div>
      </section>

      <section className="cp-section cp-home-lab-intro cp-home-lab-intro-v2">
        <div className="cp-container">
          <AnimIn>
            <span className="cp-section-label">The system</span>
            <h2 className="cp-home-lab-title">
              Not only a class platform. A learning-to-execution system.
            </h2>
          </AnimIn>

          <div className="cp-home-lab-pillar-grid cp-home-lab-pillar-grid-v2">
            {labPillars.map((pillar, index) => (
              <AnimIn key={pillar.label} delay={index * 0.08}>
                <motion.article
                  className="cp-home-lab-pillar cp-home-lab-pillar-v2"
                  whileHover={{ y: -10, rotate: index === 1 ? 0 : index === 0 ? -1 : 1 }}
                  animate={{ y: [0, index % 2 ? -7 : 7, 0] }}
                  transition={{
                    y: {
                      duration: 5.5 + index * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    default: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  <div className="cp-pillar-number">{pillar.label}</div>
                  <span>{pillar.eyebrow}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </motion.article>
              </AnimIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-section cp-home-lab-workflow-section cp-home-lab-workflow-section-v2">
        <div className="cp-container">
          <AnimIn>
            <span className="cp-section-label">How it works</span>
            <h2 className="cp-home-lab-title light">
              From learning to internship-style execution.
            </h2>
          </AnimIn>

          <div className="cp-home-lab-workflow cp-home-lab-workflow-v2">
            {workflowSteps.map((step, index) => (
              <AnimIn key={step.step} delay={index * 0.05}>
                <motion.article
                  className="cp-home-lab-step cp-home-lab-step-v2"
                  whileHover={{ y: -8 }}
                  animate={{ y: [0, index % 2 ? 6 : -6, 0] }}
                  transition={{
                    y: {
                      duration: 5 + index * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    default: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </motion.article>
              </AnimIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-section cp-home-lab-workspace-section-v2">
        <div className="cp-container">
          <AnimIn>
            <span className="cp-section-label">Student workspace</span>
            <h2 className="cp-home-lab-title">
              A dashboard direction built around capability proof.
            </h2>
          </AnimIn>

          <div className="cp-home-lab-workspace-grid cp-home-lab-workspace-grid-v2">
            {workspaceCards.map((card, index) => (
              <AnimIn key={card.label} delay={index * 0.07}>
                <motion.article
                  className={`cp-home-lab-workspace-card cp-home-lab-workspace-card-v2 accent-${card.accent}`}
                  whileHover={{ y: -10, scale: 1.015 }}
                  animate={{ y: [0, index % 2 ? -8 : 8, 0] }}
                  transition={{
                    y: {
                      duration: 6 + index * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    default: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  <div>
                    <span>{card.label}</span>
                    <em>{card.status}</em>
                  </div>

                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </motion.article>
              </AnimIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-section cp-home-lab-audience-section cp-home-lab-audience-section-v2">
        <div className="cp-container cp-home-lab-audience-grid">
          <AnimIn>
            <div>
              <span className="cp-section-label">Built for students</span>
              <h2 className="cp-home-lab-title">
                For learners who need practical proof, not just course completion.
              </h2>
              <p>
                The experience is shaped for engineering, BCA, MCA, Diploma IT
                and early-career learners who want a more serious path from
                learning to project delivery.
              </p>
            </div>
          </AnimIn>

          <div className="cp-home-lab-audience-list cp-home-lab-audience-list-v2">
            {audienceCards.map((item, index) => (
              <AnimIn key={item} delay={index * 0.05}>
                <motion.div
                  className="cp-home-lab-audience-item"
                  whileHover={{ x: index % 2 ? -6 : 6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                </motion.div>
              </AnimIn>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="cp-section cp-class-section cp-home-lab-live-section-v2">
        <div className="cp-container">
          <AnimIn style={{ marginBottom: 28 }}>
            <div className="cp-section-head">
              <div>
                <span className="cp-section-label">Live masterclasses</span>
                <h2 className="cp-home-lab-title">
                  Start with a live session. Build toward execution.
                </h2>
              </div>

              <button
                className="cp-btn cp-btn-light"
                type="button"
                onClick={() => setPage("masterclasses")}
              >
                View all sessions
              </button>
            </div>
          </AnimIn>

          {featuredClasses.length ? (
            <div className="cp-detail-stack">
              {featuredClasses.map((mc, index) => (
                <CrystalDetailCard
                  key={mc.id}
                  mc={mc}
                  idx={index}
                  setPage={setPage}
                  onOpen={openClass}
                />
              ))}
            </div>
          ) : (
            <div className="cp-empty-block">
              <h3>No sessions available yet</h3>
              <p>Active masterclasses will appear here once added from admin.</p>
            </div>
          )}
        </div>
      </section> */}

      <section className="cp-home-lab-outcome cp-home-lab-outcome-v2">
        <div className="cp-container cp-home-lab-outcome-grid">
          <AnimIn>
            <div className="cp-home-lab-outcome-copy">
              <span className="cp-section-label">Outcome</span>
              <h2>Build a work-backed learning profile.</h2>
              <p>
                The goal is to help students move beyond passive watching and
                toward a visible record of learning, execution, feedback and
                verification.
              </p>
            </div>
          </AnimIn>

          <div className="cp-home-lab-outcome-list">
            {outcomeItems.map((item, index) => (
              <AnimIn key={item} delay={index * 0.05}>
                <motion.div
                  className="cp-home-lab-outcome-item"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                </motion.div>
              </AnimIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}