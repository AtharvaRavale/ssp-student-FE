import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  AlertCircle,
  Banknote,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Download,
  ExternalLink,
  Filter,
  History,
  Landmark,
  ReceiptText,
  RefreshCw,
  RotateCcw,
  Search,
  WalletCards,
  XCircle,
} from "lucide-react";

import {
  getStoredStudent,
  studentApi,
  studentCourseApi,
} from "../../../api/masterclassApi.js";

import {
  getApiErrorMessage,
} from "../../../utils/apiError.js";

import {
  EmptyBlock,
  InlineMessage,
  LoaderBlock,
} from "./UiBlocks.jsx";

const EMPTY_FILTERS = {
  search: "",
  status: "",
  course: "",
  payment_method_type: "",
  date_from: "",
  date_to: "",
  ordering: "newest",
};

const STATUS_META = {
  pending_review: {
    label: "Pending Review",
    icon: Clock3,
    className: "is-warning",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2,
    className: "is-success",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    className: "is-danger",
  },
  superseded: {
    label: "Superseded",
    icon: RotateCcw,
    className: "is-neutral",
  },
};

const ENROLLMENT_STATUS_LABELS = {
  pending_payment: "Pending Payment",
  payment_under_review: "Payment Under Review",
  active: "Active",
  payment_rejected: "Payment Rejected",
  resubmission_required: "New Proof Required",
  cancelled: "Cancelled",
  access_revoked: "Access Revoked",
};

const PAYMENT_STATUS_LABELS = {
  not_submitted: "Not Submitted",
  under_review: "Under Review",
  approved: "Approved",
  rejected: "Rejected",
  resubmission_required: "New Proof Required",
};

const METHOD_LABELS = {
  upi_qr: "UPI / QR Code",
  bank_transfer: "Bank Transfer",
  payment_link: "Payment Link",
  other: "Other Manual Method",
};

const SNAPSHOT_FIELDS = [
  ["upi_id", "UPI ID"],
  ["payee_name", "Payee name"],
  ["bank_name", "Bank name"],
  ["account_holder_name", "Account holder"],
  ["masked_account_number", "Account number"],
  ["ifsc_code", "IFSC code"],
  ["swift_code", "SWIFT code"],
  ["bank_branch", "Bank branch"],
  ["payment_url", "Payment URL"],
  ["display_instructions", "Payment instructions"],
];

const asArray = (value) =>
  Array.isArray(value) ? value : [];

const formatMoney = (amount, currency = "INR") => {
  const numeric = Number(amount || 0);

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 2,
    }).format(Number.isFinite(numeric) ? numeric : 0);
  } catch (_error) {
    return `${currency || "INR"} ${Number.isFinite(numeric) ? numeric.toFixed(2) : "0.00"}`;
  }
};

const formatDate = (value, fallback = "—") => {
  if (!value) return fallback;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const formatDateTime = (value, fallback = "—") => {
  if (!value) return fallback;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const getBlobFilename = (response, fallback) => {
  const disposition = response?.headers?.["content-disposition"] || "";
  const utfMatch = disposition.match(/filename\*=UTF-8''([^;]+)/i);
  const normalMatch = disposition.match(/filename="?([^";]+)"?/i);
  const raw = utfMatch?.[1] || normalMatch?.[1] || fallback;

  try {
    return decodeURIComponent(raw);
  } catch (_error) {
    return raw;
  }
};

const saveBlob = (response, fallbackName) => {
  const blob = new Blob([response.data], {
    type: response?.headers?.["content-type"] || "application/octet-stream",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = getBlobFilename(response, fallbackName);
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
};

function StatusBadge({ status }) {
  const meta = STATUS_META[status] || {
    label: String(status || "Unknown").replaceAll("_", " "),
    icon: AlertCircle,
    className: "is-neutral",
  };
  const Icon = meta.icon;

  return (
    <span className={`ph-status ${meta.className}`}>
      <Icon size={14} strokeWidth={2.3} />
      {meta.label}
    </span>
  );
}

function SummaryCard({ icon: Icon, label, value, note, tone = "default" }) {
  return (
    <motion.article
      className={`ph-summary-card is-${tone}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <span className="ph-summary-icon">
        <Icon size={21} strokeWidth={2.1} />
      </span>
      <span>
        <small>{label}</small>
        <strong>{value}</strong>
        {note ? <em>{note}</em> : null}
      </span>
    </motion.article>
  );
}

function DetailItem({ label, value, full = false }) {
  return (
    <div className={`ph-detail-item ${full ? "is-full" : ""}`}>
      <span>{label}</span>
      <strong>{value || "—"}</strong>
    </div>
  );
}

function PaymentCard({
  payment,
  expanded,
  onToggle,
  onDownload,
  downloading,
  onOpenEnrollment,
}) {
  const snapshot = payment.payment_method_snapshot || {};
  const snapshotEntries = SNAPSHOT_FIELDS.filter(
    ([key]) => snapshot[key] !== undefined && snapshot[key] !== null && snapshot[key] !== "",
  );

  return (
    <motion.article
      className="ph-payment-card"
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        type="button"
        className="ph-payment-card-main"
        onClick={onToggle}
        aria-expanded={expanded}
      >
        <span className="ph-course-visual">
          {payment.course_thumbnail_url ? (
            <img
              src={payment.course_thumbnail_url}
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <ReceiptText size={24} />
          )}
        </span>

        <span className="ph-course-copy">
          <span className="ph-card-topline">
            <strong>{payment.course_name || "Course payment"}</strong>
            <StatusBadge status={payment.status} />
          </span>
          <small>
            {payment.course_code ? `${payment.course_code} • ` : ""}
            Submission #{payment.id}
          </small>
          <span className="ph-card-meta">
            <span>
              <WalletCards size={14} />
              {payment.payment_method_title || METHOD_LABELS[payment.payment_method_type] || "Payment method"}
            </span>
            <span>
              <CalendarDays size={14} />
              Submitted {formatDate(payment.created_at)}
            </span>
          </span>
        </span>

        <span className="ph-payment-amount">
          <strong>{formatMoney(payment.amount, payment.currency)}</strong>
          <small>{payment.transaction_reference || "No reference entered"}</small>
        </span>

        <ChevronDown
          className={`ph-expand-icon ${expanded ? "is-open" : ""}`}
          size={20}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            className="ph-payment-detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="ph-detail-grid">
              <DetailItem
                label="Payment method"
                value={payment.payment_method_title || METHOD_LABELS[payment.payment_method_type]}
              />
              <DetailItem
                label="Method type"
                value={METHOD_LABELS[payment.payment_method_type] || payment.payment_method_type}
              />
              <DetailItem
                label="Transaction reference"
                value={payment.transaction_reference}
              />
              <DetailItem
                label="Payment date"
                value={formatDate(payment.payment_date)}
              />
              <DetailItem
                label="Sender bank"
                value={payment.sender_bank_name}
              />
              <DetailItem
                label="Sender account"
                value={payment.sender_account_last4 ? `•••• ${payment.sender_account_last4}` : "—"}
              />
              <DetailItem
                label="Enrollment status"
                value={ENROLLMENT_STATUS_LABELS[payment.enrollment_status] || payment.enrollment_status}
              />
              <DetailItem
                label="Enrollment payment status"
                value={PAYMENT_STATUS_LABELS[payment.enrollment_payment_status] || payment.enrollment_payment_status}
              />
              <DetailItem
                label="Reviewed by"
                value={payment.reviewed_by_name || "Not reviewed yet"}
              />
              <DetailItem
                label="Reviewed at"
                value={formatDateTime(payment.reviewed_at)}
              />
              <DetailItem
                label="Course access"
                value={payment.has_content_access ? "Granted" : "Not granted"}
              />
              <DetailItem
                label="Access granted at"
                value={formatDateTime(payment.access_granted_at)}
              />
            </div>

            {snapshotEntries.length ? (
              <section className="ph-snapshot-section">
                <h4>
                  <Landmark size={17} />
                  Payment destination used
                </h4>
                <div className="ph-detail-grid">
                  {snapshotEntries.map(([key, label]) => (
                    <DetailItem
                      key={key}
                      label={label}
                      value={snapshot[key]}
                      full={["payment_url", "display_instructions"].includes(key)}
                    />
                  ))}
                </div>
              </section>
            ) : null}

            {payment.student_note || payment.admin_remarks || payment.rejection_reason || payment.enrollment_admin_remarks ? (
              <section className="ph-message-grid">
                {payment.student_note ? (
                  <div>
                    <span>Student note</span>
                    <p>{payment.student_note}</p>
                  </div>
                ) : null}
                {payment.admin_remarks ? (
                  <div className="is-admin">
                    <span>Admin review remarks</span>
                    <p>{payment.admin_remarks}</p>
                  </div>
                ) : null}
                {payment.rejection_reason ? (
                  <div className="is-danger">
                    <span>Rejection reason</span>
                    <p>{payment.rejection_reason}</p>
                  </div>
                ) : null}
                {payment.enrollment_admin_remarks && payment.enrollment_admin_remarks !== payment.admin_remarks ? (
                  <div>
                    <span>Enrollment remarks</span>
                    <p>{payment.enrollment_admin_remarks}</p>
                  </div>
                ) : null}
              </section>
            ) : null}

            <div className="ph-payment-actions">
              {payment.has_proof ? (
                <button
                  type="button"
                  className="ph-button is-secondary"
                  onClick={() => onDownload(payment)}
                  disabled={downloading}
                >
                  {downloading ? <RefreshCw className="is-spinning" size={17} /> : <Download size={17} />}
                  {downloading ? "Downloading..." : "Download proof"}
                </button>
              ) : null}

              <button
                type="button"
                className="ph-button is-secondary"
                onClick={() => onOpenEnrollment(payment.enrollment_id)}
              >
                <ExternalLink size={17} />
                View enrollment
              </button>

              {payment.can_resubmit ? (
                <button
                  type="button"
                  className="ph-button is-primary"
                  onClick={() => onOpenEnrollment(payment.enrollment_id)}
                >
                  <RotateCcw size={17} />
                  Submit new proof
                </button>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}

export function PaymentHistoryPage({ setPage }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(EMPTY_FILTERS);
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({});
  const [filterOptions, setFilterOptions] = useState({});
  const [page, setPageNumber] = useState(1);
  const [count, setCount] = useState(0);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedIds, setExpandedIds] = useState(() => new Set());
  const [downloadingId, setDownloadingId] = useState(null);

  const [student] = useState(() => getStoredStudent());

  const navigateTo = useCallback(
    (pageName, fallbackPath) => {
      if (typeof setPage === "function") {
        setPage(pageName);
        return;
      }
      window.location.assign(fallbackPath);
    },
    [setPage],
  );

  const loadPayments = useCallback(async () => {
    if (!student) {
      navigateTo("login", "/login");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data } = await studentApi.paymentHistory({
        ...appliedFilters,
        page,
        page_size: 10,
      });

      setPayments(asArray(data?.results));
      setSummary(data?.summary || {});
      setFilterOptions(data?.filter_options || {});
      setCount(Number(data?.count || 0));
      setNext(data?.next || null);
      setPrevious(data?.previous || null);
    } catch (requestError) {
      setPayments([]);
      setSummary({});
      setError(
        getApiErrorMessage(
          requestError,
          "Could not load your payment history.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, navigateTo, page, student]);

  useEffect(() => {
    loadPayments();
  }, [loadPayments]);

  const totalPages = Math.max(1, Math.ceil(count / 10));

  const approvedAmountLabel = useMemo(() => {
    const totals = asArray(summary.approved_totals);
    if (!totals.length) return "—";

    return totals
      .map((item) => formatMoney(item.amount, item.currency))
      .join(" + ");
  }, [summary.approved_totals]);

  const submitFilters = (event) => {
    event.preventDefault();
    setPageNumber(1);
    setAppliedFilters({ ...filters });
  };

  const resetFilters = () => {
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
    setPageNumber(1);
  };

  const toggleExpanded = (id) => {
    setExpandedIds((current) => {
      const nextSet = new Set(current);
      if (nextSet.has(id)) nextSet.delete(id);
      else nextSet.add(id);
      return nextSet;
    });
  };

  const downloadProof = async (payment) => {
    setDownloadingId(payment.id);
    setError("");

    try {
      const response = await studentCourseApi.downloadPaymentProof(payment.id);
      saveBlob(response, `payment-proof-${payment.id}`);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Could not download this payment proof.",
        ),
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const openEnrollment = (enrollmentId) => {
    window.location.assign(`/student/my-courses/${encodeURIComponent(String(enrollmentId))}`);
  };

  return (
    <main className="cp-section ph-page">
      <style>{`
        .ph-page {
          min-height: calc(100vh - 150px);
          padding-top: clamp(34px, 6vw, 74px);
          padding-bottom: clamp(56px, 8vw, 96px);
        }

        .ph-shell {
          width: min(1180px, calc(100% - 32px));
          margin: 0 auto;
        }

        .ph-hero {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 28px;
          align-items: end;
          margin-bottom: 28px;
        }

        .ph-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          color: var(--brand-orange);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .11em;
          text-transform: uppercase;
        }

        .ph-hero h1 {
          margin: 0;
          color: var(--text-strong);
          font-size: clamp(32px, 5vw, 56px);
          line-height: 1.04;
          letter-spacing: -.045em;
        }

        .ph-hero p {
          max-width: 760px;
          margin: 14px 0 0;
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.75;
        }

        .ph-refresh {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 44px;
          padding: 0 16px;
          border: 1px solid var(--neutral-border-strong);
          border-radius: 14px;
          background: var(--surface-1);
          color: var(--text-primary);
          font: inherit;
          font-weight: 650;
          cursor: pointer;
          transition: .2s ease;
        }

        .ph-refresh:hover {
          border-color: var(--brand-orange);
          color: var(--brand-orange);
          transform: translateY(-1px);
        }

        .ph-summary-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 20px;
        }

        .ph-summary-card {
          display: flex;
          gap: 12px;
          min-width: 0;
          padding: 17px;
          border: 1px solid var(--neutral-border);
          border-radius: 18px;
          background: var(--surface-1);
          box-shadow: 0 10px 30px rgba(0,0,0,.045);
        }

        .ph-summary-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          flex: 0 0 40px;
          border-radius: 13px;
          background: var(--accent-subtle);
          color: var(--brand-orange);
        }

        .ph-summary-card small,
        .ph-summary-card em {
          display: block;
          color: var(--text-muted);
          font-size: 11px;
          font-style: normal;
        }

        .ph-summary-card strong {
          display: block;
          margin: 3px 0 2px;
          overflow: hidden;
          color: var(--text-strong);
          font-size: 21px;
          line-height: 1.15;
          text-overflow: ellipsis;
        }

        .ph-summary-card.is-success .ph-summary-icon {
          background: var(--success-bg);
          color: #059669;
        }

        .ph-summary-card.is-warning .ph-summary-icon {
          background: var(--warning-bg);
          color: #d97706;
        }

        .ph-summary-card.is-danger .ph-summary-icon {
          background: var(--danger-bg);
          color: #dc2626;
        }

        .ph-filter-card {
          margin-bottom: 20px;
          padding: 18px;
          border: 1px solid var(--neutral-border);
          border-radius: 20px;
          background: var(--surface-1);
        }

        .ph-filter-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
        }

        .ph-filter-head strong {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--text-strong);
        }

        .ph-filter-grid {
          display: grid;
          grid-template-columns: minmax(220px, 1.7fr) repeat(3, minmax(145px, 1fr));
          gap: 10px;
        }

        .ph-field {
          position: relative;
        }

        .ph-field svg {
          position: absolute;
          left: 13px;
          top: 50%;
          z-index: 1;
          color: var(--text-muted);
          transform: translateY(-50%);
          pointer-events: none;
        }

        .ph-field input,
        .ph-field select {
          width: 100%;
          min-height: 45px;
          padding: 0 13px;
          border: 1px solid var(--neutral-border-strong);
          border-radius: 13px;
          outline: none;
          background: var(--surface-2);
          color: var(--text-primary);
          font: inherit;
          font-size: 13px;
          transition: .2s ease;
        }

        .ph-field.has-icon input {
          padding-left: 40px;
        }

        .ph-field input:focus,
        .ph-field select:focus {
          border-color: var(--brand-orange);
          box-shadow: 0 0 0 3px var(--accent-subtle);
        }

        .ph-date-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 10px;
        }

        .ph-filter-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 12px;
        }

        .ph-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 42px;
          padding: 0 15px;
          border: 1px solid transparent;
          border-radius: 13px;
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s ease;
        }

        .ph-button:disabled {
          opacity: .65;
          cursor: wait;
        }

        .ph-button.is-primary {
          background: var(--brand-orange);
          color: #fff;
        }

        .ph-button.is-primary:hover:not(:disabled) {
          background: var(--brand-orange-hover);
          transform: translateY(-1px);
        }

        .ph-button.is-secondary {
          border-color: var(--neutral-border-strong);
          background: var(--surface-1);
          color: var(--text-primary);
        }

        .ph-button.is-secondary:hover:not(:disabled) {
          border-color: var(--brand-orange);
          color: var(--brand-orange);
        }

        .ph-list-head {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin: 0 2px 12px;
          color: var(--text-muted);
          font-size: 12px;
        }

        .ph-list {
          display: grid;
          gap: 12px;
        }

        .ph-payment-card {
          overflow: hidden;
          border: 1px solid var(--neutral-border);
          border-radius: 20px;
          background: var(--surface-1);
          box-shadow: 0 12px 34px rgba(0,0,0,.045);
        }

        .ph-payment-card-main {
          display: grid;
          grid-template-columns: 58px minmax(0, 1fr) minmax(150px, auto) 24px;
          gap: 15px;
          align-items: center;
          width: 100%;
          padding: 17px;
          border: 0;
          background: transparent;
          color: inherit;
          text-align: left;
          cursor: pointer;
        }

        .ph-payment-card-main:hover {
          background: color-mix(in srgb, var(--surface-2) 82%, transparent);
        }

        .ph-course-visual {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          overflow: hidden;
          border-radius: 16px;
          background: var(--accent-subtle);
          color: var(--brand-orange);
        }

        .ph-course-visual img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ph-course-copy,
        .ph-payment-amount {
          min-width: 0;
        }

        .ph-card-topline {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 5px;
        }

        .ph-card-topline > strong {
          overflow: hidden;
          color: var(--text-strong);
          font-size: 15px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ph-course-copy > small,
        .ph-payment-amount small {
          display: block;
          color: var(--text-muted);
          font-size: 11px;
        }

        .ph-card-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 15px;
          margin-top: 8px;
          color: var(--text-muted-strong);
          font-size: 11px;
        }

        .ph-card-meta span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .ph-payment-amount {
          text-align: right;
        }

        .ph-payment-amount strong {
          display: block;
          margin-bottom: 4px;
          color: var(--text-strong);
          font-size: 16px;
        }

        .ph-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          flex: 0 0 auto;
          padding: 5px 8px;
          border: 1px solid var(--neutral-border);
          border-radius: 999px;
          font-size: 10px;
          font-weight: 750;
          white-space: nowrap;
        }

        .ph-status.is-warning {
          border-color: var(--warning-border);
          background: var(--warning-bg);
          color: #b45309;
        }

        .ph-status.is-success {
          border-color: var(--success-border);
          background: var(--success-bg);
          color: #047857;
        }

        .ph-status.is-danger {
          border-color: var(--danger-border);
          background: var(--danger-bg);
          color: #b91c1c;
        }

        .ph-status.is-neutral {
          background: var(--surface-3);
          color: var(--text-muted-strong);
        }

        .ph-expand-icon {
          color: var(--text-muted);
          transition: transform .22s ease;
        }

        .ph-expand-icon.is-open {
          transform: rotate(180deg);
        }

        .ph-payment-detail {
          overflow: hidden;
          border-top: 1px solid var(--neutral-border);
          background: var(--surface-2);
        }

        .ph-detail-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          padding: 17px;
        }

        .ph-detail-item {
          min-width: 0;
          padding: 12px;
          border: 1px solid var(--neutral-border);
          border-radius: 14px;
          background: var(--surface-1);
        }

        .ph-detail-item.is-full {
          grid-column: 1 / -1;
        }

        .ph-detail-item span {
          display: block;
          margin-bottom: 5px;
          color: var(--text-muted);
          font-size: 10px;
          font-weight: 650;
          letter-spacing: .04em;
          text-transform: uppercase;
        }

        .ph-detail-item strong {
          display: block;
          overflow-wrap: anywhere;
          color: var(--text-primary);
          font-size: 12px;
          line-height: 1.55;
        }

        .ph-snapshot-section {
          margin: 0 17px 17px;
          border: 1px solid var(--neutral-border);
          border-radius: 17px;
          background: var(--surface-1);
        }

        .ph-snapshot-section h4 {
          display: flex;
          align-items: center;
          gap: 7px;
          margin: 0;
          padding: 14px 17px 0;
          color: var(--text-strong);
          font-size: 13px;
        }

        .ph-snapshot-section .ph-detail-grid {
          padding-top: 12px;
        }

        .ph-message-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin: 0 17px 17px;
        }

        .ph-message-grid > div {
          padding: 13px;
          border: 1px solid var(--neutral-border);
          border-radius: 14px;
          background: var(--surface-1);
        }

        .ph-message-grid > div.is-admin {
          border-color: var(--warning-border);
          background: var(--warning-bg);
        }

        .ph-message-grid > div.is-danger {
          border-color: var(--danger-border);
          background: var(--danger-bg);
        }

        .ph-message-grid span {
          display: block;
          margin-bottom: 5px;
          color: var(--text-muted);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .04em;
          text-transform: uppercase;
        }

        .ph-message-grid p {
          margin: 0;
          color: var(--text-primary);
          font-size: 12px;
          line-height: 1.6;
        }

        .ph-payment-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 9px;
          padding: 0 17px 17px;
        }

        .ph-pagination {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 22px;
        }

        .ph-pagination span {
          color: var(--text-muted);
          font-size: 12px;
        }

        .is-spinning {
          animation: ph-spin .9s linear infinite;
        }

        @keyframes ph-spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 1050px) {
          .ph-summary-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .ph-filter-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .ph-detail-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 720px) {
          .ph-shell {
            width: min(100% - 22px, 1180px);
          }
          .ph-hero {
            grid-template-columns: 1fr;
            align-items: start;
          }
          .ph-refresh {
            width: max-content;
          }
          .ph-summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .ph-summary-card:last-child {
            grid-column: 1 / -1;
          }
          .ph-filter-grid,
          .ph-date-row,
          .ph-message-grid {
            grid-template-columns: 1fr;
          }
          .ph-filter-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          .ph-payment-card-main {
            grid-template-columns: 48px minmax(0, 1fr) 20px;
            gap: 11px;
            padding: 14px;
          }
          .ph-course-visual {
            width: 48px;
            height: 48px;
            border-radius: 14px;
          }
          .ph-payment-amount {
            grid-column: 2 / 3;
            text-align: left;
          }
          .ph-expand-icon {
            grid-column: 3;
            grid-row: 1 / span 2;
          }
          .ph-card-topline {
            align-items: flex-start;
            flex-direction: column;
          }
          .ph-detail-grid {
            grid-template-columns: 1fr;
          }
          .ph-payment-actions {
            display: grid;
            grid-template-columns: 1fr;
          }
          .ph-button {
            width: 100%;
          }
        }

        @media (max-width: 440px) {
          .ph-summary-grid {
            grid-template-columns: 1fr;
          }
          .ph-summary-card:last-child {
            grid-column: auto;
          }
          .ph-filter-actions {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="ph-shell">
        <header className="ph-hero">
          <div>
            <span className="ph-eyebrow">
              <History size={16} />
              Student account
            </span>
            <h1>Payment History</h1>
            <p>
              Review every course payment submission, proof, transaction reference,
              Admin decision, enrollment state, and access update from one place.
            </p>
          </div>

          <button
            type="button"
            className="ph-refresh"
            onClick={loadPayments}
            disabled={loading}
          >
            <RefreshCw className={loading ? "is-spinning" : ""} size={17} />
            Refresh
          </button>
        </header>

        <section className="ph-summary-grid" aria-label="Payment summary">
          <SummaryCard
            icon={ReceiptText}
            label="Total submissions"
            value={summary.total || 0}
          />
          <SummaryCard
            icon={Clock3}
            label="Pending review"
            value={summary.pending_review || 0}
            tone="warning"
          />
          <SummaryCard
            icon={CheckCircle2}
            label="Approved"
            value={summary.approved || 0}
            tone="success"
          />
          <SummaryCard
            icon={XCircle}
            label="Rejected"
            value={summary.rejected || 0}
            tone="danger"
          />
          <SummaryCard
            icon={CircleDollarSign}
            label="Approved amount"
            value={approvedAmountLabel}
            note="Across all currencies"
          />
        </section>

        <form className="ph-filter-card" onSubmit={submitFilters}>
          <div className="ph-filter-head">
            <strong>
              <Filter size={17} />
              Filter payments
            </strong>
            <span className="ph-list-head">{count} result{count === 1 ? "" : "s"}</span>
          </div>

          <div className="ph-filter-grid">
            <label className="ph-field has-icon">
              <Search size={17} />
              <input
                type="search"
                value={filters.search}
                onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
                placeholder="Course, reference, bank or method"
              />
            </label>

            <label className="ph-field">
              <select
                value={filters.status}
                onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
              >
                <option value="">All review statuses</option>
                {asArray(filterOptions.statuses).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="ph-field">
              <select
                value={filters.course}
                onChange={(event) => setFilters((current) => ({ ...current, course: event.target.value }))}
              >
                <option value="">All courses</option>
                {asArray(filterOptions.courses).map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}{course.code ? ` (${course.code})` : ""}
                  </option>
                ))}
              </select>
            </label>

            <label className="ph-field">
              <select
                value={filters.payment_method_type}
                onChange={(event) => setFilters((current) => ({ ...current, payment_method_type: event.target.value }))}
              >
                <option value="">All payment methods</option>
                {asArray(filterOptions.payment_method_types).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="ph-date-row">
            <label className="ph-field">
              <input
                type="date"
                value={filters.date_from}
                onChange={(event) => setFilters((current) => ({ ...current, date_from: event.target.value }))}
                aria-label="Submitted from date"
              />
            </label>
            <label className="ph-field">
              <input
                type="date"
                value={filters.date_to}
                onChange={(event) => setFilters((current) => ({ ...current, date_to: event.target.value }))}
                aria-label="Submitted to date"
              />
            </label>
            <label className="ph-field">
              <select
                value={filters.ordering}
                onChange={(event) => setFilters((current) => ({ ...current, ordering: event.target.value }))}
                aria-label="Sort payment history"
              >
                <option value="newest">Newest submissions first</option>
                <option value="oldest">Oldest submissions first</option>
                <option value="amount_high">Highest amount first</option>
                <option value="amount_low">Lowest amount first</option>
                <option value="payment_date_newest">Latest payment date first</option>
              </select>
            </label>
          </div>

          <div className="ph-filter-actions">
            <button type="button" className="ph-button is-secondary" onClick={resetFilters}>
              Reset
            </button>
            <button type="submit" className="ph-button is-primary">
              <Search size={16} />
              Apply filters
            </button>
          </div>
        </form>

        {error ? <InlineMessage type="error">{error}</InlineMessage> : null}

        {loading ? (
          <LoaderBlock label="Loading payment history..." />
        ) : payments.length ? (
          <>
            <div className="ph-list-head">
              <span>Showing page {page} of {totalPages}</span>
              <span>Click a payment to view complete details</span>
            </div>

            <section className="ph-list">
              {payments.map((payment) => (
                <PaymentCard
                  key={payment.id}
                  payment={payment}
                  expanded={expandedIds.has(payment.id)}
                  onToggle={() => toggleExpanded(payment.id)}
                  onDownload={downloadProof}
                  downloading={downloadingId === payment.id}
                  onOpenEnrollment={openEnrollment}
                />
              ))}
            </section>

            <nav className="ph-pagination" aria-label="Payment history pagination">
              <button
                type="button"
                className="ph-button is-secondary"
                disabled={!previous || loading}
                onClick={() => setPageNumber((current) => Math.max(1, current - 1))}
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <span>Page {page} of {totalPages}</span>
              <button
                type="button"
                className="ph-button is-secondary"
                disabled={!next || loading}
                onClick={() => setPageNumber((current) => current + 1)}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </nav>
          </>
        ) : (
          <EmptyBlock
            icon={Banknote}
            title="No payment submissions found"
            text="Your payment proofs and their Admin review history will appear here after you submit a course payment."
          />
        )}
      </div>
    </main>
  );
}

export default PaymentHistoryPage;
