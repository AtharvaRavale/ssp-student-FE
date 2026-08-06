import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

const STORAGE_KEY = "ssp_live_theme";
const VALID_THEMES = new Set([
  "light",
  "dark",
  "system",
]);

const StudentThemeContext =
  createContext(null);

const getSystemTheme = () => {
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.(
      "(prefers-color-scheme: dark)",
    ).matches
  ) {
    return "dark";
  }

  return "light";
};

const getStoredPreference = () => {
  if (
    typeof window === "undefined"
  ) {
    return "light";
  }

  const storedTheme =
    window.localStorage.getItem(
      STORAGE_KEY,
    );

  return VALID_THEMES.has(
    storedTheme,
  )
    ? storedTheme
    : "light";
};

const resolveTheme = (
  preference,
) =>
  preference === "system"
    ? getSystemTheme()
    : preference;

const applyDocumentTheme = (
  resolvedTheme,
  preference,
) => {
  if (
    typeof document === "undefined"
  ) {
    return;
  }

  document.documentElement.dataset.theme =
    resolvedTheme;

  document.documentElement.dataset.themePreference =
    preference;

  document.documentElement.style.colorScheme =
    resolvedTheme;

  const themeColorMeta =
    document.querySelector(
      'meta[name="theme-color"]',
    );

  themeColorMeta?.setAttribute(
    "content",
    resolvedTheme === "dark"
      ? "#0d0d0d"
      : "#f7f7f7",
  );
};

export function StudentThemeProvider({
  children,
}) {
  const [theme, setTheme] =
    useState(
      getStoredPreference,
    );

  const [resolvedTheme, setResolvedTheme] =
    useState(() =>
      resolveTheme(
        getStoredPreference(),
      ),
    );

  const [transition, setTransition] =
    useState(null);

  useEffect(() => {
    applyDocumentTheme(
      resolvedTheme,
      theme,
    );
  }, [resolvedTheme, theme]);

  useEffect(() => {
    if (
      theme !== "system" ||
      typeof window === "undefined"
    ) {
      return undefined;
    }

    const media =
      window.matchMedia(
        "(prefers-color-scheme: dark)",
      );

    const handleSystemChange = (
      event,
    ) => {
      const nextResolvedTheme =
        event.matches
          ? "dark"
          : "light";

      setResolvedTheme(
        nextResolvedTheme,
      );

      applyDocumentTheme(
        nextResolvedTheme,
        "system",
      );
    };

    media.addEventListener?.(
      "change",
      handleSystemChange,
    );

    return () => {
      media.removeEventListener?.(
        "change",
        handleSystemChange,
      );
    };
  }, [theme]);

  const commitTheme =
    useCallback(
      (
        nextTheme,
        nextResolvedTheme,
      ) => {
        window.localStorage.setItem(
          STORAGE_KEY,
          nextTheme,
        );

        setTheme(nextTheme);
        setResolvedTheme(
          nextResolvedTheme,
        );

        applyDocumentTheme(
          nextResolvedTheme,
          nextTheme,
        );
      },
      [],
    );

  const changeTheme =
    useCallback(
      (nextTheme) => {
        if (
          !VALID_THEMES.has(
            nextTheme,
          ) ||
          transition
        ) {
          return;
        }

        const nextResolvedTheme =
          resolveTheme(nextTheme);

        if (
          nextTheme === theme &&
          nextResolvedTheme ===
            resolvedTheme
        ) {
          return;
        }

        const reduceMotion =
          window.matchMedia?.(
            "(prefers-reduced-motion: reduce)",
          ).matches;

        if (reduceMotion) {
          commitTheme(
            nextTheme,
            nextResolvedTheme,
          );
          return;
        }

        setTransition({
          id: `${Date.now()}-${nextTheme}`,
          phase: "cover",
          nextTheme,
          nextResolvedTheme,
        });
      },
      [
        commitTheme,
        resolvedTheme,
        theme,
        transition,
      ],
    );

  const handleCurtainComplete =
    useCallback(() => {
      if (!transition) {
        return;
      }

      if (
        transition.phase ===
        "cover"
      ) {
        commitTheme(
          transition.nextTheme,
          transition.nextResolvedTheme,
        );

        setTransition({
          ...transition,
          phase: "reveal",
        });

        return;
      }

      setTransition(null);
    }, [
      commitTheme,
      transition,
    ]);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      changeTheme,
      isTransitioning:
        Boolean(transition),
    }),
    [
      changeTheme,
      resolvedTheme,
      theme,
      transition,
    ],
  );

  return (
    <StudentThemeContext.Provider
      value={value}
    >
      {children}

      <AnimatePresence>
        {transition ? (
          <motion.div
            key={transition.id}
            className={`ssp-theme-curtain ssp-theme-curtain--${transition.nextResolvedTheme}`}
            aria-hidden="true"
            initial={{
              y: "-100%",
            }}
            animate={{
              y:
                transition.phase ===
                "cover"
                  ? "0%"
                  : "100%",
            }}
            transition={{
              duration:
                transition.phase ===
                "cover"
                  ? 0.5
                  : 0.62,
              ease: [
                0.76,
                0,
                0.24,
                1,
              ],
            }}
            onAnimationComplete={
              handleCurtainComplete
            }
          >
            <div className="ssp-theme-curtain__content">
              <span className="ssp-theme-curtain__ssp">
                SSP Live
              </span>

              <span
                className="ssp-theme-curtain__divider"
                aria-hidden="true"
              />

              <span className="ssp-theme-curtain__morph">
                MORPH<span>QORE</span>
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </StudentThemeContext.Provider>
  );
}

export function useStudentTheme() {
  const context = useContext(
    StudentThemeContext,
  );

  if (!context) {
    throw new Error(
      "useStudentTheme must be used inside StudentThemeProvider.",
    );
  }

  return context;
}

export default StudentThemeProvider;
