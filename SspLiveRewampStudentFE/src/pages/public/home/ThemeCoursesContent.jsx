import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  BookOpen,
  Clock3,
  GraduationCap,
  Layers3,
  RotateCcw,
  Search,
  UserRound,
} from "lucide-react";

import {
  publicCourseApi,
} from "../../../api/masterclassApi";

import {
  getApiErrorMessage,
} from "../../../utils/apiError";

import {
  AnimIn,
} from "./animation.jsx";

import {
  EmptyBlock,
  InlineMessage,
  LoaderBlock,
} from "./UiBlocks.jsx";

const PAGE_SIZE = 9;

const EMPTY_FILTERS = {
  search: "",
  module: "",
  topic: "",
  instructor: "",
  enrollment_open: "",
  ordering: "-id",
};

const FALLBACK_ORDERING = [
  {
    value: "-id",
    label: "Latest",
  },
  {
    value: "price",
    label: "Price: Low to High",
  },
  {
    value: "-price",
    label: "Price: High to Low",
  },
  {
    value: "name",
    label: "Course name",
  },
];

const asItems = (data) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (
    Array.isArray(data?.results)
  ) {
    return data.results;
  }

  if (
    Array.isArray(data?.data)
  ) {
    return data.data;
  }

  return [];
};

const getNextUrl = (data) =>
  typeof data?.next === "string" &&
  data.next.trim()
    ? data.next
    : "";

const firstText = (...values) => {
  for (const value of values) {
    if (value === 0) {
      return "0";
    }

    if (
      value !== null &&
      value !== undefined &&
      String(value).trim()
    ) {
      return String(value).trim();
    }
  }

  return "";
};

const cleanText = (
  value = "",
) =>
  String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const shortText = (
  value,
  limit = 155,
) => {
  const text = cleanText(value);

  if (
    text.length <= limit
  ) {
    return text;
  }

  return `${text
    .slice(0, limit)
    .trim()}…`;
};

const formatPrice = (
  value,
  currency = "INR",
) => {
  const amount = Number(value);

  if (
    !Number.isFinite(amount)
  ) {
    return "Price on request";
  }

  if (amount === 0) {
    return "Free";
  }

  const code = firstText(
    currency,
    "INR",
  ).toUpperCase();

  try {
    return new Intl.NumberFormat(
      "en-US",
      {
        style: "currency",
        currency: code,
        maximumFractionDigits: 2,
      },
    ).format(amount);
  } catch {
    return `${code} ${amount.toLocaleString(
      "en-US",
    )}`;
  }
};

const formatDuration = (
  course = {},
) => {
  const minimum = Number(
    course.min_duration,
  );

  const maximum = Number(
    course.max_duration,
  );

  const hasMinimum =
    Number.isFinite(minimum) &&
    minimum > 0;

  const hasMaximum =
    Number.isFinite(maximum) &&
    maximum > 0;

  if (
    !hasMinimum &&
    !hasMaximum
  ) {
    return "Flexible duration";
  }

  const rawUnit = firstText(
    course.duration_unit,
    "hour",
  ).replaceAll("_", " ");

  const unit =
    rawUnit.endsWith("s")
      ? rawUnit.slice(0, -1)
      : rawUnit;

  const finalValue =
    hasMaximum
      ? maximum
      : minimum;

  const range =
    hasMinimum &&
    hasMaximum &&
    minimum !== maximum
      ? `${minimum}–${maximum}`
      : String(finalValue);

  return `${range} ${
    finalValue === 1
      ? unit
      : `${unit}s`
  }`;
};

const getInstructor = (
  course = {},
) => {
  const mapping =
    course.primary_instructor ||
    {};

  const person =
    mapping.instructor_detail ||
    mapping.instructor ||
    course.instructor_detail ||
    course.instructor ||
    {};

  return {
    name: firstText(
      person.display_name,
      `${person.first_name || ""} ${
        person.last_name || ""
      }`.trim(),
      person.name,
      "SSP Live Instructor",
    ),

    role: firstText(
      mapping.role_label,
      person.role,
      "Instructor",
    ),

    photo: firstText(
      person.trainer_headshot_url,
      person.photo_url,
      person.photo,
    ),
  };
};

const optionLabel = (
  item = {},
) =>
  firstText(
    item.name,
    item.display_name,
    `${item.first_name || ""} ${
      item.last_name || ""
    }`.trim(),
    item.email,
    `Option ${item.id}`,
  );

const mergeUnique = (
  current,
  incoming,
) => {
  const items = new Map();

  [
    ...current,
    ...incoming,
  ].forEach(
    (
      course,
      index,
    ) => {
      const key = String(
        course?.id ??
          course?.slug ??
          index,
      );

      items.set(
        key,
        course,
      );
    },
  );

  return [
    ...items.values(),
  ];
};

function CourseCard({
  course,
  index,
  onOpen,
}) {
  const instructor =
    getInstructor(course);

  const moduleCount = Number(
    course.module_count || 0,
  );

  const topicCount = Number(
    course.topic_count || 0,
  );

  const instructorCount =
    Number(
      course.instructor_count ||
        0,
    );

  const open = () => {
    onOpen(course);
  };

  return (
    <AnimIn
      delay={
        (index % PAGE_SIZE) *
        0.045
      }
    >
      <motion.article
        className="cp-class-card cp-premium-class-card cp-course-card"
        role="button"
        tabIndex={0}
        whileHover={{
          y: -6,
        }}
        whileTap={{
          scale: 0.99,
        }}
        onClick={open}
        onKeyDown={(event) => {
          if (
            event.key ===
              "Enter" ||
            event.key === " "
          ) {
            event.preventDefault();
            open();
          }
        }}
        style={{
          display: "flex",
          flexDirection:
            "column",
          minHeight: "100%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            height: 190,
            margin:
              "-1px -1px 20px",
            overflow: "hidden",
            borderRadius:
              "22px 22px 18px 18px",
            background:
              "linear-gradient(135deg,rgba(27,63,53,.98),rgba(111,150,122,.9))",
          }}
        >
          {course.thumbnail_url ? (
            <img
              src={
                course.thumbnail_url
              }
              alt={`${
                course.name ||
                "Course"
              } thumbnail`}
              loading="lazy"
              onError={(
                event,
              ) => {
                event.currentTarget.style.display =
                  "none";
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "grid",
                placeItems:
                  "center",
                color: "white",
              }}
            >
              <GraduationCap
                size={58}
                strokeWidth={
                  1.3
                }
              />
            </div>
          )}

          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg,transparent 30%,rgba(5,28,22,.76))",
            }}
          />

          <div
            style={{
              position: "absolute",
              right: 14,
              bottom: 13,
              left: 14,
              display: "flex",
              justifyContent:
                "space-between",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <span
              className="cp-class-tag"
              style={{
                margin: 0,
                background:
                  "rgba(255,255,255,.92)",
              }}
            >
              {course.code ||
                "Course"}
            </span>

            <span
              style={{
                display:
                  "inline-flex",
                alignItems:
                  "center",
                gap: 6,
                padding:
                  "5px 9px",
                borderRadius:
                  999,
                background:
                  course.enrollment_open
                    ? "rgba(231,241,232,.94)"
                    : "rgba(254,226,226,.94)",
                color:
                  course.enrollment_open
                    ? "#235347"
                    : "#991b1b",
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius:
                    "50%",
                  background:
                    course.enrollment_open
                      ? "#4f7f5f"
                      : "#dc2626",
                }}
              />

              {course.enrollment_open
                ? "Enrollment open"
                : "Enrollment closed"}
            </span>
          </div>
        </div>

        <div className="cp-card-topline">
          <span className="cp-class-tag">
            Structured Course
          </span>

          <span className="cp-card-price">
            {formatPrice(
              course.price,
              course.currency,
            )}
          </span>
        </div>

        <h3>
          {course.name ||
            "Untitled Course"}
        </h3>

        <p>
          {shortText(
            course.description,
          ) ||
            "Learn through a structured curriculum, expert guidance, and protected resources."}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            margin:
              "2px 0 16px",
            padding: 11,
            border:
              "1px solid rgba(142,182,155,.32)",
            borderRadius: 14,
            background:
              "rgba(231,241,232,.58)",
          }}
        >
          {instructor.photo ? (
            <img
              src={
                instructor.photo
              }
              alt={
                instructor.name
              }
              loading="lazy"
              onError={(
                event,
              ) => {
                event.currentTarget.style.display =
                  "none";
              }}
              style={{
                width: 38,
                height: 38,
                borderRadius:
                  "50%",
                objectFit: "cover",
              }}
            />
          ) : (
            <span
              style={{
                width: 38,
                height: 38,
                display:
                  "inline-flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                borderRadius:
                  "50%",
                background:
                  "#dceadf",
                color: "#235347",
              }}
            >
              <UserRound
                size={18}
              />
            </span>
          )}

          <span
            style={{
              minWidth: 0,
            }}
          >
            <strong
              style={{
                display: "block",
                overflow:
                  "hidden",
                color: "#1b3f35",
                fontSize: 13,
                textOverflow:
                  "ellipsis",
                whiteSpace:
                  "nowrap",
              }}
            >
              {instructor.name}
            </strong>

            <small
              style={{
                color: "#6b7f76",
              }}
            >
              {instructorCount > 1
                ? `${
                    instructor.role
                  } + ${
                    instructorCount -
                    1
                  } more`
                : instructor.role}
            </small>
          </span>
        </div>

        <div
          className="cp-meta"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,minmax(0,1fr))",
            gap: 8,
          }}
        >
          <span>
            <Clock3
              size={14}
            />

            {formatDuration(
              course,
            )}
          </span>

          <span>
            <Layers3
              size={14}
            />

            {moduleCount}{" "}
            {moduleCount === 1
              ? "module"
              : "modules"}
          </span>

          <span>
            <BookOpen
              size={14}
            />

            {topicCount}{" "}
            {topicCount === 1
              ? "topic"
              : "topics"}
          </span>
        </div>

        <button
          className="cp-btn cp-btn-solid"
          type="button"
          onClick={(
            event,
          ) => {
            event.stopPropagation();
            open();
          }}
          style={{
            width: "100%",
            marginTop: "auto",
          }}
        >
          View Course

          <ArrowRight
            size={16}
          />
        </button>
      </motion.article>
    </AnimIn>
  );
}

export function ThemeCoursesContent({
  setPage,
}) {
  const navigate =
    useNavigate();

  const [
    courses,
    setCourses,
  ] = useState([]);

  const [
    filters,
    setFilters,
  ] = useState(
    EMPTY_FILTERS,
  );

  const [
    debouncedSearch,
    setDebouncedSearch,
  ] = useState("");

  const [
    options,
    setOptions,
  ] = useState({
    available_modules: [],
    available_topics: [],
    available_instructors:
      [],
    ordering_choices:
      FALLBACK_ORDERING,
  });

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    loadingMore,
    setLoadingMore,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const [
    optionsError,
    setOptionsError,
  ] = useState("");

  const [
    nextUrl,
    setNextUrl,
  ] = useState("");

  const requestRef =
    useRef(0);

  const sentinelRef =
    useRef(null);

  useEffect(() => {
    const timer =
      window.setTimeout(
        () => {
          setDebouncedSearch(
            filters.search.trim(),
          );
        },
        350,
      );

    return () =>
      window.clearTimeout(
        timer,
      );
  }, [filters.search]);

  const params = useMemo(
    () => ({
      search:
        debouncedSearch ||
        undefined,

      module:
        filters.module ||
        undefined,

      topic:
        filters.topic ||
        undefined,

      instructor:
        filters.instructor ||
        undefined,

      enrollment_open:
        filters.enrollment_open ||
        undefined,

      ordering:
        filters.ordering,

      page: 1,

      page_size:
        PAGE_SIZE,
    }),
    [
      debouncedSearch,
      filters,
    ],
  );

  const loadCourses =
    useCallback(
      async ({
        reset = false,
        url = "",
      } = {}) => {
        const requestId =
          ++requestRef.current;

        if (reset) {
          setLoading(true);
          setNextUrl("");
        } else {
          setLoadingMore(
            true,
          );
        }

        setError("");

        try {
          const response = url
            ? await publicCourseApi.listByUrl(
                url,
              )
            : await publicCourseApi.list(
                params,
              );

          if (
            requestId !==
            requestRef.current
          ) {
            return;
          }

          const incoming =
            asItems(
              response.data,
            );

          setCourses(
            (current) =>
              reset
                ? incoming
                : mergeUnique(
                    current,
                    incoming,
                  ),
          );

          setNextUrl(
            getNextUrl(
              response.data,
            ),
          );
        } catch (
          requestError
        ) {
          if (
            requestId !==
            requestRef.current
          ) {
            return;
          }

          if (reset) {
            setCourses([]);
          }

          setError(
            getApiErrorMessage(
              requestError,
              "Could not load available Courses.",
            ),
          );
        } finally {
          if (
            requestId ===
            requestRef.current
          ) {
            setLoading(false);
            setLoadingMore(
              false,
            );
          }
        }
      },
      [params],
    );

  useEffect(() => {
    let active = true;

    publicCourseApi
      .options()
      .then(({ data }) => {
        if (!active) {
          return;
        }

        setOptions({
          available_modules:
            asItems(
              data?.available_modules,
            ),

          available_topics:
            asItems(
              data?.available_topics,
            ),

          available_instructors:
            asItems(
              data?.available_instructors,
            ),

          ordering_choices:
            asItems(
              data?.ordering_choices,
            ).length
              ? asItems(
                  data.ordering_choices,
                )
              : FALLBACK_ORDERING,
        });
      })
      .catch(
        (
          requestError,
        ) => {
          if (!active) {
            return;
          }

          setOptionsError(
            getApiErrorMessage(
              requestError,
              "Some Course filters could not be loaded.",
            ),
          );
        },
      );

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    loadCourses({
      reset: true,
    });
  }, [loadCourses]);

  useEffect(() => {
    const node =
      sentinelRef.current;

    if (
      !node ||
      !nextUrl
    ) {
      return undefined;
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (
            entry.isIntersecting &&
            !loading &&
            !loadingMore &&
            nextUrl
          ) {
            loadCourses({
              url: nextUrl,
            });
          }
        },
        {
          rootMargin:
            "300px 0px",
        },
      );

    observer.observe(node);

    return () =>
      observer.disconnect();
  }, [
    nextUrl,
    loading,
    loadingMore,
    loadCourses,
  ]);

  const updateFilter = (
    name,
    value,
  ) => {
    setFilters(
      (current) => ({
        ...current,
        [name]: value,
      }),
    );
  };

  const resetFilters =
    () => {
      setFilters(
        EMPTY_FILTERS,
      );

      setDebouncedSearch(
        "",
      );
    };

  const hasFilters =
    Boolean(
      filters.search ||
        filters.module ||
        filters.topic ||
        filters.instructor ||
        filters.enrollment_open ||
        filters.ordering !==
          EMPTY_FILTERS.ordering,
    );

  const openCourse = (
    course,
  ) => {
    const identifier =
      firstText(
        course.slug,
        course.id,
      );

    navigate(
      `/courses/${encodeURIComponent(
        identifier,
      )}`,
    );
  };

  const goHome = () => {
    if (setPage) {
      setPage("home");
    } else {
      navigate("/");
    }
  };

  return (
    <main className="cp-section cp-masterclasses-page cp-courses-page">
      <div className="cp-container">
        <AnimIn>
          <div className="cp-listing-hero">
            <span className="cp-section-label">
              Self-paced learning
            </span>

            <h1 className="cp-section-title">
              Build skills with
              SSP Live Courses
            </h1>

            <p>
              Explore structured
              Courses, compare
              instructors and
              curriculum, enroll
              using the available
              payment method, and
              unlock protected
              learning content
              after approval.
            </p>
          </div>
        </AnimIn>

        <AnimIn delay={0.08}>
          <section
            className="cp-session-filter cp-course-filter-panel"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(180px,1fr))",
              gap: 12,
              alignItems: "end",
              padding: 18,
            }}
          >
            <label
              className="cp-search-shell"
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span>
                <Search
                  size={14}
                />{" "}
                Search Courses
              </span>

              <input
                className="cp-input"
                type="search"
                value={
                  filters.search
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "search",
                    event.target
                      .value,
                  )
                }
                placeholder="Course or instructor..."
              />
            </label>

            <label
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span>
                Module
              </span>

              <select
                className="cp-input"
                value={
                  filters.module
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "module",
                    event.target
                      .value,
                  )
                }
              >
                <option value="">
                  All Modules
                </option>

                {options.available_modules.map(
                  (item) => (
                    <option
                      key={
                        item.id
                      }
                      value={
                        item.id
                      }
                    >
                      {optionLabel(
                        item,
                      )}
                    </option>
                  ),
                )}
              </select>
            </label>

            <label
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span>
                Topic
              </span>

              <select
                className="cp-input"
                value={
                  filters.topic
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "topic",
                    event.target
                      .value,
                  )
                }
              >
                <option value="">
                  All Topics
                </option>

                {options.available_topics.map(
                  (item) => (
                    <option
                      key={
                        item.id
                      }
                      value={
                        item.id
                      }
                    >
                      {optionLabel(
                        item,
                      )}
                    </option>
                  ),
                )}
              </select>
            </label>

            <label
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span>
                Instructor
              </span>

              <select
                className="cp-input"
                value={
                  filters.instructor
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "instructor",
                    event.target
                      .value,
                  )
                }
              >
                <option value="">
                  All Instructors
                </option>

                {options.available_instructors.map(
                  (item) => (
                    <option
                      key={
                        item.id
                      }
                      value={
                        item.id
                      }
                    >
                      {optionLabel(
                        item,
                      )}
                    </option>
                  ),
                )}
              </select>
            </label>

            <label
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span>
                Sort
              </span>

              <select
                className="cp-input"
                value={
                  filters.ordering
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "ordering",
                    event.target
                      .value,
                  )
                }
              >
                {options.ordering_choices.map(
                  (item) => (
                    <option
                      key={
                        item.value
                      }
                      value={
                        item.value
                      }
                    >
                      {item.label ||
                        item.value}
                    </option>
                  ),
                )}
              </select>
            </label>

            <div
              style={{
                gridColumn:
                  "1 / -1",
                display: "flex",
                justifyContent:
                  "space-between",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  className={`cp-btn ${
                    filters.enrollment_open ===
                    "true"
                      ? "cp-btn-solid"
                      : "cp-btn-light"
                  }`}
                  onClick={() =>
                    updateFilter(
                      "enrollment_open",
                      filters.enrollment_open ===
                        "true"
                        ? ""
                        : "true",
                    )
                  }
                >
                  <GraduationCap
                    size={15}
                  />

                  Enrollment Open
                </button>

                {hasFilters ? (
                  <button
                    className="cp-btn cp-btn-light"
                    type="button"
                    onClick={
                      resetFilters
                    }
                  >
                    <RotateCcw
                      size={15}
                    />

                    Reset
                  </button>
                ) : null}
              </div>

              <button
                className="cp-btn cp-btn-light"
                type="button"
                onClick={
                  goHome
                }
              >
                Back Home
              </button>
            </div>
          </section>
        </AnimIn>

        <InlineMessage type="error">
          {optionsError}
        </InlineMessage>

        {loading ? (
          <LoaderBlock label="Loading available Courses..." />
        ) : null}

        <InlineMessage type="error">
          {error &&
          !courses.length
            ? error
            : ""}
        </InlineMessage>

        {!loading &&
        !error &&
        !courses.length ? (
          <EmptyBlock
            title="No Courses found"
            text={
              hasFilters
                ? "Try removing a filter or searching with another keyword."
                : "Published Courses will appear here when available."
            }
          />
        ) : null}

        {courses.length ? (
          <div className="cp-class-grid cp-premium-class-grid cp-course-grid">
            {courses.map(
              (
                course,
                index,
              ) => (
                <CourseCard
                  key={
                    course.id ||
                    course.slug
                  }
                  course={
                    course
                  }
                  index={
                    index
                  }
                  onOpen={
                    openCourse
                  }
                />
              ),
            )}
          </div>
        ) : null}

        <div
          className="cp-scroll-sentinel"
          ref={
            sentinelRef
          }
        >
          {loadingMore ? (
            <LoaderBlock label="Loading more Courses..." />
          ) : nextUrl ? (
            <button
              className="cp-btn cp-btn-light"
              type="button"
              onClick={() =>
                loadCourses({
                  url: nextUrl,
                })
              }
            >
              Load More Courses
            </button>
          ) : courses.length ? (
            <span>
              You reached the
              end of the Course
              catalogue.
            </span>
          ) : null}
        </div>
      </div>
    </main>
  );
}

export default ThemeCoursesContent;