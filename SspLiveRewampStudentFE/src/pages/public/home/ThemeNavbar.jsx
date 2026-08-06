import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  Check,
  ChevronDown,
  Monitor,
  Moon,
  Palette,
  Sun,
  WalletCards,
} from "lucide-react";

import morphQoreDarkLogo from "../../../assets/brand/morphqore-dark.png";
import morphQoreLightLogo from "../../../assets/brand/morphqore-light.png";

import {
  useStudentTheme,
} from "../../../theme/ThemeProvider.jsx";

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

const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    description:
      "Bright white surfaces",
    Icon: Sun,
  },
  {
    id: "dark",
    label: "Dark",
    description:
      "Black premium surfaces",
    Icon: Moon,
  },
  {
    id: "system",
    label: "System",
    description:
      "Follow your device",
    Icon: Monitor,
  },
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

const getThemeIcon = (
  resolvedTheme,
) =>
  resolvedTheme === "dark"
    ? Moon
    : Sun;

export function ThemeNavbar({
  page,
  setPage,
  student,
  accountOpen,
  setAccountOpen,
  accountRef,
  doLogout,
}) {
  const {
    theme,
    resolvedTheme,
    changeTheme,
    isTransitioning,
  } = useStudentTheme();

  const [themeMenuOpen, setThemeMenuOpen] =
    useState(false);

  const themeMenuRef =
    useRef(null);

  const ActiveThemeIcon =
    getThemeIcon(
      resolvedTheme,
    );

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
  ];

  const studentEmail =
    getDisplayEmail(student);

  useEffect(() => {
    const closeThemeMenu = (
      event,
    ) => {
      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(
          event.target,
        )
      ) {
        setThemeMenuOpen(false);
      }
    };

    const closeOnEscape = (
      event,
    ) => {
      if (
        event.key === "Escape"
      ) {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      closeThemeMenu,
    );

    document.addEventListener(
      "keydown",
      closeOnEscape,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        closeThemeMenu,
      );

      document.removeEventListener(
        "keydown",
        closeOnEscape,
      );
    };
  }, []);

  const goToPage = (
    nextPage,
  ) => {
    setThemeMenuOpen(false);
    setAccountOpen(false);
    setPage(nextPage);
  };

  const selectTheme = (
    nextTheme,
  ) => {
    if (isTransitioning) {
      return;
    }

    setThemeMenuOpen(false);
    changeTheme(nextTheme);
  };

  return (
    <nav className="cp-nav">
      <button
        className="cp-logo"
        type="button"
        onClick={() =>
          goToPage("home")
        }
        aria-label="SSP Live and MorphQore home"
      >
        <span className="cp-ssp-brand">
          <span className="cp-logo-mark">
            S
          </span>

          <span className="cp-logo-text">
            SSP<span>Live</span>
          </span>
        </span>

        <span
          className="cp-brand-divider"
          aria-hidden="true"
        />

        <span className="cp-morph-brand">
          <img
            className="cp-morph-logo cp-morph-logo--light"
            src={morphQoreLightLogo}
            alt="MorphQore"
          />

          <img
            className="cp-morph-logo cp-morph-logo--dark"
            src={morphQoreDarkLogo}
            alt="MorphQore"
          />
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

        <div
          className="cp-theme-control"
          ref={themeMenuRef}
        >
          <button
            className={`cp-theme-trigger ${
              themeMenuOpen
                ? "is-open"
                : ""
            }`}
            type="button"
            onClick={() =>
              setThemeMenuOpen(
                (value) =>
                  !value,
              )
            }
            aria-label="Change appearance"
            aria-expanded={
              themeMenuOpen
            }
            aria-haspopup="menu"
          >
            <span className="cp-theme-trigger-icon">
              <ActiveThemeIcon
                size={17}
                strokeWidth={2.2}
              />
            </span>

            <span className="cp-theme-trigger-copy">
              <small>
                Appearance
              </small>

              <strong>
                {theme === "system"
                  ? "System"
                  : resolvedTheme ===
                      "dark"
                    ? "Dark"
                    : "Light"}
              </strong>
            </span>

            <ChevronDown
              className="cp-theme-trigger-chevron"
              size={16}
              strokeWidth={2.2}
            />
          </button>

          <AnimatePresence>
            {themeMenuOpen ? (
              <motion.div
                className="cp-theme-menu"
                role="menu"
                initial={{
                  opacity: 0,
                  y: -12,
                  scaleY: 0.88,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scaleY: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                  scaleY: 0.9,
                }}
                transition={{
                  duration: 0.24,
                  ease: [
                    0.16,
                    1,
                    0.3,
                    1,
                  ],
                }}
                style={{
                  transformOrigin:
                    "top right",
                }}
              >
                <div className="cp-theme-menu-head">
                  <span className="cp-theme-menu-head-icon">
                    <Palette
                      size={17}
                      strokeWidth={2.2}
                    />
                  </span>

                  <span>
                    <strong>
                      Appearance
                    </strong>
                    <small>
                      Select your preferred theme
                    </small>
                  </span>
                </div>

                <div className="cp-theme-options">
                  {THEME_OPTIONS.map(
                    ({
                      id,
                      label,
                      description,
                      Icon,
                    }) => {
                      const isActive =
                        theme === id;

                      return (
                        <button
                          key={id}
                          type="button"
                          role="menuitemradio"
                          aria-checked={
                            isActive
                          }
                          className={`cp-theme-option ${
                            isActive
                              ? "is-active"
                              : ""
                          }`}
                          disabled={
                            isTransitioning
                          }
                          onClick={() =>
                            selectTheme(
                              id,
                            )
                          }
                        >
                          <span className="cp-theme-option-icon">
                            <Icon
                              size={18}
                              strokeWidth={2.2}
                            />
                          </span>

                          <span className="cp-theme-option-copy">
                            <strong>
                              {label}
                            </strong>
                            <small>
                              {
                                description
                              }
                            </small>
                          </span>

                          <span className="cp-theme-option-check">
                            {isActive ? (
                              <Check
                                size={16}
                                strokeWidth={3}
                              />
                            ) : null}
                          </span>
                        </button>
                      );
                    },
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {student ? (
          <div
            className="cp-account"
            ref={accountRef}
          >
            <button
              className="cp-account-trigger"
              type="button"
              onClick={() => {
                setThemeMenuOpen(
                  false,
                );

                setAccountOpen(
                  (value) =>
                    !value,
                );
              }}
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
                      "payment-history"
                        ? "is-active"
                        : ""
                    }
                    onClick={() =>
                      goToPage(
                        "payment-history",
                      )
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                    }}
                  >
                    <WalletCards
                      size={16}
                      aria-hidden="true"
                    />
                    Payment History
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
