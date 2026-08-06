import {
  useCallback,
  useEffect,
  useMemo,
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
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clipboard,
  Clock3,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  Hash,
  Image as ImageIcon,
  IndianRupee,
  Landmark,
  Layers3,
  Link2,
  LoaderCircle,
  LockKeyhole,
  MessageSquareText,
  Phone,
  QrCode,
  ReceiptText,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  UploadCloud,
  UserRound,
  WalletCards,
  XCircle,
} from "lucide-react";

import {
  getStoredStudent,
  saveBlobResponse,
  studentCourseApi,
} from "../../../api/masterclassApi";

import TermsConsentBox, {
  getTermsValidationMessage,
  isTermsSubmitDisabled,
  useTermsConsent,
} from "../../../components/TermsConsentBox.jsx";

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

const INITIAL_PAYMENT_FORM = {
  course_payment_method: "",
  transaction_reference: "",
  payment_date: "",
  sender_bank_name: "",
  sender_account_last4: "",
  student_note: "",
  proof_file: null,
};

const ENROLLMENT_STATUS_META = {
  pending_payment: {
    label: "Pending Payment",
    message:
      "Select an available payment method and submit your payment details.",
    color: "#475569",
    background: "#f8fafc",
    border: "#cbd5e1",
    icon: CreditCard,
  },

  payment_under_review: {
    label: "Payment Under Review",
    message:
      "Your latest payment proof has been sent to Admin for verification.",
    color: "#b45309",
    background: "#fffbeb",
    border: "#fde68a",
    icon: Clock3,
  },

  active: {
    label: "Active",
    message:
      "Your Course enrollment is active and protected learning content is available.",
    color: "#047857",
    background: "#ecfdf5",
    border: "#a7f3d0",
    icon: ShieldCheck,
  },

  payment_rejected: {
    label: "Payment Rejected",
    message:
      "Review the Admin remarks and submit corrected payment details when ready.",
    color: "#b91c1c",
    background: "#fef2f2",
    border: "#fecaca",
    icon: XCircle,
  },

  resubmission_required: {
    label: "New Proof Required",
    message:
      "Admin requested a new payment proof for this Course enrollment.",
    color: "#c2410c",
    background: "#fff7ed",
    border: "#fed7aa",
    icon: RotateCcw,
  },

  cancelled: {
    label: "Cancelled",
    message:
      "This Course enrollment has been cancelled and cannot accept a payment proof.",
    color: "#475569",
    background: "#f1f5f9",
    border: "#cbd5e1",
    icon: XCircle,
  },

  access_revoked: {
    label: "Access Revoked",
    message:
      "Protected Course access has been revoked. Contact SSP Live for assistance.",
    color: "#991b1b",
    background: "#fef2f2",
    border: "#fecaca",
    icon: LockKeyhole,
  },
};

const PAYMENT_STATUS_META = {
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

const SUBMISSION_STATUS_META = {
  pending_review: {
    label: "Pending Review",
    color: "#b45309",
    background: "#fffbeb",
    border: "#fde68a",
    icon: Clock3,
  },

  approved: {
    label: "Approved",
    color: "#047857",
    background: "#ecfdf5",
    border: "#a7f3d0",
    icon: CheckCircle2,
  },

  rejected: {
    label: "Rejected",
    color: "#b91c1c",
    background: "#fef2f2",
    border: "#fecaca",
    icon: XCircle,
  },

  superseded: {
    label: "Superseded",
    color: "#475569",
    background: "#f1f5f9",
    border: "#cbd5e1",
    icon: RotateCcw,
  },
};

const PAYMENT_METHOD_ICONS = {
  qr_code: QrCode,
  upi: QrCode,
  bank_transfer: Landmark,
  payment_link: Link2,
  cash_deposit: Banknote,
  card: CreditCard,
  other: WalletCards,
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

const asItems = (data) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  return [];
};

const labelize = (value = "") =>
  String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const cleanText = (value = "") =>
  String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const formatMoney = (amount, currency = "INR") => {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return "—";
  }

  if (numericAmount === 0) {
    return "Free";
  }

  const currencyCode = String(currency || "INR").toUpperCase();

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(numericAmount);
  } catch (_error) {
    return `${currencyCode} ${numericAmount.toLocaleString("en-US")}`;
  }
};

const formatDate = (value) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDuration = (course = {}) => {
  const minimum = Number(course.min_duration);
  const maximum = Number(course.max_duration);
  const hasMinimum = Number.isFinite(minimum) && minimum > 0;
  const hasMaximum = Number.isFinite(maximum) && maximum > 0;

  if (!hasMinimum && !hasMaximum) {
    return "Flexible duration";
  }

  const rawUnit = String(course.duration_unit || "hour").replaceAll("_", " ");
  const unit = rawUnit.endsWith("s") ? rawUnit.slice(0, -1) : rawUnit;
  const finalValue = hasMaximum ? maximum : minimum;
  const range =
    hasMinimum && hasMaximum && minimum !== maximum
      ? `${minimum}–${maximum}`
      : String(finalValue);

  return `${range} ${finalValue === 1 ? unit : `${unit}s`}`;
};

const getMethodDetail = (mapping = {}) =>
  mapping.payment_method ||
  mapping.payment_method_detail ||
  mapping.method ||
  {};

const getMethodType = (mapping = {}) => {
  const method = getMethodDetail(mapping);

  return String(
    firstValue(
      method.method_type,
      mapping.method_type,
      "other",
    ),
  );
};

const getMethodTitle = (mapping = {}) => {
  const method = getMethodDetail(mapping);

  return String(
    firstValue(
      method.title,
      method.method_type_label,
      mapping.title,
      labelize(getMethodType(mapping)),
      "Payment Method",
    ),
  );
};

const getPaymentSubmissions = (enrollment = {}) =>
  [...asItems(enrollment.payment_submissions)].sort((left, right) => {
    const leftTime = new Date(
      left.created_at || left.updated_at || 0,
    ).getTime();

    const rightTime = new Date(
      right.created_at || right.updated_at || 0,
    ).getTime();

    if (leftTime !== rightTime) {
      return rightTime - leftTime;
    }

    return Number(right.id || 0) - Number(left.id || 0);
  });

const getPrimaryInstructor = (course = {}) => {
  const mapping = course.primary_instructor || {};
  const instructor =
    mapping.instructor_detail ||
    mapping.instructor ||
    course.instructor_detail ||
    course.instructor ||
    {};

  return {
    name: firstValue(
      instructor.display_name,
      `${instructor.first_name || ""} ${instructor.last_name || ""}`.trim(),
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

const parseApiFieldErrors = (error) => {
  const data = error?.response?.data;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return {};
  }

  const result = {};

  Object.entries(data).forEach(([key, value]) => {
    if (key === "detail" || key === "non_field_errors") {
      return;
    }

    if (Array.isArray(value)) {
      result[key] = value.join(" ");
      return;
    }

    if (typeof value === "string") {
      result[key] = value;
      return;
    }

    if (value && typeof value === "object") {
      result[key] = Object.values(value)
        .flatMap((item) => (Array.isArray(item) ? item : [item]))
        .join(" ");
    }
  });

  return result;
};

const getGeneralApiError = (error, fallback) => {
  const data = error?.response?.data;

  if (typeof data === "string" && data.trim()) {
    return data;
  }

  if (Array.isArray(data?.non_field_errors) && data.non_field_errors.length) {
    return data.non_field_errors.join(" ");
  }

  if (typeof data?.detail === "string" && data.detail.trim()) {
    return data.detail;
  }

  return getApiErrorMessage(error, fallback);
};

function StatusBadge({ value, type = "enrollment" }) {
  const collection =
    type === "payment"
      ? PAYMENT_STATUS_META
      : type === "submission"
        ? SUBMISSION_STATUS_META
        : ENROLLMENT_STATUS_META;

  const meta = collection[value] || {
    label: labelize(value || "Unknown"),
    color: "#475569",
    background: "#f8fafc",
    border: "#e2e8f0",
    icon: null,
  };

  const Icon = meta.icon;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        width: "fit-content",
        minHeight: 28,
        padding: "5px 9px",
        border: `1px solid ${meta.border}`,
        borderRadius: 999,
        background: meta.background,
        color: meta.color,
        fontSize: 11,
        fontWeight: 850,
        whiteSpace: "nowrap",
      }}
    >
      {Icon ? <Icon size={13} /> : null}
      {meta.label}
    </span>
  );
}

function DetailValue({ icon: Icon, label, value }) {
  return (
    <div className="cp-course-enrollment-detail-value">
      <span className="cp-course-enrollment-detail-value-icon">
        <Icon size={16} />
      </span>

      <span>
        <small>{label}</small>
        <strong>{value || "—"}</strong>
      </span>
    </div>
  );
}

function CopyButton({ value, label = "Copy" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!value) {
      return;
    }

    try {
      await navigator.clipboard.writeText(String(value));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch (_error) {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className="cp-course-payment-copy-btn"
      disabled={!value}
      onClick={copy}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      {copied ? "Copied" : label}
    </button>
  );
}

function PaymentMethodCard({
  mapping,
  selected,
  onSelect,
}) {
  const method = getMethodDetail(mapping);
  const methodType = getMethodType(mapping);
  const MethodIcon = PAYMENT_METHOD_ICONS[methodType] || WalletCards;

  return (
    <button
      type="button"
      className={`cp-course-payment-method-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(String(mapping.id))}
    >
      <span className="cp-course-payment-method-icon">
        <MethodIcon size={20} />
      </span>

      <span className="cp-course-payment-method-copy">
        <strong>{getMethodTitle(mapping)}</strong>
        <small>
          {firstValue(
            method.method_type_label,
            labelize(methodType),
          )}
          {mapping.is_default ? " · Recommended" : ""}
        </small>
      </span>

      <span className="cp-course-payment-method-check">
        {selected ? <Check size={14} /> : null}
      </span>
    </button>
  );
}

function PaymentMethodInstructions({ mapping }) {
  if (!mapping) {
    return null;
  }

  const method = getMethodDetail(mapping);
  const methodType = getMethodType(mapping);
  const MethodIcon = PAYMENT_METHOD_ICONS[methodType] || WalletCards;
  const instructions = firstValue(
    mapping.display_instructions,
    mapping.additional_instructions,
    method.instructions,
  );

  return (
    <section className="cp-course-payment-instruction-card">
      <div className="cp-course-payment-instruction-head">
        <span>
          <MethodIcon size={19} />
        </span>

        <div>
          <small>Selected payment method</small>
          <h3>{getMethodTitle(mapping)}</h3>
        </div>
      </div>

      {method.qr_code_url ? (
        <div className="cp-course-payment-qr-wrap">
          <img
            src={method.qr_code_url}
            alt={`${getMethodTitle(mapping)} QR code`}
          />
          <small>Scan this QR using your preferred payment application.</small>
        </div>
      ) : null}

      <div className="cp-course-payment-data-grid">
        {method.upi_id ? (
          <div>
            <small>UPI ID</small>
            <strong>{method.upi_id}</strong>
            <CopyButton value={method.upi_id} />
          </div>
        ) : null}

        {method.payee_name ? (
          <div>
            <small>Payee Name</small>
            <strong>{method.payee_name}</strong>
          </div>
        ) : null}

        {method.bank_name ? (
          <div>
            <small>Bank Name</small>
            <strong>{method.bank_name}</strong>
          </div>
        ) : null}

        {method.account_holder_name ? (
          <div>
            <small>Account Holder</small>
            <strong>{method.account_holder_name}</strong>
          </div>
        ) : null}

        {method.account_number ? (
          <div>
            <small>Account Number</small>
            <strong>{method.account_number}</strong>
            <CopyButton value={method.account_number} />
          </div>
        ) : null}

        {method.ifsc_code ? (
          <div>
            <small>IFSC Code</small>
            <strong>{method.ifsc_code}</strong>
            <CopyButton value={method.ifsc_code} />
          </div>
        ) : null}

        {method.swift_code ? (
          <div>
            <small>SWIFT Code</small>
            <strong>{method.swift_code}</strong>
            <CopyButton value={method.swift_code} />
          </div>
        ) : null}

        {method.bank_branch ? (
          <div>
            <small>Branch</small>
            <strong>{method.bank_branch}</strong>
          </div>
        ) : null}
      </div>

      {method.payment_url ? (
        <a
          className="cp-btn cp-btn-solid cp-course-payment-link-btn"
          href={method.payment_url}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={15} />
          Open Secure Payment Link
        </a>
      ) : null}

      {instructions ? (
        <div className="cp-course-payment-instructions-text">
          <MessageSquareText size={16} />
          <p>{cleanText(instructions)}</p>
        </div>
      ) : null}
    </section>
  );
}

function FormFieldError({ value }) {
  if (!value) {
    return null;
  }

  return <small className="cp-field-error">{value}</small>;
}

function PaymentHistoryItem({
  submission,
  index,
  onDownload,
  downloadingId,
}) {
  const meta = SUBMISSION_STATUS_META[submission.status] || {
    label: labelize(submission.status || "Unknown"),
    color: "#475569",
    background: "#f8fafc",
    border: "#e2e8f0",
    icon: ReceiptText,
  };

  const Icon = meta.icon;
  const isDownloading = String(downloadingId) === String(submission.id);

  return (
    <motion.article
      className="cp-course-payment-history-item"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.045 }}
    >
      <span
        className="cp-course-payment-history-icon"
        style={{
          color: meta.color,
          background: meta.background,
          borderColor: meta.border,
        }}
      >
        <Icon size={17} />
      </span>

      <div className="cp-course-payment-history-main">
        <div className="cp-course-payment-history-head">
          <div>
            <strong>
              {submission.payment_method_title ||
                labelize(submission.payment_method_type || "Payment")}
            </strong>
            <small>Submitted {formatDateTime(submission.created_at)}</small>
          </div>

          <StatusBadge value={submission.status} type="submission" />
        </div>

        <div className="cp-course-payment-history-facts">
          <span>
            <small>Amount</small>
            <strong>
              {formatMoney(submission.amount, submission.currency)}
            </strong>
          </span>

          <span>
            <small>Reference</small>
            <strong>{submission.transaction_reference || "—"}</strong>
          </span>

          <span>
            <small>Payment Date</small>
            <strong>{formatDate(submission.payment_date)}</strong>
          </span>

          <span>
            <small>Reviewed</small>
            <strong>{formatDateTime(submission.reviewed_at)}</strong>
          </span>
        </div>

        {submission.sender_bank_name || submission.sender_account_last4 ? (
          <p className="cp-course-payment-history-note">
            Sender bank: {submission.sender_bank_name || "—"}
            {submission.sender_account_last4
              ? ` · Account ending ${submission.sender_account_last4}`
              : ""}
          </p>
        ) : null}

        {submission.student_note ? (
          <p className="cp-course-payment-history-note">
            Your note: {submission.student_note}
          </p>
        ) : null}

        {submission.admin_remarks ? (
          <div className="cp-course-payment-admin-message">
            <MessageSquareText size={15} />
            <span>
              <strong>Admin remarks</strong>
              {submission.admin_remarks}
            </span>
          </div>
        ) : null}

        {submission.proof_url ? (
          <button
            type="button"
            className="cp-btn cp-btn-light cp-small-link"
            disabled={isDownloading}
            onClick={() => onDownload(submission)}
          >
            {isDownloading ? (
              <LoaderCircle className="cp-spin" size={15} />
            ) : (
              <Download size={15} />
            )}
            {isDownloading ? "Downloading..." : "Download My Proof"}
          </button>
        ) : null}
      </div>
    </motion.article>
  );
}

export function CourseEnrollmentDetailPage({
  enrollmentId,
  detailId,
  setPage,
  student,
}) {
  const navigate = useNavigate();
  const resolvedEnrollmentId = enrollmentId || detailId || "";
  const currentStudent = student || getStoredStudent();

  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [form, setForm] = useState(INITIAL_PAYMENT_FORM);
  const [proofPreview, setProofPreview] = useState("");

  const paymentConsent = useTermsConsent({
    uiPage: "student_payment_page",
    flow: "payment",
    enabled: Boolean(currentStudent),
  });

  const loadEnrollment = useCallback(
    async ({ showRefresh = false } = {}) => {
      if (!currentStudent || !resolvedEnrollmentId) {
        return;
      }

      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setPageError("");

      try {
        const { data } = await studentCourseApi.detail(resolvedEnrollmentId);
        setEnrollment(data || null);
      } catch (error) {
        setEnrollment(null);
        setPageError(
          getGeneralApiError(
            error,
            "Could not load this Course enrollment.",
          ),
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [currentStudent, resolvedEnrollmentId],
  );

  useEffect(() => {
    if (!currentStudent) {
      navigate("/login", {
        replace: true,
        state: {
          from: `/student/my-courses/${resolvedEnrollmentId}`,
        },
      });

      return;
    }

    loadEnrollment();
  }, [currentStudent, loadEnrollment, navigate, resolvedEnrollmentId]);

  useEffect(() => {
    return () => {
      if (proofPreview) {
        URL.revokeObjectURL(proofPreview);
      }
    };
  }, [proofPreview]);

  const course = enrollment?.course || {};
  const instructor = getPrimaryInstructor(course);
  const paymentMethods = asItems(enrollment?.available_payment_methods);
  const paymentSubmissions = getPaymentSubmissions(enrollment || {});
  const status = enrollment?.status || "pending_payment";
  const paymentStatus = enrollment?.payment_status || "not_submitted";
  const statusMeta =
    ENROLLMENT_STATUS_META[status] ||
    ENROLLMENT_STATUS_META.pending_payment;
  const StatusIcon = statusMeta.icon;

  const hasAccess = Boolean(
    enrollment?.has_content_access ||
      (enrollment?.is_active &&
        status === "active" &&
        paymentStatus === "approved"),
  );

  const paymentBlocked =
    status === "cancelled" ||
    status === "access_revoked" ||
    hasAccess ||
    paymentStatus === "under_review";

  const canSubmitPayment =
    !paymentBlocked &&
    [
      "not_submitted",
      "rejected",
      "resubmission_required",
    ].includes(paymentStatus);

  const selectedPaymentMethod = useMemo(
    () =>
      paymentMethods.find(
        (item) => String(item.id) === String(form.course_payment_method),
      ) || null,
    [form.course_payment_method, paymentMethods],
  );

  useEffect(() => {
    if (!paymentMethods.length || form.course_payment_method) {
      return;
    }

    const defaultMethod =
      paymentMethods.find((item) => item.is_default) || paymentMethods[0];

    if (defaultMethod) {
      setForm((current) => ({
        ...current,
        course_payment_method: String(defaultMethod.id),
      }));
    }
  }, [form.course_payment_method, paymentMethods]);

  const updateForm = (name, value) => {
    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setFieldErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const chooseProof = (event) => {
    const file = event.target.files?.[0] || null;

    if (proofPreview) {
      URL.revokeObjectURL(proofPreview);
      setProofPreview("");
    }

    if (!file) {
      updateForm("proof_file", null);
      return;
    }

    const allowedTypes = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ]);

    if (!allowedTypes.has(file.type)) {
      setFieldErrors((current) => ({
        ...current,
        proof_file: "Upload a JPG, PNG, WEBP or PDF file.",
      }));
      event.target.value = "";
      return;
    }

    if (file.size > 12 * 1024 * 1024) {
      setFieldErrors((current) => ({
        ...current,
        proof_file: "Payment proof must not exceed 12 MB.",
      }));
      event.target.value = "";
      return;
    }

    updateForm("proof_file", file);

    if (file.type.startsWith("image/")) {
      setProofPreview(URL.createObjectURL(file));
    }
  };

  const validatePaymentForm = () => {
    const nextErrors = {};

    if (!form.course_payment_method) {
      nextErrors.course_payment_method = "Select a payment method.";
    }

    if (!form.proof_file && !form.transaction_reference.trim()) {
      nextErrors.proof_file =
        "Upload payment proof or provide a transaction reference.";
    }

    if (
      form.sender_account_last4 &&
      !/^\d{4}$/.test(form.sender_account_last4)
    ) {
      nextErrors.sender_account_last4 =
        "Enter exactly the last four digits.";
    }

    const termsMessage = getTermsValidationMessage(paymentConsent);

    if (termsMessage) {
      nextErrors.terms_condition = termsMessage;
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitPayment = async (event) => {
    event.preventDefault();

    if (!canSubmitPayment || !validatePaymentForm()) {
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setSuccessMessage("");

    const payload = new FormData();

    payload.append("course_payment_method", form.course_payment_method);
    payload.append(
      "amount",
      String(enrollment.course_price_snapshot ?? course.price ?? 0),
    );

    if (form.transaction_reference.trim()) {
      payload.append(
        "transaction_reference",
        form.transaction_reference.trim(),
      );
    }

    if (form.payment_date) {
      payload.append("payment_date", form.payment_date);
    }

    if (form.sender_bank_name.trim()) {
      payload.append("sender_bank_name", form.sender_bank_name.trim());
    }

    if (form.sender_account_last4.trim()) {
      payload.append(
        "sender_account_last4",
        form.sender_account_last4.trim(),
      );
    }

    if (form.student_note.trim()) {
      payload.append("student_note", form.student_note.trim());
    }

    if (form.proof_file) {
      payload.append("proof_file", form.proof_file);
    }

    const termsPayload = paymentConsent.buildPayload();

    if (termsPayload) {
      payload.append("terms_condition", JSON.stringify(termsPayload));
    }

    try {
      const { data } = await studentCourseApi.submitPaymentProof(
        resolvedEnrollmentId,
        payload,
      );

      setEnrollment(data?.enrollment || enrollment);
      setSuccessMessage(
        data?.detail ||
          "Payment proof submitted successfully and sent for Admin review.",
      );
      setFieldErrors({});
      setForm(INITIAL_PAYMENT_FORM);
      paymentConsent.setAccepted(false);

      if (proofPreview) {
        URL.revokeObjectURL(proofPreview);
        setProofPreview("");
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setFieldErrors(parseApiFieldErrors(error));
      setSubmitError(
        getGeneralApiError(
          error,
          "Could not submit your payment proof.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const downloadProof = async (submission) => {
    if (!submission?.id) {
      return;
    }

    setDownloadingId(submission.id);
    setPageError("");

    try {
      const response = await studentCourseApi.downloadPaymentProof(
        submission.id,
      );

      saveBlobResponse(
        response,
        `course-payment-proof-${submission.id}`,
      );
    } catch (error) {
      setPageError(
        getGeneralApiError(
          error,
          "Could not download your payment proof.",
        ),
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const goBack = () => {
    if (typeof setPage === "function") {
      setPage("my-courses");
      return;
    }

    navigate("/student/my-courses");
  };

  const openCourse = () => {
    const identifier = firstValue(course.slug, course.id);

    if (!identifier) {
      return;
    }

    navigate(`/courses/${encodeURIComponent(String(identifier))}`);
  };

  const openLearning = () => {
    navigate(
      `/student/my-courses/${encodeURIComponent(
        String(resolvedEnrollmentId),
      )}/learning`,
    );
  };

  if (!currentStudent) {
    return (
      <main className="cp-section cp-course-enrollment-detail-page">
        <div className="cp-container">
          <LoaderBlock label="Redirecting to login..." />
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="cp-section cp-course-enrollment-detail-page">
        <div className="cp-container">
          <LoaderBlock label="Loading Course enrollment..." />
        </div>
      </main>
    );
  }

  if (!enrollment) {
    return (
      <main className="cp-section cp-course-enrollment-detail-page">
        <div className="cp-container">
          <InlineMessage type="error">{pageError}</InlineMessage>

          <EmptyBlock
            title="Course enrollment not found"
            text="This enrollment may not belong to your Student account or may no longer be available."
          />

          <div className="cp-course-enrollment-empty-action">
            <button className="cp-btn cp-btn-light" type="button" onClick={goBack}>
              <ArrowLeft size={15} />
              Back to My Courses
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cp-section cp-course-enrollment-detail-page">
      <div className="cp-container">
        <style>{`
          .cp-course-enrollment-detail-page {
            min-height: 72vh;
          }

          .cp-course-enrollment-detail-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 18px;
          }

          .cp-course-enrollment-detail-toolbar-actions {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
          }

          .cp-course-enrollment-hero {
            position: relative;
            overflow: hidden;
            display: grid;
            grid-template-columns: minmax(0, 1.35fr) minmax(260px, .65fr);
            gap: 24px;
            align-items: center;
            margin-bottom: 18px;
            padding: 28px;
            border: 1px solid rgba(35,83,71,.14);
            border-radius: 28px;
            background:
              radial-gradient(circle at 88% 0%, rgba(142,182,155,.28), transparent 35%),
              linear-gradient(135deg, #fff 0%, #f3f9f4 100%);
            box-shadow: 0 24px 64px rgba(35,83,71,.08);
          }

          .cp-course-enrollment-hero-copy {
            min-width: 0;
          }

          .cp-course-enrollment-hero-copy h1 {
            margin: 10px 0 10px;
            color: #1b3f35;
            font-size: clamp(1.85rem, 4vw, 3.25rem);
            line-height: 1.08;
            overflow-wrap: anywhere;
          }

          .cp-course-enrollment-hero-copy > p {
            max-width: 760px;
            margin: 0;
            color: #5f786f;
            line-height: 1.7;
          }

          .cp-course-enrollment-hero-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
            margin-top: 17px;
          }

          .cp-course-enrollment-hero-meta span {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            min-height: 30px;
            padding: 5px 9px;
            border: 1px solid rgba(35,83,71,.12);
            border-radius: 999px;
            background: rgba(255,255,255,.82);
            color: #4d6a60;
            font-size: 11px;
            font-weight: 800;
          }

          .cp-course-enrollment-thumbnail {
            min-height: 240px;
            overflow: hidden;
            display: grid;
            place-items: center;
            border-radius: 22px;
            background: linear-gradient(135deg,#1b3f35,#8eb69b);
            color: white;
          }

          .cp-course-enrollment-thumbnail img {
            width: 100%;
            height: 100%;
            min-height: 240px;
            max-height: 320px;
            object-fit: cover;
          }

          .cp-course-enrollment-status-panel {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 16px;
            flex-wrap: wrap;
            margin-bottom: 18px;
            padding: 18px;
            border: 1px solid var(--status-border);
            border-radius: 20px;
            background: var(--status-bg);
          }

          .cp-course-enrollment-status-copy {
            display: flex;
            align-items: flex-start;
            gap: 11px;
            min-width: 0;
          }

          .cp-course-enrollment-status-copy > span {
            width: 40px;
            height: 40px;
            min-width: 40px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 13px;
            background: rgba(255,255,255,.7);
            color: var(--status-color);
          }

          .cp-course-enrollment-status-copy h2 {
            margin: 0 0 4px;
            color: var(--status-color);
            font-size: 17px;
          }

          .cp-course-enrollment-status-copy p {
            margin: 0;
            color: var(--status-color);
            font-size: 13px;
            line-height: 1.55;
          }

          .cp-course-enrollment-detail-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.45fr) minmax(320px, .75fr);
            gap: 18px;
            align-items: start;
          }

          .cp-course-enrollment-detail-main,
          .cp-course-enrollment-detail-side {
            display: grid;
            gap: 18px;
            min-width: 0;
          }

          .cp-course-enrollment-panel {
            min-width: 0;
            padding: 20px;
            border: 1px solid rgba(35,83,71,.12);
            border-radius: 22px;
            background: rgba(255,255,255,.9);
            box-shadow: 0 20px 54px rgba(35,83,71,.065);
          }

          .cp-course-enrollment-panel-head {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 16px;
          }

          .cp-course-enrollment-panel-head h2,
          .cp-course-enrollment-panel-head h3 {
            margin: 0;
            color: #1b3f35;
          }

          .cp-course-enrollment-panel-head p {
            max-width: 680px;
            margin: 5px 0 0;
            color: #6b7f76;
            font-size: 13px;
            line-height: 1.55;
          }

          .cp-course-enrollment-details-values {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .cp-course-enrollment-detail-value {
            display: flex;
            align-items: flex-start;
            gap: 9px;
            min-width: 0;
            padding: 12px;
            border: 1px solid #e2ebe5;
            border-radius: 14px;
            background: #f8fbf9;
          }

          .cp-course-enrollment-detail-value-icon {
            width: 32px;
            height: 32px;
            min-width: 32px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 10px;
            background: #e7f1e8;
            color: #235347;
          }

          .cp-course-enrollment-detail-value > span:last-child {
            min-width: 0;
          }

          .cp-course-enrollment-detail-value small {
            display: block;
            color: #7b8f86;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: .05em;
          }

          .cp-course-enrollment-detail-value strong {
            display: block;
            margin-top: 3px;
            color: #1b3f35;
            font-size: 13px;
            overflow-wrap: anywhere;
          }

          .cp-course-payment-method-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .cp-course-payment-method-card {
            width: 100%;
            display: grid;
            grid-template-columns: auto minmax(0, 1fr) auto;
            align-items: center;
            gap: 10px;
            padding: 12px;
            border: 1px solid #dce7e0;
            border-radius: 15px;
            background: #fff;
            color: #334155;
            text-align: left;
            cursor: pointer;
            transition: .2s ease;
          }

          .cp-course-payment-method-card:hover,
          .cp-course-payment-method-card.selected {
            transform: translateY(-1px);
            border-color: #8eb69b;
            background: #f3f9f4;
            box-shadow: 0 10px 28px rgba(35,83,71,.08);
          }

          .cp-course-payment-method-icon,
          .cp-course-payment-method-check {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 11px;
          }

          .cp-course-payment-method-icon {
            width: 38px;
            height: 38px;
            background: #e7f1e8;
            color: #235347;
          }

          .cp-course-payment-method-check {
            width: 23px;
            height: 23px;
            border: 1px solid #cbded1;
            color: white;
          }

          .cp-course-payment-method-card.selected .cp-course-payment-method-check {
            border-color: #235347;
            background: #235347;
          }

          .cp-course-payment-method-copy {
            min-width: 0;
          }

          .cp-course-payment-method-copy strong,
          .cp-course-payment-method-copy small {
            display: block;
          }

          .cp-course-payment-method-copy strong {
            color: #1b3f35;
            font-size: 13px;
          }

          .cp-course-payment-method-copy small {
            margin-top: 3px;
            color: #70847b;
            font-size: 11px;
          }

          .cp-course-payment-instruction-card {
            display: grid;
            gap: 14px;
            margin-top: 14px;
            padding: 16px;
            border: 1px solid #cfe0d4;
            border-radius: 18px;
            background: linear-gradient(135deg,#f8fbf9,#eef7f0);
          }

          .cp-course-payment-instruction-head {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .cp-course-payment-instruction-head > span {
            width: 39px;
            height: 39px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
            background: #dceadf;
            color: #235347;
          }

          .cp-course-payment-instruction-head small,
          .cp-course-payment-instruction-head h3 {
            display: block;
            margin: 0;
          }

          .cp-course-payment-instruction-head small {
            color: #70847b;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
          }

          .cp-course-payment-instruction-head h3 {
            margin-top: 2px;
            color: #1b3f35;
            font-size: 15px;
          }

          .cp-course-payment-qr-wrap {
            display: grid;
            place-items: center;
            gap: 8px;
            padding: 14px;
            border: 1px solid #dce7e0;
            border-radius: 15px;
            background: white;
            text-align: center;
          }

          .cp-course-payment-qr-wrap img {
            width: min(240px, 100%);
            max-height: 280px;
            object-fit: contain;
            border-radius: 12px;
          }

          .cp-course-payment-qr-wrap small {
            color: #64748b;
          }

          .cp-course-payment-data-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .cp-course-payment-data-grid > div {
            min-width: 0;
            padding: 10px;
            border: 1px solid #dce7e0;
            border-radius: 12px;
            background: white;
          }

          .cp-course-payment-data-grid small,
          .cp-course-payment-data-grid strong {
            display: block;
          }

          .cp-course-payment-data-grid small {
            color: #7b8f86;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
          }

          .cp-course-payment-data-grid strong {
            margin-top: 3px;
            color: #1b3f35;
            font-size: 12px;
            overflow-wrap: anywhere;
          }

          .cp-course-payment-copy-btn {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            margin-top: 7px;
            padding: 4px 7px;
            border: 1px solid #cbded1;
            border-radius: 8px;
            background: #f8fbf9;
            color: #235347;
            font-size: 10px;
            font-weight: 800;
            cursor: pointer;
          }

          .cp-course-payment-link-btn {
            width: 100%;
          }

          .cp-course-payment-instructions-text,
          .cp-course-payment-admin-message {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            padding: 11px;
            border-radius: 12px;
            line-height: 1.55;
          }

          .cp-course-payment-instructions-text {
            border: 1px solid #dce7e0;
            background: white;
            color: #475569;
          }

          .cp-course-payment-instructions-text p {
            margin: 0;
            white-space: pre-wrap;
          }

          .cp-course-payment-form {
            display: grid;
            gap: 14px;
          }

          .cp-course-payment-form-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .cp-course-payment-field {
            display: grid;
            gap: 6px;
            min-width: 0;
          }

          .cp-course-payment-field.full {
            grid-column: 1 / -1;
          }

          .cp-course-payment-field > span {
            color: #334155;
            font-size: 12px;
            font-weight: 850;
          }

          .cp-course-payment-amount {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 13px;
            border: 1px solid #cfe0d4;
            border-radius: 14px;
            background: #eef7f0;
          }

          .cp-course-payment-amount span {
            color: #5f786f;
            font-size: 12px;
            font-weight: 750;
          }

          .cp-course-payment-amount strong {
            color: #1b3f35;
            font-size: 18px;
          }

          .cp-course-payment-file-box {
            position: relative;
            display: grid;
            place-items: center;
            gap: 8px;
            min-height: 150px;
            padding: 18px;
            border: 1px dashed #8eb69b;
            border-radius: 16px;
            background: #f8fbf9;
            text-align: center;
            overflow: hidden;
          }

          .cp-course-payment-file-box input {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: pointer;
          }

          .cp-course-payment-file-box strong {
            color: #235347;
          }

          .cp-course-payment-file-box small {
            color: #71857c;
            line-height: 1.45;
          }

          .cp-course-payment-preview {
            display: grid;
            gap: 8px;
            padding: 10px;
            border: 1px solid #dce7e0;
            border-radius: 13px;
            background: white;
          }

          .cp-course-payment-preview img {
            width: 100%;
            max-height: 320px;
            object-fit: contain;
            border-radius: 10px;
          }

          .cp-course-payment-preview span {
            display: flex;
            align-items: center;
            gap: 7px;
            color: #475569;
            font-size: 12px;
            overflow-wrap: anywhere;
          }

          .cp-course-payment-history-list {
            display: grid;
            gap: 12px;
          }

          .cp-course-payment-history-item {
            display: grid;
            grid-template-columns: auto minmax(0, 1fr);
            gap: 11px;
            padding: 14px;
            border: 1px solid #e2ebe5;
            border-radius: 16px;
            background: #fbfdfb;
          }

          .cp-course-payment-history-icon {
            width: 37px;
            height: 37px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border: 1px solid;
            border-radius: 12px;
          }

          .cp-course-payment-history-main {
            min-width: 0;
          }

          .cp-course-payment-history-head {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 10px;
            flex-wrap: wrap;
          }

          .cp-course-payment-history-head strong,
          .cp-course-payment-history-head small {
            display: block;
          }

          .cp-course-payment-history-head strong {
            color: #1b3f35;
            font-size: 13px;
          }

          .cp-course-payment-history-head small {
            margin-top: 3px;
            color: #7b8f86;
            font-size: 10px;
          }

          .cp-course-payment-history-facts {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 7px;
            margin-top: 11px;
          }

          .cp-course-payment-history-facts span {
            min-width: 0;
            padding: 8px;
            border-radius: 10px;
            background: white;
          }

          .cp-course-payment-history-facts small,
          .cp-course-payment-history-facts strong {
            display: block;
          }

          .cp-course-payment-history-facts small {
            color: #85978f;
            font-size: 9px;
            font-weight: 800;
            text-transform: uppercase;
          }

          .cp-course-payment-history-facts strong {
            margin-top: 2px;
            color: #334155;
            font-size: 11px;
            overflow-wrap: anywhere;
          }

          .cp-course-payment-history-note {
            margin: 9px 0 0;
            color: #64748b;
            font-size: 11px;
            line-height: 1.5;
          }

          .cp-course-payment-admin-message {
            margin-top: 10px;
            border: 1px solid #fed7aa;
            background: #fff7ed;
            color: #9a3412;
          }

          .cp-course-payment-admin-message span,
          .cp-course-payment-admin-message strong {
            display: block;
          }

          .cp-course-payment-admin-message span {
            font-size: 11px;
          }

          .cp-course-payment-admin-message strong {
            margin-bottom: 2px;
          }

          .cp-course-enrollment-instructor {
            display: flex;
            align-items: center;
            gap: 11px;
          }

          .cp-course-enrollment-instructor img,
          .cp-course-enrollment-instructor > span:first-child {
            width: 48px;
            height: 48px;
            min-width: 48px;
            border-radius: 50%;
          }

          .cp-course-enrollment-instructor img {
            object-fit: cover;
          }

          .cp-course-enrollment-instructor > span:first-child {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #dceadf;
            color: #235347;
          }

          .cp-course-enrollment-instructor strong,
          .cp-course-enrollment-instructor small {
            display: block;
          }

          .cp-course-enrollment-instructor strong {
            color: #1b3f35;
          }

          .cp-course-enrollment-instructor small {
            margin-top: 3px;
            color: #6b7f76;
          }

          .cp-course-form-response {
            display: grid;
            gap: 8px;
          }

          .cp-course-form-response > div {
            display: grid;
            gap: 3px;
            padding-bottom: 8px;
            border-bottom: 1px dashed #dce7e0;
          }

          .cp-course-form-response > div:last-child {
            border-bottom: 0;
            padding-bottom: 0;
          }

          .cp-course-form-response small {
            color: #7b8f86;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
          }

          .cp-course-form-response strong {
            color: #334155;
            font-size: 12px;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
          }

          .cp-course-enrollment-empty-action {
            display: flex;
            justify-content: center;
            margin-top: 18px;
          }

          .cp-spin {
            animation: cpCourseSpin .8s linear infinite;
          }

          @keyframes cpCourseSpin {
            to { transform: rotate(360deg); }
          }

          @media (max-width: 980px) {
            .cp-course-enrollment-hero,
            .cp-course-enrollment-detail-grid {
              grid-template-columns: minmax(0, 1fr);
            }

            .cp-course-enrollment-thumbnail {
              min-height: 220px;
            }

            .cp-course-payment-history-facts {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 680px) {
            .cp-course-enrollment-hero,
            .cp-course-enrollment-panel {
              padding: 16px;
              border-radius: 18px;
            }

            .cp-course-enrollment-details-values,
            .cp-course-payment-method-grid,
            .cp-course-payment-data-grid,
            .cp-course-payment-form-grid {
              grid-template-columns: minmax(0, 1fr);
            }

            .cp-course-payment-field.full {
              grid-column: auto;
            }

            .cp-course-payment-history-item {
              grid-template-columns: minmax(0, 1fr);
            }

            .cp-course-payment-history-facts {
              grid-template-columns: minmax(0, 1fr);
            }

            .cp-course-enrollment-detail-toolbar-actions,
            .cp-course-enrollment-detail-toolbar-actions > *,
            .cp-course-enrollment-status-panel > .cp-btn {
              width: 100%;
            }
          }
        `}</style>

        <AnimIn>
          <div className="cp-course-enrollment-detail-toolbar">
            <button className="cp-btn cp-btn-light" type="button" onClick={goBack}>
              <ArrowLeft size={15} />
              My Courses
            </button>

            <div className="cp-course-enrollment-detail-toolbar-actions">
              <button
                className="cp-btn cp-btn-light"
                type="button"
                disabled={refreshing}
                onClick={() => loadEnrollment({ showRefresh: true })}
              >
                <RefreshCw size={15} />
                {refreshing ? "Refreshing..." : "Refresh"}
              </button>

              <button className="cp-btn cp-btn-light" type="button" onClick={openCourse}>
                Course Details
                <ExternalLink size={15} />
              </button>
            </div>
          </div>
        </AnimIn>

        <InlineMessage type="success">{successMessage}</InlineMessage>
        <InlineMessage type="error">{pageError}</InlineMessage>

        <AnimIn delay={0.04}>
          <section className="cp-course-enrollment-hero">
            <div className="cp-course-enrollment-hero-copy">
              <span className="cp-section-label">Course Enrollment</span>

              <h1>{course.name || "Course"}</h1>

              <p>
                {cleanText(course.description) ||
                  "Track payment verification and protected learning access for this Course."}
              </p>

              <div className="cp-course-enrollment-hero-meta">
                <span>
                  <Hash size={13} />
                  {course.code || `Enrollment #${enrollment.id}`}
                </span>

                <span>
                  <Clock3 size={13} />
                  {formatDuration(course)}
                </span>

                <span>
                  <Layers3 size={13} />
                  {Number(course.module_count || 0)} Modules
                </span>

                <span>
                  <BookOpen size={13} />
                  {Number(course.topic_count || 0)} Topics
                </span>
              </div>
            </div>

            <div className="cp-course-enrollment-thumbnail">
              {course.thumbnail_url ? (
                <img src={course.thumbnail_url} alt={`${course.name || "Course"} thumbnail`} />
              ) : (
                <GraduationCap size={72} strokeWidth={1.25} />
              )}
            </div>
          </section>
        </AnimIn>

        <AnimIn delay={0.07}>
          <section
            className="cp-course-enrollment-status-panel"
            style={{
              "--status-color": statusMeta.color,
              "--status-bg": statusMeta.background,
              "--status-border": statusMeta.border,
            }}
          >
            <div className="cp-course-enrollment-status-copy">
              <span>
                <StatusIcon size={20} />
              </span>

              <div>
                <h2>{statusMeta.label}</h2>
                <p>{statusMeta.message}</p>
              </div>
            </div>

            {hasAccess ? (
              <button className="cp-btn cp-btn-solid" type="button" onClick={openLearning}>
                <BookOpen size={16} />
                Continue Learning
                <ArrowRight size={15} />
              </button>
            ) : null}
          </section>
        </AnimIn>

        <div className="cp-course-enrollment-detail-grid">
          <div className="cp-course-enrollment-detail-main">
            <AnimIn delay={0.1}>
              <section className="cp-course-enrollment-panel">
                <div className="cp-course-enrollment-panel-head">
                  <div>
                    <h2>Enrollment Overview</h2>
                    <p>Your current enrollment, payment and access information.</p>
                  </div>

                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    <StatusBadge value={status} />
                    <StatusBadge value={paymentStatus} type="payment" />
                  </div>
                </div>

                <div className="cp-course-enrollment-details-values">
                  <DetailValue
                    icon={IndianRupee}
                    label="Course Price"
                    value={formatMoney(
                      enrollment.course_price_snapshot ?? course.price,
                      enrollment.currency_snapshot ?? course.currency,
                    )}
                  />

                  <DetailValue
                    icon={CalendarDays}
                    label="Enrolled On"
                    value={formatDateTime(enrollment.enrolled_at)}
                  />

                  <DetailValue
                    icon={BadgeCheck}
                    label="Approved On"
                    value={formatDateTime(enrollment.approved_at)}
                  />

                  <DetailValue
                    icon={ShieldCheck}
                    label="Access Granted"
                    value={formatDateTime(enrollment.access_granted_at)}
                  />

                  <DetailValue
                    icon={LockKeyhole}
                    label="Access Revoked"
                    value={formatDateTime(enrollment.access_revoked_at)}
                  />

                  <DetailValue
                    icon={RefreshCw}
                    label="Last Updated"
                    value={formatDateTime(enrollment.updated_at)}
                  />
                </div>

                {enrollment.rejection_reason || enrollment.admin_remarks ? (
                  <div
                    className="cp-course-payment-admin-message"
                    style={{ marginTop: 14 }}
                  >
                    <AlertCircle size={16} />
                    <span>
                      <strong>Admin message</strong>
                      {enrollment.rejection_reason || enrollment.admin_remarks}
                    </span>
                  </div>
                ) : null}
              </section>
            </AnimIn>

            {canSubmitPayment ? (
              <AnimIn delay={0.13}>
                <section className="cp-course-enrollment-panel">
                  <div className="cp-course-enrollment-panel-head">
                    <div>
                      <h2>
                        {paymentStatus === "resubmission_required" ||
                        paymentStatus === "rejected"
                          ? "Submit New Payment Proof"
                          : "Submit Payment Proof"}
                      </h2>

                      <p>
                        Pay the exact Course amount using one of the assigned payment methods,
                        then provide a transaction reference or proof file.
                      </p>
                    </div>
                  </div>

                  {!paymentMethods.length ? (
                    <InlineMessage type="error">
                      No active payment method is currently assigned to this Course. Contact SSP
                      Live before making a payment.
                    </InlineMessage>
                  ) : (
                    <form className="cp-course-payment-form" onSubmit={submitPayment}>
                      <div className="cp-course-payment-amount">
                        <span>Exact amount to pay</span>
                        <strong>
                          {formatMoney(
                            enrollment.course_price_snapshot ?? course.price,
                            enrollment.currency_snapshot ?? course.currency,
                          )}
                        </strong>
                      </div>

                      <div className="cp-course-payment-field">
                        <span>Select Payment Method *</span>

                        <div className="cp-course-payment-method-grid">
                          {paymentMethods.map((mapping) => (
                            <PaymentMethodCard
                              key={mapping.id}
                              mapping={mapping}
                              selected={
                                String(form.course_payment_method) === String(mapping.id)
                              }
                              onSelect={(value) =>
                                updateForm("course_payment_method", value)
                              }
                            />
                          ))}
                        </div>

                        <FormFieldError value={fieldErrors.course_payment_method} />
                      </div>

                      <PaymentMethodInstructions mapping={selectedPaymentMethod} />

                      <div className="cp-course-payment-form-grid">
                        <label className="cp-course-payment-field">
                          <span>Transaction Reference</span>
                          <input
                            className="cp-input"
                            type="text"
                            value={form.transaction_reference}
                            onChange={(event) =>
                              updateForm("transaction_reference", event.target.value)
                            }
                            placeholder="UPI reference, bank UTR or receipt number"
                            maxLength={150}
                          />
                          <FormFieldError value={fieldErrors.transaction_reference} />
                        </label>

                        <label className="cp-course-payment-field">
                          <span>Payment Date</span>
                          <input
                            className="cp-input"
                            type="date"
                            value={form.payment_date}
                            max={new Date().toISOString().slice(0, 10)}
                            onChange={(event) =>
                              updateForm("payment_date", event.target.value)
                            }
                          />
                          <FormFieldError value={fieldErrors.payment_date} />
                        </label>

                        <label className="cp-course-payment-field">
                          <span>Sender Bank Name</span>
                          <input
                            className="cp-input"
                            type="text"
                            value={form.sender_bank_name}
                            onChange={(event) =>
                              updateForm("sender_bank_name", event.target.value)
                            }
                            placeholder="Bank or payment application"
                            maxLength={150}
                          />
                          <FormFieldError value={fieldErrors.sender_bank_name} />
                        </label>

                        <label className="cp-course-payment-field">
                          <span>Sender Account Last 4 Digits</span>
                          <input
                            className="cp-input"
                            type="text"
                            inputMode="numeric"
                            value={form.sender_account_last4}
                            onChange={(event) =>
                              updateForm(
                                "sender_account_last4",
                                event.target.value.replace(/\D/g, "").slice(0, 4),
                              )
                            }
                            placeholder="1234"
                            maxLength={4}
                          />
                          <FormFieldError value={fieldErrors.sender_account_last4} />
                        </label>

                        <div className="cp-course-payment-field full">
                          <span>Payment Proof</span>

                          <label className="cp-course-payment-file-box">
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                              onChange={chooseProof}
                            />

                            {form.proof_file?.type === "application/pdf" ? (
                              <FileText size={30} />
                            ) : (
                              <UploadCloud size={30} />
                            )}

                            <strong>
                              {form.proof_file
                                ? "Choose a different file"
                                : "Upload screenshot, receipt or PDF"}
                            </strong>

                            <small>
                              JPG, PNG, WEBP or PDF. Maximum file size is 12 MB.
                            </small>
                          </label>

                          {form.proof_file ? (
                            <div className="cp-course-payment-preview">
                              {proofPreview ? (
                                <img src={proofPreview} alt="Selected payment proof preview" />
                              ) : null}

                              <span>
                                {form.proof_file.type === "application/pdf" ? (
                                  <FileText size={15} />
                                ) : (
                                  <ImageIcon size={15} />
                                )}
                                {form.proof_file.name}
                              </span>
                            </div>
                          ) : null}

                          <FormFieldError value={fieldErrors.proof_file} />
                        </div>

                        <label className="cp-course-payment-field full">
                          <span>Note for Admin</span>
                          <textarea
                            className="cp-input"
                            rows={4}
                            value={form.student_note}
                            onChange={(event) =>
                              updateForm("student_note", event.target.value)
                            }
                            placeholder="Add any payment detail that may help Admin verify it."
                          />
                          <FormFieldError value={fieldErrors.student_note} />
                        </label>
                      </div>

                      <TermsConsentBox consent={paymentConsent} />
                      <FormFieldError value={fieldErrors.terms_condition} />

                      <InlineMessage type="error">{submitError}</InlineMessage>

                      <button
                        className="cp-btn cp-btn-solid"
                        type="submit"
                        disabled={
                          submitting ||
                          !paymentMethods.length ||
                          isTermsSubmitDisabled(paymentConsent)
                        }
                      >
                        {submitting ? (
                          <LoaderCircle className="cp-spin" size={16} />
                        ) : (
                          <Send size={16} />
                        )}

                        {submitting ? "Submitting..." : "Submit Payment Proof"}
                      </button>
                    </form>
                  )}
                </section>
              </AnimIn>
            ) : null}

            {paymentStatus === "under_review" ? (
              <AnimIn delay={0.13}>
                <section className="cp-course-enrollment-panel">
                  <div className="cp-course-enrollment-panel-head">
                    <div>
                      <h2>Verification in Progress</h2>
                      <p>
                        Your latest proof is already under review. Wait for Admin to approve it
                        or request corrected information before submitting another proof.
                      </p>
                    </div>
                    <StatusBadge value="under_review" type="payment" />
                  </div>
                </section>
              </AnimIn>
            ) : null}

            {paymentSubmissions.length ? (
              <AnimIn delay={0.16}>
                <section className="cp-course-enrollment-panel">
                  <div className="cp-course-enrollment-panel-head">
                    <div>
                      <h2>Payment History</h2>
                      <p>
                        Every payment proof submitted for this Course is retained here with its
                        review result.
                      </p>
                    </div>
                    <span className="cp-class-tag">
                      {paymentSubmissions.length} Submission
                      {paymentSubmissions.length === 1 ? "" : "s"}
                    </span>
                  </div>

                  <div className="cp-course-payment-history-list">
                    {paymentSubmissions.map((submission, index) => (
                      <PaymentHistoryItem
                        key={submission.id || index}
                        submission={submission}
                        index={index}
                        onDownload={downloadProof}
                        downloadingId={downloadingId}
                      />
                    ))}
                  </div>
                </section>
              </AnimIn>
            ) : null}
          </div>

          <aside className="cp-course-enrollment-detail-side">
            <AnimIn delay={0.12}>
              <section className="cp-course-enrollment-panel">
                <div className="cp-course-enrollment-panel-head">
                  <div>
                    <h3>Learning Access</h3>
                    <p>Protected content becomes available only after payment approval.</p>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    placeItems: "center",
                    gap: 10,
                    minHeight: 190,
                    padding: 18,
                    border: hasAccess ? "1px solid #a7f3d0" : "1px solid #dce7e0",
                    borderRadius: 17,
                    background: hasAccess ? "#ecfdf5" : "#f8fbf9",
                    textAlign: "center",
                  }}
                >
                  <span
                    style={{
                      width: 54,
                      height: 54,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 17,
                      background: hasAccess ? "#d1fae5" : "#e7f1e8",
                      color: hasAccess ? "#047857" : "#5f786f",
                    }}
                  >
                    {hasAccess ? <ShieldCheck size={26} /> : <LockKeyhole size={26} />}
                  </span>

                  <strong style={{ color: hasAccess ? "#047857" : "#334155" }}>
                    {hasAccess ? "Course Access Active" : "Course Content Locked"}
                  </strong>

                  <p
                    style={{
                      margin: 0,
                      color: "#64748b",
                      fontSize: 12,
                      lineHeight: 1.55,
                    }}
                  >
                    {hasAccess
                      ? "Open your Course to access Modules, Topics and protected resources."
                      : "Admin approval is required before protected learning content can open."}
                  </p>

                  {hasAccess ? (
                    <button
                      className="cp-btn cp-btn-solid"
                      type="button"
                      onClick={openLearning}
                    >
                      <BookOpen size={15} />
                      Start Learning
                    </button>
                  ) : null}
                </div>
              </section>
            </AnimIn>

            <AnimIn delay={0.15}>
              <section className="cp-course-enrollment-panel">
                <div className="cp-course-enrollment-panel-head">
                  <div>
                    <h3>Primary Instructor</h3>
                  </div>
                </div>

                <div className="cp-course-enrollment-instructor">
                  {instructor.photo ? (
                    <img src={instructor.photo} alt={instructor.name} />
                  ) : (
                    <span>
                      <UserRound size={21} />
                    </span>
                  )}

                  <span>
                    <strong>{instructor.name}</strong>
                    <small>{instructor.role}</small>
                  </span>
                </div>
              </section>
            </AnimIn>

            <AnimIn delay={0.18}>
              <section className="cp-course-enrollment-panel">
                <div className="cp-course-enrollment-panel-head">
                  <div>
                    <h3>Student Account</h3>
                    <p>This enrollment belongs to the currently logged-in Student.</p>
                  </div>
                </div>

                <div className="cp-course-enrollment-details-values" style={{ gridTemplateColumns: "1fr" }}>
                  <DetailValue
                    icon={UserRound}
                    label="Student"
                    value={firstValue(
                      currentStudent?.name,
                      `${currentStudent?.first_name || ""} ${
                        currentStudent?.last_name || ""
                      }`.trim(),
                      currentStudent?.username,
                      currentStudent?.email,
                    )}
                  />

                  <DetailValue
                    icon={Phone}
                    label="Phone"
                    value={firstValue(currentStudent?.phone, "Not provided")}
                  />
                </div>
              </section>
            </AnimIn>

            {enrollment.form_response &&
            typeof enrollment.form_response === "object" &&
            Object.keys(enrollment.form_response).length ? (
              <AnimIn delay={0.21}>
                <section className="cp-course-enrollment-panel">
                  <div className="cp-course-enrollment-panel-head">
                    <div>
                      <h3>Enrollment Answers</h3>
                    </div>
                  </div>

                  <div className="cp-course-form-response">
                    {Object.entries(enrollment.form_response).map(([key, value]) => (
                      <div key={key}>
                        <small>{labelize(key)}</small>
                        <strong>
                          {Array.isArray(value)
                            ? value.join(", ")
                            : value && typeof value === "object"
                              ? JSON.stringify(value, null, 2)
                              : String(value || "—")}
                        </strong>
                      </div>
                    ))}
                  </div>
                </section>
              </AnimIn>
            ) : null}

            <AnimIn delay={0.24}>
              <section className="cp-course-enrollment-panel">
                <div className="cp-course-enrollment-panel-head">
                  <div>
                    <h3>Need Help?</h3>
                    <p>
                      Contact SSP Live if a payment remains pending or your access status appears
                      incorrect.
                    </p>
                  </div>
                </div>

                <button className="cp-btn cp-btn-light" type="button" onClick={openCourse}>
                  <GraduationCap size={15} />
                  Open Public Course Page
                </button>
              </section>
            </AnimIn>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default CourseEnrollmentDetailPage;
