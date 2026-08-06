import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  motion,
} from "framer-motion";

import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  CreditCard,
  GraduationCap,
  Layers3,
  LockKeyhole,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  UserRound,
  WalletCards,
  XCircle,
} from "lucide-react";

import {
  getStoredStudent,
  studentApi,
  studentCourseApi,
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

const PAGE_SIZE = 12;

const EMPTY_FILTERS = {
  search: "",
  status: "",
  payment_status: "",
};

const ENROLLMENT_STATUS_OPTIONS = [
  {
    value: "",
    label: "All enrollment statuses",
  },
  {
    value: "pending_payment",
    label: "Pending Payment",
  },
  {
    value: "payment_under_review",
    label: "Payment Under Review",
  },
  {
    value: "active",
    label: "Active",
  },
  {
    value: "payment_rejected",
    label: "Payment Rejected",
  },
  {
    value: "resubmission_required",
    label: "New Proof Required",
  },
  {
    value: "cancelled",
    label: "Cancelled",
  },
  {
    value: "access_revoked",
    label: "Access Revoked",
  },
];

const PAYMENT_STATUS_OPTIONS = [
  {
    value: "",
    label: "All payment statuses",
  },
  {
    value: "not_submitted",
    label: "Not Submitted",
  },
  {
    value: "under_review",
    label: "Under Review",
  },
  {
    value: "approved",
    label: "Approved",
  },
  {
    value: "rejected",
    label: "Rejected",
  },
  {
    value: "resubmission_required",
    label: "New Proof Required",
  },
];

const STATUS_META = {
  pending_payment: {
    label: "Pending Payment",
    message:
      "Choose a payment method and submit your payment proof.",
    color: "#475569",
    background: "#f8fafc",
    border: "#cbd5e1",
    icon: CreditCard,
  },

  payment_under_review: {
    label: "Payment Under Review",
    message:
      "Your payment proof is waiting for Admin review.",
    color: "#b45309",
    background: "#fffbeb",
    border: "#fde68a",
    icon: Clock3,
  },

  active: {
    label: "Active",
    message:
      "Your enrollment is active.",
    color: "#047857",
    background: "#ecfdf5",
    border: "#a7f3d0",
    icon: CheckCircle2,
  },

  payment_rejected: {
    label: "Payment Rejected",
    message:
      "Review the Admin remarks before submitting a new proof.",
    color: "#b91c1c",
    background: "#fef2f2",
    border: "#fecaca",
    icon: XCircle,
  },

  resubmission_required: {
    label: "New Proof Required",
    message:
      "Admin requested a new payment proof.",
    color: "#c2410c",
    background: "#fff7ed",
    border: "#fed7aa",
    icon: RotateCcw,
  },

  cancelled: {
    label: "Cancelled",
    message:
      "This Course enrollment has been cancelled.",
    color: "#475569",
    background: "#f1f5f9",
    border: "#cbd5e1",
    icon: XCircle,
  },

  access_revoked: {
    label: "Access Revoked",
    message:
      "Your protected learning access is currently revoked.",
    color: "#991b1b",
    background: "#fef2f2",
    border: "#fecaca",
    icon: LockKeyhole,
  },
};

const PAYMENT_META = {
  not_submitted: {
    label: "Not Submitted",
    color: "#64748b",
    background: "#f8fafc",
    border: "#e2e8f0",
  },

  under_review: {
    label: "Under Review",
    color: "#b45309",
    background: "#fffbeb",
    border: "#fde68a",
  },

  approved: {
    label: "Approved",
    color: "#047857",
    background: "#ecfdf5",
    border: "#a7f3d0",
  },

  rejected: {
    label: "Rejected",
    color: "#b91c1c",
    background: "#fef2f2",
    border: "#fecaca",
  },

  resubmission_required: {
    label: "New Proof Required",
    color: "#c2410c",
    background: "#fff7ed",
    border: "#fed7aa",
  },
};

const PAYMENT_SUBMISSION_META = {
  pending_review: {
    label: "Pending Review",
    color: "#b45309",
    background: "#fffbeb",
    border: "#fde68a",
  },

  approved: {
    label: "Approved",
    color: "#047857",
    background: "#ecfdf5",
    border: "#a7f3d0",
  },

  rejected: {
    label: "Rejected",
    color: "#b91c1c",
    background: "#fef2f2",
    border: "#fecaca",
  },

  superseded: {
    label: "Superseded",
    color: "#475569",
    background: "#f1f5f9",
    border: "#cbd5e1",
  },
};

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

const firstValue = (...values) => {
  for (const value of values) {
    if (value === 0) {
      return value;
    }

    if (
      value !== undefined &&
      value !== null &&
      String(value).trim()
    ) {
      return value;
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
  limit = 150,
) => {
  const text =
    cleanText(value);

  if (
    text.length <= limit
  ) {
    return text;
  }

  return `${text
    .slice(0, limit)
    .trim()}…`;
};

const labelize = (
  value = "",
) =>
  String(value)
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase(),
    );

const formatMoney = (
  amount,
  currency = "INR",
) => {
  const numericAmount =
    Number(amount);

  if (
    !Number.isFinite(
      numericAmount,
    )
  ) {
    return "Price unavailable";
  }

  if (
    numericAmount === 0
  ) {
    return "Free";
  }

  const currencyCode =
    String(
      currency || "INR",
    ).toUpperCase();

  try {
    return new Intl.NumberFormat(
      "en-US",
      {
        style: "currency",
        currency:
          currencyCode,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      },
    ).format(numericAmount);
  } catch (_error) {
    return `${currencyCode} ${numericAmount.toLocaleString(
      "en-US",
    )}`;
  }
};

const formatDateTime = (
  value,
) => {
  if (!value) {
    return "—";
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return String(value);
  }

  return date.toLocaleString(
    "en-US",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  );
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

  const rawUnit = String(
    course.duration_unit ||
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

const getPrimaryInstructor = (
  course = {},
) => {
  const mapping =
    course.primary_instructor ||
    {};

  const instructor =
    mapping.instructor_detail ||
    mapping.instructor ||
    course.instructor_detail ||
    course.instructor ||
    {};

  return {
    name: firstValue(
      instructor.display_name,

      `${
        instructor.first_name ||
        ""
      } ${
        instructor.last_name ||
        ""
      }`.trim(),

      instructor.name,

      "SSP Live Instructor",
    ),

    role: firstValue(
      mapping.role_label,
      mapping.role,
      instructor.role,
      "Instructor",
    ),

    photo: firstValue(
      instructor.trainer_headshot_url,
      instructor.photo_url,
      instructor.photo,
    ),
  };
};

const getLatestPayment = (
  enrollment = {},
) => {
  const submissions =
    Array.isArray(
      enrollment.payment_submissions,
    )
      ? [
          ...enrollment.payment_submissions,
        ]
      : [];

  if (
    !submissions.length
  ) {
    return null;
  }

  submissions.sort(
    (
      left,
      right,
    ) => {
      const leftDate =
        new Date(
          left.created_at ||
            left.updated_at ||
            0,
        ).getTime();

      const rightDate =
        new Date(
          right.created_at ||
            right.updated_at ||
            0,
        ).getTime();

      if (
        leftDate !==
        rightDate
      ) {
        return (
          rightDate -
          leftDate
        );
      }

      return (
        Number(
          right.id || 0,
        ) -
        Number(
          left.id || 0,
        )
      );
    },
  );

  return submissions[0];
};

const mergeUnique = (
  current,
  incoming,
) => {
  const map =
    new Map();

  [
    ...current,
    ...incoming,
  ].forEach(
    (
      item,
      index,
    ) => {
      const key = String(
        item?.id ??
          index,
      );

      map.set(
        key,
        item,
      );
    },
  );

  return [
    ...map.values(),
  ];
};

function StatusBadge({
  value,
  kind = "enrollment",
}) {
  const collection =
    kind === "payment"
      ? PAYMENT_META
      : kind ===
          "submission"
        ? PAYMENT_SUBMISSION_META
        : STATUS_META;

  const meta =
    collection[value] || {
      label: labelize(
        value || "Unknown",
      ),

      color: "#475569",
      background:
        "#f8fafc",
      border: "#e2e8f0",
    };

  const Icon =
    kind === "enrollment"
      ? meta.icon
      : null;

  return (
    <span
      style={{
        display:
          "inline-flex",
        alignItems:
          "center",
        gap: 5,
        width: "fit-content",
        minHeight: 27,
        padding: "5px 9px",
        border: `1px solid ${meta.border}`,
        borderRadius: 999,
        background:
          meta.background,
        color: meta.color,
        fontSize: 11,
        fontWeight: 800,
        lineHeight: 1.2,
        whiteSpace:
          "nowrap",
      }}
    >
      {Icon ? (
        <Icon size={12} />
      ) : null}

      {meta.label}
    </span>
  );
}

function SummaryCard({
  label,
  value,
  description,
  icon: Icon,
  tone,
}) {
  return (
    <div className="cp-portal-card">
      <span
        style={{
          width: 40,
          height: 40,
          display:
            "inline-flex",
          alignItems:
            "center",
          justifyContent:
            "center",
          marginBottom: 10,
          borderRadius: 13,
          background: `${tone}14`,
          color: tone,
        }}
      >
        <Icon size={19} />
      </span>

      <small>
        {label}
      </small>

      <strong>
        {value}
      </strong>

      <span>
        {description}
      </span>
    </div>
  );
}

function CourseEnrollmentCard({
  enrollment,
  index,
  onOpen,
  onLearn,
  onPublicCourse,
}) {
  const course =
    enrollment.course || {};

  const latestPayment =
    getLatestPayment(
      enrollment,
    );

  const instructor =
    getPrimaryInstructor(
      course,
    );

  const status =
    enrollment.status ||
    "pending_payment";

  const statusMeta =
    STATUS_META[status] ||
    STATUS_META.pending_payment;

  const StatusIcon =
    statusMeta.icon;

  const moduleCount =
    Number(
      course.module_count ||
        0,
    );

  const topicCount =
    Number(
      course.topic_count ||
        0,
    );

  const hasAccess =
    Boolean(
      enrollment.has_content_access ||
        (
          enrollment.is_active &&
          status ===
            "active" &&
          enrollment.payment_status ===
            "approved"
        ),
    );

  const actionLabel =
    hasAccess
      ? "Continue Learning"
      : enrollment.payment_status ===
          "not_submitted"
        ? "Submit Payment"
        : enrollment.payment_status ===
            "resubmission_required"
          ? "Submit New Proof"
          : enrollment.payment_status ===
              "under_review"
            ? "View Review Status"
            : enrollment.payment_status ===
                "rejected"
              ? "View Rejection"
              : "View Details";

  return (
    <AnimIn
      delay={
        (index %
          PAGE_SIZE) *
        0.045
      }
    >
      <motion.article
        className="cp-class-card cp-my-class-card cp-premium-class-card"
        role="button"
        tabIndex={0}
        whileHover={{
          y: -6,
        }}
        whileTap={{
          scale: 0.99,
        }}
        onClick={() =>
          onOpen(
            enrollment,
          )
        }
        onKeyDown={(
          event,
        ) => {
          if (
            event.key ===
              "Enter" ||
            event.key === " "
          ) {
            event.preventDefault();

            onOpen(
              enrollment,
            );
          }
        }}
        style={{
          display: "flex",
          flexDirection:
            "column",
          minHeight: "100%",
          overflow:
            "hidden",
        }}
      >
        <div
          style={{
            position:
              "relative",
            height: 175,
            margin:
              "-20px -20px 18px",
            overflow:
              "hidden",
            background:
              "linear-gradient(135deg,rgba(27,63,53,.98),rgba(111,150,122,.88))",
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
                height:
                  "100%",
                objectFit:
                  "cover",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height:
                  "100%",
                display:
                  "grid",
                placeItems:
                  "center",
                color: "white",
              }}
            >
              <GraduationCap
                size={56}
                strokeWidth={
                  1.3
                }
              />
            </div>
          )}

          <div
            style={{
              position:
                "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg,transparent 20%,rgba(5,28,22,.78))",
            }}
          />

          <div
            style={{
              position:
                "absolute",
              right: 13,
              bottom: 13,
              left: 13,
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "flex-end",
              gap: 8,
              flexWrap:
                "wrap",
            }}
          >
            <span
              style={{
                display:
                  "inline-flex",
                alignItems:
                  "center",
                gap: 5,
                padding:
                  "5px 9px",
                borderRadius:
                  999,
                background:
                  "rgba(255,255,255,.93)",
                color:
                  "#235347",
                fontSize:
                  11,
                fontWeight:
                  900,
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
                gap: 5,
                padding:
                  "5px 9px",
                border: `1px solid ${statusMeta.border}`,
                borderRadius:
                  999,
                background:
                  statusMeta.background,
                color:
                  statusMeta.color,
                fontSize:
                  11,
                fontWeight:
                  900,
              }}
            >
              {hasAccess ? (
                <ShieldCheck
                  size={12}
                />
              ) : (
                <LockKeyhole
                  size={12}
                />
              )}

              {hasAccess
                ? "Access Active"
                : "Content Locked"}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems:
              "flex-start",
            gap: 10,
            flexWrap:
              "wrap",
            marginBottom: 10,
          }}
        >
          <StatusBadge
            value={status}
          />

          <strong
            style={{
              color:
                "#235347",
              fontSize: 14,
            }}
          >
            {formatMoney(
              enrollment.course_price_snapshot ??
                course.price,

              enrollment.currency_snapshot ??
                course.currency,
            )}
          </strong>
        </div>

        <h3>
          {course.name ||
            "Untitled Course"}
        </h3>

        <p>
          {shortText(
            course.description,
          ) ||
            "Your structured SSP Live learning Course."}
        </p>

        <div
          style={{
            display: "flex",
            alignItems:
              "center",
            gap: 10,
            marginBottom: 14,
            padding: 10,
            border:
              "1px solid rgba(142,182,155,.30)",
            borderRadius: 14,
            background:
              "rgba(231,241,232,.52)",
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
                width: 36,
                height: 36,
                borderRadius:
                  "50%",
                objectFit:
                  "cover",
              }}
            />
          ) : (
            <span
              style={{
                width: 36,
                height: 36,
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
                color:
                  "#235347",
              }}
            >
              <UserRound
                size={17}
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
                display:
                  "block",
                overflow:
                  "hidden",
                color:
                  "#1b3f35",
                fontSize:
                  13,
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
                color:
                  "#6b7f76",
              }}
            >
              {instructor.role}
            </small>
          </span>
        </div>

        <div
          className="cp-meta"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,minmax(0,1fr))",
            gap: 7,
          }}
        >
          <span>
            <Clock3
              size={13}
            />

            {formatDuration(
              course,
            )}
          </span>

          <span>
            <Layers3
              size={13}
            />

            {moduleCount} modules
          </span>

          <span>
            <BookOpen
              size={13}
            />

            {topicCount} topics
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gap: 8,
            margin:
              "2px 0 15px",
            padding: 12,
            border: `1px solid ${statusMeta.border}`,
            borderRadius: 14,
            background:
              statusMeta.background,
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems:
                "center",
              gap: 6,
              color:
                statusMeta.color,
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            <StatusIcon
              size={14}
            />

            {statusMeta.message}
          </span>

          <span
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              gap: 8,
              flexWrap:
                "wrap",
              color:
                "#64748b",
              fontSize: 11,
            }}
          >
            <span>
              Payment:{" "}
              <strong>
                {(
                  PAYMENT_META[
                    enrollment
                      .payment_status
                  ] || {}
                ).label ||
                  labelize(
                    enrollment.payment_status ||
                      "Unknown",
                  )}
              </strong>
            </span>

            <span>
              Enrolled{" "}
              {formatDateTime(
                enrollment.enrolled_at,
              )}
            </span>
          </span>
        </div>

        {latestPayment ? (
          <div
            className="cp-my-class-registered"
            style={{
              marginBottom: 14,
            }}
          >
            <small>
              Latest payment proof
            </small>

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "center",
                gap: 8,
                flexWrap:
                  "wrap",
                marginTop: 5,
              }}
            >
              <strong>
                {latestPayment.transaction_reference ||
                  latestPayment.payment_method_title ||
                  "Payment submitted"}
              </strong>

              <StatusBadge
                value={
                  latestPayment.status
                }
                kind="submission"
              />
            </div>

            {latestPayment.admin_remarks ? (
              <span
                style={{
                  display:
                    "block",
                  marginTop: 6,
                  color:
                    "#64748b",
                  fontSize: 11,
                  lineHeight: 1.45,
                }}
              >
                Admin:{" "}
                {
                  latestPayment.admin_remarks
                }
              </span>
            ) : null}
          </div>
        ) : null}

        {enrollment.rejection_reason ||
        enrollment.admin_remarks ? (
          <div
            style={{
              display: "flex",
              alignItems:
                "flex-start",
              gap: 7,
              marginBottom: 14,
              padding: 10,
              border:
                "1px solid #fecaca",
              borderRadius: 12,
              background:
                "#fef2f2",
              color:
                "#991b1b",
              fontSize: 12,
              lineHeight: 1.5,
            }}
          >
            <AlertCircle
              size={15}
              style={{
                flexShrink: 0,
                marginTop: 2,
              }}
            />

            <span>
              {enrollment.rejection_reason ||
                enrollment.admin_remarks}
            </span>
          </div>
        ) : null}

        <div className="cp-form-actions full cp-my-class-actions">
          <button
            className={`cp-btn ${
              hasAccess
                ? "cp-btn-solid"
                : "cp-btn-light"
            } cp-small-link`}
            type="button"
            onClick={(
              event,
            ) => {
              event.stopPropagation();

              if (hasAccess) {
                onLearn(
                  enrollment,
                );
              } else {
                onOpen(
                  enrollment,
                );
              }
            }}
          >
            {hasAccess ? (
              <BookOpen
                size={15}
              />
            ) : (
              <WalletCards
                size={15}
              />
            )}

            {actionLabel}

            <ArrowRight
              size={15}
            />
          </button>

          <button
            className="cp-btn cp-btn-light cp-small-link"
            type="button"
            onClick={(
              event,
            ) => {
              event.stopPropagation();

              onPublicCourse(
                course,
              );
            }}
          >
            Course Details
          </button>
        </div>
      </motion.article>
    </AnimIn>
  );
}

export function MyCoursesPage({
  setPage,
  student,
}) {
  const navigate =
    useNavigate();

  const [
    items,
    setItems,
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
    stats,
    setStats,
  ] = useState({
    total: 0,
    active: 0,
    under_review: 0,
    new_proof_required: 0,
  });

  const [
    statsLoaded,
    setStatsLoaded,
  ] = useState(false);

  const [
    storedStudent,
  ] = useState(() =>
    getStoredStudent(),
  );

  const [
    totalCount,
    setTotalCount,
  ] = useState(0);

  const [
    nextPage,
    setNextPage,
  ] = useState(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    loadingMore,
    setLoadingMore,
  ] = useState(false);

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const [
    message,
    setMessage,
  ] = useState("");

  const requestRef =
    useRef(0);

  const currentStudent =
    student ||
    storedStudent;

  useEffect(() => {
    if (
      !currentStudent
    ) {
      navigate(
        "/login",
        {
          replace: true,
          state: {
            from:
              "/student/my-courses",
          },
        },
      );
    }
  }, [
    currentStudent,
    navigate,
  ]);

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

  const listParams =
    useMemo(
      () => ({
        search:
          debouncedSearch ||
          undefined,

        status:
          filters.status ||
          undefined,

        payment_status:
          filters.payment_status ||
          undefined,

        page_size:
          PAGE_SIZE,
      }),
      [
        debouncedSearch,
        filters.payment_status,
        filters.status,
      ],
    );

  const loadStats =
    useCallback(
      async () => {
        try {
          const {
            data,
          } =
            await studentApi.dashboard();

          const nextStats =
            data?.course_stats ||
            {};

          setStats({
            total: Number(
              nextStats.total ||
                0,
            ),

            active: Number(
              nextStats.active ||
                0,
            ),

            under_review:
              Number(
                nextStats.under_review ||
                  0,
              ),

            new_proof_required:
              Number(
                nextStats.new_proof_required ||
                  0,
              ),
          });

          setStatsLoaded(
            true,
          );
        } catch (_error) {
          /*
            The Course list remains
            available if this optional
            dashboard request fails.
          */
        }
      },
      [],
    );

  const loadCourses =
    useCallback(
      async ({
        reset = false,
        pageNumber = 1,
        showRefresh = false,
      } = {}) => {
        if (
          !currentStudent
        ) {
          return;
        }

        const requestId =
          ++requestRef.current;

        if (reset) {
          if (showRefresh) {
            setRefreshing(
              true,
            );
          } else {
            setLoading(
              true,
            );
          }

          setNextPage(
            null,
          );
        } else {
          setLoadingMore(
            true,
          );
        }

        setMessage("");

        try {
          const {
            data,
          } =
            await studentCourseApi.list(
              {
                ...listParams,
                page:
                  pageNumber,
              },
            );

          if (
            requestId !==
            requestRef.current
          ) {
            return;
          }

          const nextItems =
            asItems(data);

          setItems(
            (current) =>
              reset
                ? nextItems
                : mergeUnique(
                    current,
                    nextItems,
                  ),
          );

          setTotalCount(
            (
              currentCount,
            ) =>
              typeof data?.count ===
              "number"
                ? data.count
                : reset
                  ? nextItems.length
                  : Math.max(
                      currentCount,
                      pageNumber *
                        PAGE_SIZE,
                    ),
          );

          setNextPage(
            data?.next
              ? pageNumber +
                  1
              : null,
          );
        } catch (error) {
          if (
            requestId !==
            requestRef.current
          ) {
            return;
          }

          if (reset) {
            setItems([]);
            setTotalCount(0);
          }

          setMessage(
            getApiErrorMessage(
              error,
              "Could not load your Courses.",
            ),
          );
        } finally {
          if (
            requestId ===
            requestRef.current
          ) {
            setLoading(
              false,
            );

            setLoadingMore(
              false,
            );

            setRefreshing(
              false,
            );
          }
        }
      },
      [
        currentStudent,
        listParams,
      ],
    );

  useEffect(() => {
    if (
      !currentStudent
    ) {
      return;
    }

    loadCourses({
      reset: true,
      pageNumber: 1,
    });
  }, [
    currentStudent,
    loadCourses,
  ]);

  useEffect(() => {
    if (
      currentStudent
    ) {
      loadStats();
    }
  }, [
    currentStudent,
    loadStats,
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
        filters.status ||
        filters.payment_status,
    );

  const openEnrollment =
    (
      enrollment,
    ) => {
      navigate(
        `/student/my-courses/${encodeURIComponent(
          String(
            enrollment.id,
          ),
        )}`,
      );
    };

  const openLearning =
    (
      enrollment,
    ) => {
      navigate(
        `/student/my-courses/${encodeURIComponent(
          String(
            enrollment.id,
          ),
        )}/learning`,
      );
    };

  const openPublicCourse =
    (
      course = {},
    ) => {
      const identifier =
        firstValue(
          course.slug,
          course.id,
        );

      if (!identifier) {
        return;
      }

      navigate(
        `/courses/${encodeURIComponent(
          String(
            identifier,
          ),
        )}`,
      );
    };

  const browseCourses =
    () => {
      if (
        typeof setPage ===
        "function"
      ) {
        setPage(
          "courses",
        );

        return;
      }

      navigate(
        "/courses",
      );
    };

  const loadedFallbackStats =
    useMemo(
      () => ({
        total:
          totalCount ||
          items.length,

        active:
          items.filter(
            (item) =>
              item.has_content_access,
          ).length,

        under_review:
          items.filter(
            (item) =>
              item.payment_status ===
              "under_review",
          ).length,

        new_proof_required:
          items.filter(
            (item) =>
              item.payment_status ===
              "resubmission_required",
          ).length,
      }),
      [
        items,
        totalCount,
      ],
    );

  const visibleStats =
    statsLoaded
      ? stats
      : loadedFallbackStats;

  if (
    !currentStudent
  ) {
    return (
      <main className="cp-section cp-my-classes-page">
        <div className="cp-container">
          <LoaderBlock label="Redirecting to login..." />
        </div>
      </main>
    );
  }

  return (
    <main className="cp-section cp-my-classes-page cp-my-courses-page">
      <div className="cp-container">
        <AnimIn>
          <div className="cp-my-classes-head">
            <div>
              <span className="cp-section-label">
                Student portal
              </span>

              <h1 className="cp-section-title">
                My Courses
              </h1>

              <p
                style={{
                  maxWidth: 720,
                  margin:
                    "8px 0 0",
                  color:
                    "#5f786f",
                  lineHeight:
                    1.65,
                }}
              >
                Track your Course
                enrollments, payment
                reviews, proof
                resubmissions, and
                protected learning
                access.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems:
                  "center",
                gap: 9,
                flexWrap:
                  "wrap",
              }}
            >
              <button
                className="cp-btn cp-btn-light"
                type="button"
                disabled={
                  refreshing
                }
                onClick={() => {
                  loadCourses({
                    reset: true,
                    pageNumber: 1,
                    showRefresh:
                      true,
                  });

                  loadStats();
                }}
              >
                <RefreshCw
                  size={15}
                />

                {refreshing
                  ? "Refreshing..."
                  : "Refresh"}
              </button>

              <button
                className="cp-btn cp-btn-solid"
                type="button"
                onClick={
                  browseCourses
                }
              >
                Browse Courses

                <ArrowRight
                  size={16}
                />
              </button>
            </div>
          </div>
        </AnimIn>

        <div
          className="cp-portal-summary"
          style={{
            gridTemplateColumns:
              "repeat(auto-fit,minmax(190px,1fr))",
          }}
        >
          <SummaryCard
            label="Total Enrolled"
            value={
              visibleStats.total
            }
            description="Courses linked to your student account"
            icon={
              GraduationCap
            }
            tone="#235347"
          />

          <SummaryCard
            label="Active Access"
            value={
              visibleStats.active
            }
            description="Courses ready for protected learning"
            icon={
              ShieldCheck
            }
            tone="#047857"
          />

          <SummaryCard
            label="Under Review"
            value={
              visibleStats.under_review
            }
            description="Payment proofs waiting for Admin"
            icon={Clock3}
            tone="#b45309"
          />

          <SummaryCard
            label="New Proof Required"
            value={
              visibleStats.new_proof_required
            }
            description="Enrollments requiring payment action"
            icon={RotateCcw}
            tone="#c2410c"
          />
        </div>

        <AnimIn delay={0.08}>
          <section
            className="cp-session-filter"
            style={{
              display:
                "grid",

              gridTemplateColumns:
                "minmax(240px,1.5fr) repeat(2,minmax(180px,.75fr)) auto",

              gap: 10,
              alignItems:
                "end",
              marginBottom: 22,
              padding: 16,

              border:
                "1px solid rgba(35,83,71,.12)",

              borderRadius: 20,

              background:
                "rgba(255,255,255,.78)",

              boxShadow:
                "0 18px 46px rgba(35,83,71,.06)",
            }}
          >
            <label
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span
                style={{
                  display:
                    "inline-flex",
                  alignItems:
                    "center",
                  gap: 6,
                  color:
                    "#235347",
                  fontSize: 12,
                  fontWeight: 850,
                }}
              >
                <Search
                  size={14}
                />

                Search My Courses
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
                placeholder="Course name or code..."
                style={{
                  maxWidth:
                    "none",
                }}
              />
            </label>

            <label
              style={{
                display: "grid",
                gap: 7,
              }}
            >
              <span
                style={{
                  color:
                    "#235347",
                  fontSize: 12,
                  fontWeight: 850,
                }}
              >
                Enrollment Status
              </span>

              <select
                className="cp-input"
                value={
                  filters.status
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "status",
                    event.target
                      .value,
                  )
                }
                style={{
                  maxWidth:
                    "none",
                }}
              >
                {ENROLLMENT_STATUS_OPTIONS.map(
                  (option) => (
                    <option
                      key={
                        option.value
                      }
                      value={
                        option.value
                      }
                    >
                      {
                        option.label
                      }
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
              <span
                style={{
                  color:
                    "#235347",
                  fontSize: 12,
                  fontWeight: 850,
                }}
              >
                Payment Status
              </span>

              <select
                className="cp-input"
                value={
                  filters.payment_status
                }
                onChange={(
                  event,
                ) =>
                  updateFilter(
                    "payment_status",
                    event.target
                      .value,
                  )
                }
                style={{
                  maxWidth:
                    "none",
                }}
              >
                {PAYMENT_STATUS_OPTIONS.map(
                  (option) => (
                    <option
                      key={
                        option.value
                      }
                      value={
                        option.value
                      }
                    >
                      {
                        option.label
                      }
                    </option>
                  ),
                )}
              </select>
            </label>

            <button
              className="cp-btn cp-btn-light"
              type="button"
              disabled={
                !hasFilters
              }
              onClick={
                resetFilters
              }
            >
              <RotateCcw
                size={15}
              />

              Reset
            </button>
          </section>
        </AnimIn>

        <InlineMessage type="error">
          {message}
        </InlineMessage>

        {loading ? (
          <LoaderBlock label="Loading your Courses..." />
        ) : !items.length ? (
          <EmptyBlock
            title={
              hasFilters
                ? "No matching Courses"
                : "No Courses yet"
            }
            text={
              hasFilters
                ? "Try changing the search or status filters."
                : "Enroll in a Course and it will appear here with its payment and access status."
            }
          />
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "center",
                gap: 10,
                flexWrap:
                  "wrap",
                marginBottom: 14,
                color:
                  "#64748b",
                fontSize: 12,
              }}
            >
              <span>
                Showing{" "}
                <strong>
                  {items.length}
                </strong>{" "}
                of{" "}
                <strong>
                  {totalCount ||
                    items.length}
                </strong>{" "}
                Course enrollments
              </span>

              {hasFilters ? (
                <span>
                  Filters are applied
                  to this list.
                </span>
              ) : null}
            </div>

            <div className="cp-class-grid cp-my-class-grid cp-my-course-grid">
              {items.map(
                (
                  enrollment,
                  index,
                ) => (
                  <CourseEnrollmentCard
                    key={
                      enrollment.id ||
                      index
                    }
                    enrollment={
                      enrollment
                    }
                    index={
                      index
                    }
                    onOpen={
                      openEnrollment
                    }
                    onLearn={
                      openLearning
                    }
                    onPublicCourse={
                      openPublicCourse
                    }
                  />
                ),
              )}
            </div>

            {nextPage ? (
              <div
                style={{
                  display:
                    "flex",
                  justifyContent:
                    "center",
                  marginTop: 24,
                }}
              >
                <button
                  className="cp-btn cp-btn-light"
                  type="button"
                  disabled={
                    loadingMore
                  }
                  onClick={() =>
                    loadCourses({
                      reset:
                        false,

                      pageNumber:
                        nextPage,
                    })
                  }
                >
                  {loadingMore
                    ? "Loading..."
                    : "Load More Courses"}
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </main>
  );
}

export default MyCoursesPage;