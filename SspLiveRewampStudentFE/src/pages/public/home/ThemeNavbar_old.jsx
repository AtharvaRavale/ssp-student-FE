// import { getDisplayEmail } from "./sessionUtils.js";

// export function ThemeNavbar({
//   page,
//   setPage,
//   student,
//   accountOpen,
//   setAccountOpen,
//   accountRef,
//   doLogout,
// }) {
//   return (
// <nav className="cp-nav">
//       <button
//         className="cp-logo"
//         type="button"
//         onClick={() => setPage("home")}
//       >
//         SSP<span>Live</span>
//       </button>
//       <div className="cp-nav-links">
//         <button type="button" onClick={() => setPage("masterclasses")}>
//           Masterclasses
//         </button>
//         {!student ? (
//           <button type="button" onClick={() => setPage("career")}>
//             Career
//           </button>
//         ) : null}
//       </div>
//       <div className="cp-nav-actions">
//         {page !== "home" && (
//           <button
//             className="cp-nav-secondary"
//             type="button"
//             onClick={() => setPage("home")}
//           >
//             ← Home
//           </button>
//         )}
    
//         {student ? (
//           <div className="cp-account" ref={accountRef}>
//             <button
//               className="cp-account-trigger"
//               type="button"
//               onClick={() => setAccountOpen((value) => !value)}
//               aria-expanded={accountOpen}
//             >
//               <span className="cp-account-avatar">
//                 {getDisplayEmail(student).charAt(0).toUpperCase()}
//               </span>
//               <span className="cp-account-email">
//                 {getDisplayEmail(student)}
//               </span>
//               <span className="cp-account-caret">⌄</span>
//             </button>
//             {accountOpen ? (
//               <div className="cp-account-menu">
//                 <div className="cp-account-head">
//                   <strong>
//                     {student?.name || student?.full_name || "Student Account"}
//                   </strong>
//                   <small>{getDisplayEmail(student)}</small>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setAccountOpen(false);
//                     setPage("my-classes");
//                   }}
//                 >
//                   My Classes
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setAccountOpen(false);
//                     setPage("masterclasses");
//                   }}
//                 >
//                   Masterclasses
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setAccountOpen(false);
//                     setPage("change-password");
//                   }}
//                 >
//                   Change password
//                 </button>
//                 <button type="button" className="danger" onClick={doLogout}>
//                   Logout
//                 </button>
//               </div>
//             ) : null}
//           </div>
//         ) : (
//           <>
//             <button
//               className="cp-nav-secondary"
//               type="button"
//               onClick={() => setPage("login")}
//             >
//               Login
//             </button>
//             <button
//               className="cp-nav-primary"
//               type="button"
//               onClick={() => setPage("register")}
//             >
//               Register
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//       );
// }



// import { motion, AnimatePresence } from "framer-motion";
// import { getDisplayEmail } from "./sessionUtils.js";

// export function ThemeNavbar({
//   page,
//   setPage,
//   student,
//   accountOpen,
//   setAccountOpen,
//   accountRef,
//   doLogout,
// }) {
//   const navItems = [
//     { id: "masterclasses", label: "Masterclasses" },
//     ...(!student ? [{ id: "career", label: "Teach" }] : []),
//   ];

//   return (
//     <nav className="cp-nav">
//       <button
//         className="cp-logo"
//         type="button"
//         onClick={() => setPage("home")}
//         aria-label="SSP Live home"
//       >
//         <span className="cp-logo-mark">S</span>
//         <span className="cp-logo-text">
//           SSP<span>Live</span>
//         </span>
//       </button>

//       <div className="cp-nav-links" aria-label="Primary navigation">
//         {navItems.map((item) => (
//           <button
//             key={item.id}
//             type="button"
//             className={`cp-nav-link ${page === item.id ? "is-active" : ""}`}
//             onClick={() => setPage(item.id)}
//           >
//             {item.label}
//           </button>
//         ))}
//       </div>

//       <div className="cp-nav-actions">
//         {page !== "home" ? (
//           <button
//             className="cp-nav-secondary"
//             type="button"
//             onClick={() => setPage("home")}
//           >
//             Home
//           </button>
//         ) : null}

//         {student ? (
//           <div className="cp-account" ref={accountRef}>
//             <button
//               className="cp-account-trigger"
//               type="button"
//               onClick={() => setAccountOpen((value) => !value)}
//               aria-expanded={accountOpen}
//             >
//               <span className="cp-account-avatar">
//                 {getDisplayEmail(student).charAt(0).toUpperCase()}
//               </span>
//               <span className="cp-account-email">
//                 {getDisplayEmail(student)}
//               </span>
//               <span className="cp-account-caret">⌄</span>
//             </button>

//             <AnimatePresence>
//               {accountOpen ? (
//                 <motion.div
//                   className="cp-account-menu"
//                   initial={{ opacity: 0, y: 10, scale: 0.97 }}
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   exit={{ opacity: 0, y: 8, scale: 0.97 }}
//                   transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
//                 >
//                   <div className="cp-account-head">
//                     <strong>
//                       {student?.name ||
//                         student?.full_name ||
//                         "Student Account"}
//                     </strong>
//                     <small>{getDisplayEmail(student)}</small>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       setAccountOpen(false);
//                       setPage("my-classes");
//                     }}
//                   >
//                     My Classes
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       setAccountOpen(false);
//                       setPage("masterclasses");
//                     }}
//                   >
//                     Browse Masterclasses
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       setAccountOpen(false);
//                       setPage("change-password");
//                     }}
//                   >
//                     Change Password
//                   </button>

//                   <button type="button" className="danger" onClick={doLogout}>
//                     Logout
//                   </button>
//                 </motion.div>
//               ) : null}
//             </AnimatePresence>
//           </div>
//         ) : (
//           <>
//             <button
//               className="cp-nav-secondary"
//               type="button"
//               onClick={() => setPage("login")}
//             >
//               Login
//             </button>

//             <button
//               className="cp-nav-primary"
//               type="button"
//               onClick={() => setPage("register")}
//             >
//               Create Account
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }


import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  getDisplayEmail,
} from "./sessionUtils.js";

const COURSE_PAGES = [
  "courses",
  "course",
  "course-detail",
  "course-enrollment",
  "course-enrollment-detail",
  "my-course-detail",
  "course-learning",
  "learning",
];

const MASTERCLASS_PAGES = [
  "masterclasses",
  "detail",
];

const getStudentName = (
  student,
) =>
  student?.name ||
  student?.full_name ||
  student?.display_name ||
  [
    student?.first_name,
    student?.last_name,
  ]
    .filter(Boolean)
    .join(" ") ||
  "Student Account";

const getStudentInitial = (
  student,
) => {
  const name =
    getStudentName(student);

  const email =
    getDisplayEmail(student);

  return String(
    name !== "Student Account"
      ? name
      : email || "S",
  )
    .trim()
    .charAt(0)
    .toUpperCase();
};

export function ThemeNavbar({
  page,
  setPage,
  student,
  accountOpen,
  setAccountOpen,
  accountRef,
  doLogout,
}) {
  const navItems = [
    {
      id: "courses",
      label: "Courses",
      isActive:
        COURSE_PAGES.includes(
          page,
        ),
    },
    {
      id: "masterclasses",
      label:
        "Live Masterclasses",
      isActive:
        MASTERCLASS_PAGES.includes(
          page,
        ),
    },
    // ...(!student
    //   ? [
    //       {
    //         id: "career",
    //         label: "Teach",
    //         isActive:
    //           page === "career",
    //       },
    //     ]
    //   : []),
  ];

  const studentEmail =
    getDisplayEmail(student);

  const goToPage = (
    nextPage,
  ) => {
    setAccountOpen(false);
    setPage(nextPage);
  };

  return (
    <nav className="cp-nav">
      <button
        className="cp-logo"
        type="button"
        onClick={() =>
          goToPage("home")
        }
        aria-label="SSP Live home"
      >
        <span className="cp-logo-mark">
          S
        </span>

        <span className="cp-logo-text">
          SSP<span>Live</span>
        </span>
      </button>

      <div
        className="cp-nav-links"
        aria-label="Primary navigation"
      >
        {navItems.map(
          (item) => (
            <button
              key={item.id}
              type="button"
              className={`cp-nav-link ${
                item.isActive
                  ? "is-active"
                  : ""
              }`}
              onClick={() =>
                goToPage(
                  item.id,
                )
              }
            >
              {item.label}
            </button>
          ),
        )}
      </div>

      <div className="cp-nav-actions">
        {page !== "home" ? (
          <button
            className="cp-nav-secondary"
            type="button"
            onClick={() =>
              goToPage("home")
            }
          >
            Home
          </button>
        ) : null}

        {student ? (
          <div
            className="cp-account"
            ref={accountRef}
          >
            <button
              className="cp-account-trigger"
              type="button"
              onClick={() =>
                setAccountOpen(
                  (value) =>
                    !value,
                )
              }
              aria-expanded={
                accountOpen
              }
              aria-haspopup="menu"
            >
              <span className="cp-account-avatar">
                {getStudentInitial(
                  student,
                )}
              </span>

              <span className="cp-account-email">
                {studentEmail ||
                  getStudentName(
                    student,
                  )}
              </span>

              <span
                className="cp-account-caret"
                aria-hidden="true"
              >
                ⌄
              </span>
            </button>

            <AnimatePresence>
              {accountOpen ? (
                <motion.div
                  className="cp-account-menu"
                  role="menu"
                  initial={{
                    opacity: 0,
                    y: 10,
                    scale: 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: 8,
                    scale: 0.97,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: [
                      0.16,
                      1,
                      0.3,
                      1,
                    ],
                  }}
                >
                  <div className="cp-account-head">
                    <strong>
                      {getStudentName(
                        student,
                      )}
                    </strong>

                    {studentEmail ? (
                      <small>
                        {
                          studentEmail
                        }
                      </small>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    className={
                      page ===
                        "my-courses" ||
                      COURSE_PAGES.includes(
                        page,
                      )
                        ? "is-active"
                        : ""
                    }
                    onClick={() =>
                      goToPage(
                        "my-courses",
                      )
                    }
                  >
                    My Courses
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    className={
                      page ===
                      "my-classes"
                        ? "is-active"
                        : ""
                    }
                    onClick={() =>
                      goToPage(
                        "my-classes",
                      )
                    }
                  >
                    My Enrolled Masterclasses
                  </button>

                  <div
                    className="cp-account-menu-divider"
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      goToPage(
                        "courses",
                      )
                    }
                  >
                    Browse Courses
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      goToPage(
                        "masterclasses",
                      )
                    }
                  >
                    Upcoming Masterclasses
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      goToPage(
                        "change-password",
                      )
                    }
                  >
                    Change Password
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    className="danger"
                    onClick={() => {
                      setAccountOpen(
                        false,
                      );

                      doLogout();
                    }}
                  >
                    Logout
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ) : (
          <>
            <button
              className="cp-nav-secondary"
              type="button"
              onClick={() =>
                goToPage(
                  "login",
                )
              }
            >
              Login
            </button>

            <button
              className="cp-nav-primary"
              type="button"
              onClick={() =>
                goToPage(
                  "register",
                )
              }
            >
              Create Account
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default ThemeNavbar;