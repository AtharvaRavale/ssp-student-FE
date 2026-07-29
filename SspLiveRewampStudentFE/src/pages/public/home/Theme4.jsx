// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   clearStudentAuth,
//   getStoredStudent,
//   publicSessionApi,
// } from "../../../api/masterclassApi";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { useTypewriter } from "./animation.jsx";
// import { CareerPage } from "./CareerPage.jsx";
// import { ChangePasswordPage, LoginPage, RegisterPage } from "./AuthPages.jsx";
// import { ClassDetailPage } from "./ClassDetailPage.jsx";
// import { ClickBurstLayer } from "./ClickBurstLayer.jsx";
// import { CrystalStyles } from "./CrystalStyles.jsx";
// import { InquiryPopup } from "./InquiryPopup.jsx";
// import { MyClassesPage } from "./MyClassesPage.jsx";
// import { NotFoundPage } from "./NotFoundPage.jsx";
// import { ThemeHomeContent } from "./ThemeHomeContent.jsx";
// import { ThemeMasterclassesContent } from "./ThemeMasterclassesContent.jsx";
// import { ThemeNavbar } from "./ThemeNavbar.jsx";
// import {
//   asArray,
//   buildClassDetailUrl,
//   buildSessionListParams,
//   getNextPageUrl,
//   mapSessionToCard,
// } from "./sessionUtils.js";

// export function Theme4({ page, setPage, detailId }) {
//   const navigate = useNavigate();
//   const typed = useTypewriter([
//     "Projects.",
//     "Apps.",
//     "Skills.",
//     "Career Clarity.",
//   ]);
//   const crystalPalettes = [
//     {
//       color: "#0D9488",
//       colorEnd: "#0EA5E9",
//       bg: "rgba(13,148,136,.08)",
//       lightColor: "#99F6E4",
//       shadow: "rgba(13,148,136,.30)",
//     },
//     {
//       color: "#0891B2",
//       colorEnd: "#2563EB",
//       bg: "rgba(8,145,178,.08)",
//       lightColor: "#A5F3FC",
//       shadow: "rgba(8,145,178,.30)",
//     },
//     {
//       color: "#7C3AED",
//       colorEnd: "#DB2777",
//       bg: "rgba(124,58,237,.08)",
//       lightColor: "#DDD6FE",
//       shadow: "rgba(124,58,237,.30)",
//     },
//   ];

//   const [sessions, setSessions] = useState([]);
//   const [loadingSessions, setLoadingSessions] = useState(false);
//   const [loadingMoreSessions, setLoadingMoreSessions] = useState(false);
//   const [sessionError, setSessionError] = useState("");
//   const [sessionNextUrl, setSessionNextUrl] = useState("");
//   const [hasMoreSessions, setHasMoreSessions] = useState(false);
//   const [student, setStudent] = useState(() => getStoredStudent());
//   const [accountOpen, setAccountOpen] = useState(false);
//   const [classSearch, setClassSearch] = useState("");
//   const accountRef = useRef(null);
//   const sessionSentinelRef = useRef(null);
//   const sessionRequestRef = useRef(0);
//   const activeSessionSearch = page === "masterclasses" ? classSearch.trim() : "";

//   const fetchSessions = useCallback(
//     async ({ reset = false, nextUrl = "" } = {}) => {
//       const shouldLoadSessions = page === "home" || page === "masterclasses";
//       if (!shouldLoadSessions) return;

//       const requestId = ++sessionRequestRef.current;
//       if (reset) {
//         setLoadingSessions(true);
//         setLoadingMoreSessions(false);
//         setSessionNextUrl("");
//         setHasMoreSessions(false);
//       } else {
//         setLoadingMoreSessions(true);
//       }
//       setSessionError("");

//       try {
//         const response = nextUrl
//           ? await publicSessionApi.listByUrl(nextUrl)
//           : await publicSessionApi.list(
//               buildSessionListParams({ search: activeSessionSearch, page: 1 }),
//             );

//         if (requestId !== sessionRequestRef.current) return;

//         const { data } = response;
//         const nextItems = asArray(data);
//         const nextPageUrl = getNextPageUrl(data);

//         setSessions((current) => (reset ? nextItems : [...current, ...nextItems]));
//         setSessionNextUrl(nextPageUrl);
//         setHasMoreSessions(Boolean(nextPageUrl));
//       } catch (error) {
//         if (requestId !== sessionRequestRef.current) return;
//         if (reset) setSessions([]);
//         setSessionError(
//           getApiErrorMessage(error, "Could not load live sessions."),
//         );
//       } finally {
//         if (requestId === sessionRequestRef.current) {
//           setLoadingSessions(false);
//           setLoadingMoreSessions(false);
//         }
//       }
//     },
//     [activeSessionSearch, page],
//   );

//   useEffect(() => {
//     const shouldLoadSessions = page === "home" || page === "masterclasses";

//     if (!shouldLoadSessions) {
//       setLoadingSessions(false);
//       setLoadingMoreSessions(false);
//       return undefined;
//     }

//     const delay = page === "masterclasses" ? 350 : 0;
//     const timer = window.setTimeout(() => {
//       fetchSessions({ reset: true });
//     }, delay);

//     return () => window.clearTimeout(timer);
//   }, [page, activeSessionSearch, fetchSessions]);

//   useEffect(() => {
//     if (page !== "masterclasses") return undefined;
//     const node = sessionSentinelRef.current;
//     if (!node) return undefined;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (
//           entry.isIntersecting &&
//           sessionNextUrl &&
//           hasMoreSessions &&
//           !loadingSessions &&
//           !loadingMoreSessions
//         ) {
//           fetchSessions({ reset: false, nextUrl: sessionNextUrl });
//         }
//       },
//       { rootMargin: "260px 0px" },
//     );

//     observer.observe(node);
//     return () => observer.disconnect();
//   }, [
//     page,
//     sessionNextUrl,
//     hasMoreSessions,
//     loadingSessions,
//     loadingMoreSessions,
//     fetchSessions,
//   ]);

//   useEffect(() => {
//     const refreshStudent = () => setStudent(getStoredStudent());
//     window.addEventListener("ssp_student_auth_changed", refreshStudent);
//     window.addEventListener("storage", refreshStudent);
//     return () => {
//       window.removeEventListener("ssp_student_auth_changed", refreshStudent);
//       window.removeEventListener("storage", refreshStudent);
//     };
//   }, []);

//   useEffect(() => {
//     const onClickOutside = (event) => {
//       if (accountRef.current && !accountRef.current.contains(event.target))
//         setAccountOpen(false);
//     };
//     document.addEventListener("mousedown", onClickOutside);
//     return () => document.removeEventListener("mousedown", onClickOutside);
//   }, []);

//   const sourceSessions = sessions;

//   const crystalClasses = useMemo(
//     () =>
//       sourceSessions.map((mc, i) =>
//         mapSessionToCard(mc, i, crystalPalettes[i % crystalPalettes.length]),
//       ),
//     [sourceSessions],
//   );

//   const doLogout = () => {
//     clearStudentAuth();
//     setAccountOpen(false);
//     setPage("home");
//   };

//   const openClass = (id) => {
//     if (String(id || "").startsWith("static-")) {
//       setPage("register");
//       return;
//     }
//     navigate(buildClassDetailUrl(id, { masterclass_id: id }));
//   };

//   return (
//     <div className="crystal-pro-page">
//       <ClickBurstLayer />
//       <CrystalStyles />
//       <ThemeNavbar
//         page={page}
//         setPage={setPage}
//         student={student}
//         accountOpen={accountOpen}
//         setAccountOpen={setAccountOpen}
//         accountRef={accountRef}
//         doLogout={doLogout}
//       />
//       <InquiryPopup page={page} />

//       {page === "home" ? (
//         <ThemeHomeContent
//           typed={typed}
//           setPage={setPage}
//           crystalClasses={crystalClasses}
//           openClass={openClass}
//         />
//       ) : page === "masterclasses" ? (
//         <ThemeMasterclassesContent
//           classSearch={classSearch}
//           setClassSearch={setClassSearch}
//           loadingSessions={loadingSessions}
//           loadingMoreSessions={loadingMoreSessions}
//           sessionError={sessionError}
//           sessions={sessions}
//           crystalClasses={crystalClasses}
//           openClass={openClass}
//           sessionSentinelRef={sessionSentinelRef}
//           hasMoreSessions={hasMoreSessions}
//           setPage={setPage}
//         />
//       ) : page === "login" ? (
//         <LoginPage setPage={setPage} />
//       ) : page === "register" ? (
//         <RegisterPage setPage={setPage} />
//       ) : page === "detail" ? (
//         <ClassDetailPage detailId={detailId} setPage={setPage} />
//       ) : page === "career" ? (
//         <CareerPage />
//       ) : page === "change-password" ? (
//         <ChangePasswordPage setPage={setPage} />
//       ) : page === "my-classes" ? (
//         <MyClassesPage setPage={setPage} />
//       ) : page === "not-found" ? (
//         <NotFoundPage setPage={setPage} />
//       ) : (
//         <LoginPage setPage={setPage} />
//       )}
//       <footer className="cp-footer">
//         <strong>SSP Live</strong>
//         <span>© 2026 SSP Live. All rights reserved.</span>
//       </footer>
//     </div>
//   );
// }



import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  clearStudentAuth,
  getStoredStudent,
  publicSessionApi,
} from "../../../api/masterclassApi";
import { getApiErrorMessage } from "../../../utils/apiError";
import { useTypewriter } from "./animation.jsx";
import { CareerPage } from "./CareerPage.jsx";
import { ChangePasswordPage, LoginPage, RegisterPage } from "./AuthPages.jsx";
import { ClassDetailPage } from "./ClassDetailPage.jsx";
import { ClickBurstLayer } from "./ClickBurstLayer.jsx";
import { CrystalStyles } from "./CrystalStyles.jsx";
import { InquiryPopup } from "./InquiryPopup.jsx";
import { MyClassesPage } from "./MyClassesPage.jsx";
import { NotFoundPage } from "./NotFoundPage.jsx";
import { ThemeHomeContent } from "./ThemeHomeContent.jsx";
import { ThemeMasterclassesContent } from "./ThemeMasterclassesContent.jsx";
import { ThemeNavbar } from "./ThemeNavbar.jsx";
import {
  asArray,
  buildClassDetailUrl,
  buildSessionListParams,
  getNextPageUrl,
  mapSessionToCard,
} from "./sessionUtils.js";

export function Theme4({ page, setPage, detailId }) {
  const navigate = useNavigate();

  const typed = useTypewriter([
    "confidence.",
    "real projects.",
    "career clarity.",
    "live guidance.",
  ]);

  const crystalPalettes = [
    {
      color: "#235347",
      colorEnd: "#8EB69B",
      bg: "rgba(35,83,71,.08)",
      lightColor: "#BFD4C5",
      shadow: "rgba(35,83,71,.28)",
    },
    {
      color: "#1B3F35",
      colorEnd: "#8EB69B",
      bg: "rgba(27,63,53,.08)",
      lightColor: "#E7F1E8",
      shadow: "rgba(27,63,53,.26)",
    },
    {
      color: "#6F967A",
      colorEnd: "#235347",
      bg: "rgba(142,182,155,.12)",
      lightColor: "#DCEADF",
      shadow: "rgba(35,83,71,.24)",
    },
  ];

  const [sessions, setSessions] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [loadingMoreSessions, setLoadingMoreSessions] = useState(false);
  const [sessionError, setSessionError] = useState("");
  const [sessionNextUrl, setSessionNextUrl] = useState("");
  const [hasMoreSessions, setHasMoreSessions] = useState(false);
  const [student, setStudent] = useState(() => getStoredStudent());
  const [accountOpen, setAccountOpen] = useState(false);
  const [classSearch, setClassSearch] = useState("");

  const accountRef = useRef(null);
  const sessionSentinelRef = useRef(null);
  const sessionRequestRef = useRef(0);

  const activeSessionSearch =
    page === "masterclasses" ? classSearch.trim() : "";

  const fetchSessions = useCallback(
    async ({ reset = false, nextUrl = "" } = {}) => {
      const shouldLoadSessions = page === "home" || page === "masterclasses";
      if (!shouldLoadSessions) return;

      const requestId = ++sessionRequestRef.current;

      if (reset) {
        setLoadingSessions(true);
        setLoadingMoreSessions(false);
        setSessionNextUrl("");
        setHasMoreSessions(false);
      } else {
        setLoadingMoreSessions(true);
      }

      setSessionError("");

      try {
        const response = nextUrl
          ? await publicSessionApi.listByUrl(nextUrl)
          : await publicSessionApi.list(
              buildSessionListParams({
                search: activeSessionSearch,
                page: 1,
              }),
            );

        if (requestId !== sessionRequestRef.current) return;

        const { data } = response;
        const nextItems = asArray(data);
        const nextPageUrl = getNextPageUrl(data);

        setSessions((current) =>
          reset ? nextItems : [...current, ...nextItems],
        );
        setSessionNextUrl(nextPageUrl);
        setHasMoreSessions(Boolean(nextPageUrl));
      } catch (error) {
        if (requestId !== sessionRequestRef.current) return;

        if (reset) setSessions([]);

        setSessionError(
          getApiErrorMessage(error, "Could not load live sessions."),
        );
      } finally {
        if (requestId === sessionRequestRef.current) {
          setLoadingSessions(false);
          setLoadingMoreSessions(false);
        }
      }
    },
    [activeSessionSearch, page],
  );

  useEffect(() => {
    const shouldLoadSessions = page === "home" || page === "masterclasses";

    if (!shouldLoadSessions) {
      setLoadingSessions(false);
      setLoadingMoreSessions(false);
      return undefined;
    }

    const delay = page === "masterclasses" ? 350 : 0;

    const timer = window.setTimeout(() => {
      fetchSessions({ reset: true });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [page, activeSessionSearch, fetchSessions]);

  useEffect(() => {
    if (page !== "masterclasses") return undefined;

    const node = sessionSentinelRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          sessionNextUrl &&
          hasMoreSessions &&
          !loadingSessions &&
          !loadingMoreSessions
        ) {
          fetchSessions({ reset: false, nextUrl: sessionNextUrl });
        }
      },
      { rootMargin: "260px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [
    page,
    sessionNextUrl,
    hasMoreSessions,
    loadingSessions,
    loadingMoreSessions,
    fetchSessions,
  ]);

  useEffect(() => {
    const refreshStudent = () => setStudent(getStoredStudent());

    window.addEventListener("ssp_student_auth_changed", refreshStudent);
    window.addEventListener("storage", refreshStudent);

    return () => {
      window.removeEventListener("ssp_student_auth_changed", refreshStudent);
      window.removeEventListener("storage", refreshStudent);
    };
  }, []);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const crystalClasses = useMemo(
    () =>
      sessions.map((mc, index) =>
        mapSessionToCard(mc, index, crystalPalettes[index % crystalPalettes.length]),
      ),
    [sessions],
  );

  const doLogout = () => {
    clearStudentAuth();
    setAccountOpen(false);
    setPage("home");
  };

  const openClass = (id) => {
    if (String(id || "").startsWith("static-")) {
      setPage("register");
      return;
    }

    navigate(buildClassDetailUrl(id, { masterclass_id: id }));
  };

  const renderedPage =
    page === "home" ? (
      <ThemeHomeContent
        typed={typed}
        setPage={setPage}
        crystalClasses={crystalClasses}
        openClass={openClass}
      />
    ) : page === "masterclasses" ? (
      <ThemeMasterclassesContent
        classSearch={classSearch}
        setClassSearch={setClassSearch}
        loadingSessions={loadingSessions}
        loadingMoreSessions={loadingMoreSessions}
        sessionError={sessionError}
        sessions={sessions}
        crystalClasses={crystalClasses}
        openClass={openClass}
        sessionSentinelRef={sessionSentinelRef}
        hasMoreSessions={hasMoreSessions}
        setPage={setPage}
      />
    ) : page === "login" ? (
      <LoginPage setPage={setPage} />
    ) : page === "register" ? (
      <RegisterPage setPage={setPage} />
    ) : page === "detail" ? (
      <ClassDetailPage detailId={detailId} setPage={setPage} />
    ) : page === "career" ? (
      <CareerPage />
    ) : page === "change-password" ? (
      <ChangePasswordPage setPage={setPage} />
    ) : page === "my-classes" ? (
      <MyClassesPage setPage={setPage} />
    ) : page === "not-found" ? (
      <NotFoundPage setPage={setPage} />
    ) : (
      <LoginPage setPage={setPage} />
    );

  return (
    <div className="crystal-pro-page">
      <ClickBurstLayer />
      <CrystalStyles />

      <ThemeNavbar
        page={page}
        setPage={setPage}
        student={student}
        accountOpen={accountOpen}
        setAccountOpen={setAccountOpen}
        accountRef={accountRef}
        doLogout={doLogout}
      />

      <InquiryPopup page={page} />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${page}-${detailId || ""}`}
          className="cp-page-transition"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderedPage}
        </motion.div>
      </AnimatePresence>

      <footer className="cp-footer">
        <strong>SSP Live</strong>
        <span>© 2026 SSP Live. All rights reserved.</span>
      </footer>
    </div>
  );
}