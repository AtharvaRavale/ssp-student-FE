import {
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
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BookOpen,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Layers3,
  Link2,
  LockKeyhole,
  QrCode,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  UnlockKeyhole,
  Upload,
  UserRound,
  Users,
  X,
} from "lucide-react";

import {
  getStoredStudent,
  publicCourseApi,
} from "../../../api/masterclassApi";

import TermsConsentBox, {
  getTermsValidationMessage,
  isTermsSubmitDisabled,
  useTermsConsent,
} from "../../../components/TermsConsentBox";

import {
  getApiErrorMessage,
} from "../../../utils/apiError";

import {
  AnimIn,
} from "./animation.jsx";

import {
  buildFieldValues,
  fieldOptions,
  getFieldId,
  getRoleValue,
  normalizeRegistrationFields,
} from "./DynamicEnrollmentForm.jsx";

import {
  FieldValidationError,
  InlineMessage,
  LoaderBlock,
  EmptyBlock,
} from "./UiBlocks.jsx";

import {
  asArray,
  firstValue,
} from "./sessionUtils.js";


const FALLBACK_IDENTITY_FIELDS = [
  {
    id: "full_name",
    label: "Full Name",
    type: "text",
    required: true,
    placeholder: "Enter your full name",
    order: 1,
  },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    required: true,
    placeholder: "Enter your email address",
    order: 2,
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "tel",
    required: false,
    placeholder: "Enter your phone number",
    order: 3,
  },
];

const cleanText = (value = "") =>
  String(value || "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();

const labelize = (value) =>
  String(value || "")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase()) || "—";

const numericValue = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const formatMoney = (value, currency = "INR") => {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return "Price on request";
  }

  if (amount === 0) {
    return "Free";
  }

  const code = String(currency || "INR").toUpperCase();

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (_error) {
    return `${code} ${amount.toLocaleString("en-US", {
      maximumFractionDigits: 2,
    })}`;
  }
};

const formatDuration = (item = {}) => {
  const minimum = numericValue(item.min_duration);
  const maximum = numericValue(item.max_duration);
  const unitValue = String(item.duration_unit || "hour")
    .replaceAll("_", " ")
    .trim();
  const singularUnit = unitValue.endsWith("s")
    ? unitValue.slice(0, -1)
    : unitValue;

  if (!minimum && !maximum) {
    return "Flexible duration";
  }

  const finalValue = maximum || minimum;
  const range =
    minimum && maximum && minimum !== maximum
      ? `${minimum}–${maximum}`
      : String(finalValue);

  return `${range} ${finalValue === 1 ? singularUnit : `${singularUnit}s`}`;
};

const studentName = (student = {}) =>
  firstValue(
    student.name,
    student.full_name,
    student.display_name,
    [student.first_name, student.last_name].filter(Boolean).join(" "),
    student.username,
    student.email,
    "",
  );

const getInstructorPerson = (mapping = {}) =>
  mapping.instructor_detail || mapping.instructor || {};

const getInstructorName = (mapping = {}) => {
  const person = getInstructorPerson(mapping);

  return firstValue(
    person.display_name,
    person.full_name,
    [person.first_name, person.last_name].filter(Boolean).join(" "),
    person.name,
    person.username,
    person.email,
    "SSP Live Instructor",
  );
};

const getInstructorPhoto = (mapping = {}) => {
  const person = getInstructorPerson(mapping);

  return firstValue(
    person.trainer_headshot_url,
    person.photo_url,
    person.photo,
    "",
  );
};

const getPaymentMethod = (mapping = {}) =>
  mapping.payment_method || mapping.payment_method_detail || {};

const getPaymentMethodTitle = (mapping = {}) => {
  const method = getPaymentMethod(mapping);

  return firstValue(
    method.title,
    method.method_type_label,
    labelize(method.method_type),
    "Payment Method",
  );
};

const isFreeCourse = (course = {}) => numericValue(course.price) <= 0;

const getStatusStyle = (status = "") => {
  const normalized = String(status || "").toLowerCase();

  if (["active", "approved", "enrolled"].includes(normalized)) {
    return {
      background: "#ecfdf5",
      color: "#047857",
      border: "#a7f3d0",
    };
  }

  if (
    [
      "payment_under_review",
      "under_review",
      "pending_payment",
      "pending_review",
    ].includes(normalized)
  ) {
    return {
      background: "#fffbeb",
      color: "#b45309",
      border: "#fde68a",
    };
  }

  if (
    [
      "payment_rejected",
      "rejected",
      "access_revoked",
      "cancelled",
    ].includes(normalized)
  ) {
    return {
      background: "#fef2f2",
      color: "#b91c1c",
      border: "#fecaca",
    };
  }

  if (["resubmission_required"].includes(normalized)) {
    return {
      background: "#fff7ed",
      color: "#c2410c",
      border: "#fed7aa",
    };
  }

  return {
    background: "#f8fafc",
    color: "#64748b",
    border: "#e2e8f0",
  };
};

const hasRoleField = (fields = [], role = "name") => {
  const names = {
    name: ["name", "full_name", "fullname", "student_name"],
    email: ["email", "email_address", "student_email"],
    phone: ["phone", "mobile", "mobile_number", "contact", "contact_number"],
  };

  return fields.some((field) => {
    const id = getFieldId(field).toLowerCase();
    const label = String(field.label || "").toLowerCase();
    const type = String(field.type || "").toLowerCase();

    if (names[role].some((name) => id === name || id.includes(name))) {
      return true;
    }

    if (role === "name") return label.includes("name");
    if (role === "email") return label.includes("email") || type === "email";

    return (
      label.includes("phone") ||
      label.includes("mobile") ||
      label.includes("contact") ||
      type === "tel" ||
      type === "phone"
    );
  });
};

const ensureIdentityFields = (configuredFields = []) => {
  const identityFields = FALLBACK_IDENTITY_FIELDS.filter((field) => {
    if (field.id === "full_name") return !hasRoleField(configuredFields, "name");
    if (field.id === "email") return !hasRoleField(configuredFields, "email");
    return !hasRoleField(configuredFields, "phone");
  });

  return [...identityFields, ...configuredFields].map((field, index) => ({
    ...field,
    order: Number(field.order) || index + 1,
  }));
};

const isEmptyValue = (field, value) => {
  const type = String(field.type || "text").toLowerCase();

  if (type === "checkbox") return value !== true;
  if (type === "multi_select") return !Array.isArray(value) || !value.length;

  return value === null || value === undefined || String(value).trim() === "";
};

const validateDynamicFields = (fields = [], values = {}) => {
  const errors = {};

  fields.forEach((field) => {
    const fieldId = getFieldId(field);
    if (!fieldId) return;

    const value = values[fieldId];

    if (field.required && isEmptyValue(field, value)) {
      errors[fieldId] = `${field.label || fieldId} is required.`;
      return;
    }

    const type = String(field.type || "").toLowerCase();

    if (value && type === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(String(value).trim())) {
        errors[fieldId] = "Enter a valid email address.";
      }
    }
  });

  return errors;
};

const todayDateValue = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60 * 1000)
    .toISOString()
    .slice(0, 10);
};

const normalizeServerErrors = (error) => {
  const data = error?.response?.data;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return {
      fieldErrors: {},
      message: getApiErrorMessage(error, "Could not submit the form."),
    };
  }

  const fieldErrors = {};

  Object.entries(data).forEach(([key, value]) => {
    if (["detail", "message", "non_field_errors"].includes(key)) return;

    if (key === "form_response" && value && typeof value === "object") {
      Object.assign(fieldErrors, value);
      return;
    }

    fieldErrors[key] = Array.isArray(value) ? value.join(" ") : String(value);
  });

  const messageValue =
    data.detail || data.message || data.non_field_errors || "";

  return {
    fieldErrors,
    message: Array.isArray(messageValue)
      ? messageValue.join(" ")
      : String(messageValue || getApiErrorMessage(error, "Could not submit the form.")),
    data,
  };
};

const scrollToRef = (ref) => {
  window.setTimeout(() => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 80);
};

function StatusBadge({ value, icon: Icon }) {
  if (!value) return null;

  const style = getStatusStyle(value);

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        width: "fit-content",
        padding: "6px 10px",
        border: `1px solid ${style.border}`,
        borderRadius: 999,
        background: style.background,
        color: style.color,
        fontSize: 11,
        fontWeight: 850,
      }}
    >
      {Icon ? <Icon size={13} /> : null}
      {labelize(value)}
    </span>
  );
}

function DynamicCourseFields({ fields, values, errors, onChange }) {
  const renderField = (field) => {
    const fieldId = getFieldId(field);
    const type = String(field.type || "text").toLowerCase();
    const value = values[fieldId] ?? (type === "multi_select" ? [] : "");
    const options = fieldOptions(field);
    const placeholder = field.placeholder || `Enter ${String(field.label || fieldId).toLowerCase()}`;

    if (type === "textarea") {
      return (
        <textarea
          className="cp-input cp-textarea"
          value={value}
          rows={4}
          placeholder={placeholder}
          onChange={(event) => onChange(fieldId, event.target.value)}
        />
      );
    }

    if (type === "select") {
      return (
        <select
          className="cp-input"
          value={value}
          onChange={(event) => onChange(fieldId, event.target.value)}
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={String(option.value)} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    if (type === "radio") {
      return (
        <div className="cp-radio-list">
          {options.map((option) => (
            <label key={String(option.value)}>
              <input
                type="radio"
                name={fieldId}
                value={option.value}
                checked={String(value) === String(option.value)}
                onChange={() => onChange(fieldId, option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      );
    }

    if (type === "multi_select") {
      const selectedValues = Array.isArray(value) ? value.map(String) : [];

      return (
        <select
          className="cp-input"
          multiple
          value={selectedValues}
          onChange={(event) =>
            onChange(
              fieldId,
              Array.from(event.target.selectedOptions).map((option) => option.value),
            )
          }
          style={{ minHeight: 120 }}
        >
          {options.map((option) => (
            <option key={String(option.value)} value={String(option.value)}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    if (type === "checkbox") {
      return (
        <label className="cp-checkbox-line">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => onChange(fieldId, event.target.checked)}
          />
          <span>{field.checkbox_label || field.placeholder || field.label}</span>
        </label>
      );
    }

    const inputType =
      type === "phone" || type === "tel"
        ? "tel"
        : ["email", "number", "date", "url"].includes(type)
          ? type
          : "text";

    return (
      <input
        className="cp-input"
        type={inputType}
        value={value}
        placeholder={placeholder}
        min={field.min}
        max={field.max}
        step={field.step}
        onChange={(event) => onChange(fieldId, event.target.value)}
      />
    );
  };

  return fields.map((field) => {
    const fieldId = getFieldId(field);
    if (!fieldId) return null;

    const type = String(field.type || "text").toLowerCase();

    return (
      <label
        className={`cp-field ${type === "textarea" || type === "multi_select" ? "full" : ""}`}
        key={fieldId}
      >
        {type !== "checkbox" ? (
          <span>
            {field.label || fieldId}
            {field.required ? <strong> *</strong> : null}
          </span>
        ) : null}

        {renderField(field)}
        <FieldValidationError error={errors[fieldId]} />
      </label>
    );
  });
}

function CourseInterestForm({ course, student, onClose, onSuccess }) {
  const configuredFields = useMemo(
    () => normalizeRegistrationFields(course?.interest_form),
    [course?.interest_form],
  );

  const fields = useMemo(
    () => ensureIdentityFields(configuredFields),
    [configuredFields],
  );

  const [values, setValues] = useState(() => buildFieldValues(fields, student));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const termsConsent = useTermsConsent({
    uiPage: "lead_form",
    flow: "lead_form",
  });

  useEffect(() => {
    setValues(buildFieldValues(fields, student));
    setErrors({});
    setServerMessage("");
    setSuccess(false);
  }, [fields, student]);

  const updateValue = (fieldId, value) => {
    setValues((current) => ({ ...current, [fieldId]: value }));
    setErrors((current) => ({ ...current, [fieldId]: "" }));
    setServerMessage("");
  };

  const submit = async (event) => {
    event.preventDefault();

    const nextErrors = validateDynamicFields(fields, values);
    const name = firstValue(getRoleValue(values, fields, "name"), studentName(student));
    const email = firstValue(
      getRoleValue(values, fields, "email"),
      student?.email,
      student?.username,
    );
    const phone = firstValue(
      getRoleValue(values, fields, "phone"),
      student?.phone,
      student?.mobile,
      "",
    );

    if (!name) nextErrors.full_name = "Full Name is required.";
    if (!email) nextErrors.email = "Email Address is required.";

    const termsError = getTermsValidationMessage(termsConsent);

    if (Object.keys(nextErrors).length || termsError) {
      setErrors(nextErrors);
      setServerMessage(termsError);
      setSuccess(false);
      return;
    }

    setSubmitting(true);
    setErrors({});
    setServerMessage("");
    setSuccess(false);

    try {
      const searchParams = new URLSearchParams(window.location.search);
      const termsPayload = termsConsent.buildPayload();

      const payload = {
        name,
        email,
        phone,
        source: "course_page",
        source_page: window.location.href,
        utm_source: searchParams.get("utm_source") || "",
        consent: true,
        form_response: values,
        ...(termsPayload ? { terms_condition: termsPayload } : {}),
      };

      const { data } = await publicCourseApi.submitInterest(course.id, payload);
      const message = data?.detail || "Course interest submitted successfully.";

      setSuccess(true);
      setServerMessage(message);
      onSuccess?.(data);
    } catch (error) {
      const normalized = normalizeServerErrors(error);
      setErrors(normalized.fieldErrors);
      setServerMessage(normalized.message);
      setSuccess(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="cp-form cp-dynamic-enroll-form" onSubmit={submit}>
      <div className="cp-dynamic-form-head">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
          }}
        >
          <div>
            <span className="cp-section-label">Course Interest</span>
            <h3>{course?.interest_form?.name || "I am interested"}</h3>
            <p>
              Share your details and the SSP Live team can contact you about this Course.
            </p>
          </div>

          <button
            className="cp-btn cp-btn-light"
            type="button"
            onClick={onClose}
            aria-label="Close Course interest form"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <DynamicCourseFields
        fields={fields}
        values={values}
        errors={errors}
        onChange={updateValue}
      />

      <TermsConsentBox consent={termsConsent} />

      <InlineMessage type={success ? "success" : "error"}>
        {serverMessage}
      </InlineMessage>

      <button
        className="cp-btn cp-btn-solid"
        type="submit"
        disabled={submitting || isTermsSubmitDisabled(termsConsent)}
        style={{ width: "100%" }}
      >
        {submitting ? "Submitting..." : "Submit Course Interest"}
        {!submitting ? <Send size={16} /> : null}
      </button>
    </form>
  );
}

function PaymentMethodDetails({ mapping, selected = false, onSelect }) {
  const method = getPaymentMethod(mapping);
  const title = getPaymentMethodTitle(mapping);

  const copy = async (value) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(String(value));
    } catch (_error) {
      // Clipboard access may be unavailable in non-secure development origins.
    }
  };

  return (
    <article
      style={{
        display: "grid",
        gap: 10,
        padding: 14,
        border: selected
          ? "2px solid rgba(35,83,71,.55)"
          : "1px solid rgba(35,83,71,.15)",
        borderRadius: 16,
        background: selected ? "rgba(231,241,232,.78)" : "rgba(255,255,255,.76)",
      }}
    >
      <button
        type="button"
        onClick={() => onSelect?.(mapping.id)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          width: "100%",
          padding: 0,
          border: 0,
          background: "transparent",
          color: "#073F3A",
          textAlign: "left",
          cursor: "pointer",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          {method.method_type === "qr" || method.qr_code_url ? (
            <QrCode size={18} />
          ) : method.method_type === "bank_transfer" || method.bank_name ? (
            <Banknote size={18} />
          ) : method.payment_url ? (
            <Link2 size={18} />
          ) : (
            <CreditCard size={18} />
          )}

          <strong>{title}</strong>
        </span>

        {selected ? <Check size={18} /> : null}
      </button>

      {selected ? (
        <div style={{ display: "grid", gap: 9, color: "#2D7A73", fontSize: 12 }}>
          {method.qr_code_url ? (
            <img
              src={method.qr_code_url}
              alt={`${title} QR code`}
              style={{
                width: "min(230px, 100%)",
                aspectRatio: "1 / 1",
                objectFit: "contain",
                borderRadius: 14,
                border: "1px solid rgba(35,83,71,.15)",
                background: "#ffffff",
                padding: 10,
              }}
            />
          ) : null}

          {[
            ["UPI ID", method.upi_id],
            ["Payee", method.payee_name],
            ["Bank", method.bank_name],
            ["Account Holder", method.account_holder_name],
            ["Account Number", method.account_number],
            ["IFSC", method.ifsc_code],
            ["SWIFT", method.swift_code],
            ["Branch", method.bank_branch],
          ].map(([label, value]) =>
            value ? (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  padding: "7px 9px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,.72)",
                }}
              >
                <span>
                  <small style={{ display: "block", color: "#6F967A" }}>{label}</small>
                  <strong style={{ color: "#073F3A" }}>{value}</strong>
                </span>

                <button
                  type="button"
                  onClick={() => copy(value)}
                  aria-label={`Copy ${label}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 30,
                    height: 30,
                    border: "1px solid rgba(35,83,71,.15)",
                    borderRadius: 9,
                    background: "#ffffff",
                    color: "#235347",
                    cursor: "pointer",
                  }}
                >
                  <Copy size={13} />
                </button>
              </div>
            ) : null,
          )}

          {method.payment_url ? (
            <a
              className="cp-btn cp-btn-light"
              href={method.payment_url}
              target="_blank"
              rel="noreferrer"
            >
              Open Payment Link
              <ExternalLink size={14} />
            </a>
          ) : null}

          {mapping.display_instructions || method.instructions ? (
            <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>
              {mapping.display_instructions || method.instructions}
            </p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function CourseEnrollmentForm({
  course,
  student,
  onClose,
  onSuccess,
  onExistingEnrollment,
}) {
  const configuredFields = useMemo(
    () => normalizeRegistrationFields(course?.enrollment_form),
    [course?.enrollment_form],
  );

  const fields = useMemo(
    () => ensureIdentityFields(configuredFields),
    [configuredFields],
  );

  const paymentMethods = useMemo(
    () => asArray(course?.payment_methods),
    [course?.payment_methods],
  );

  const defaultPaymentMethodId = useMemo(() => {
    const defaultMethod = paymentMethods.find((mapping) => mapping.is_default);
    return defaultMethod?.id || paymentMethods[0]?.id || "";
  }, [paymentMethods]);

  const free = isFreeCourse(course);

  const [values, setValues] = useState(() => buildFieldValues(fields, student));
  const [password, setPassword] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(defaultPaymentMethodId);
  const [transactionReference, setTransactionReference] = useState("");
  const [paymentDate, setPaymentDate] = useState(todayDateValue());
  const [senderBankName, setSenderBankName] = useState("");
  const [senderAccountLast4, setSenderAccountLast4] = useState("");
  const [proofFile, setProofFile] = useState(null);
  const [studentNote, setStudentNote] = useState("");
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const termsConsent = useTermsConsent({
    uiPage: "enrollment_page",
    flow: "class_enrollment",
  });

  useEffect(() => {
    setValues(buildFieldValues(fields, student));
    setSelectedPaymentMethod(defaultPaymentMethodId);
    setErrors({});
    setServerMessage("");
    setSuccess(false);
  }, [fields, student, defaultPaymentMethodId]);

  const updateValue = (fieldId, value) => {
    setValues((current) => ({ ...current, [fieldId]: value }));
    setErrors((current) => ({ ...current, [fieldId]: "" }));
    setServerMessage("");
  };

  const submit = async (event) => {
    event.preventDefault();

    const nextErrors = validateDynamicFields(fields, values);
    const name = firstValue(getRoleValue(values, fields, "name"), studentName(student));
    const email = firstValue(
      getRoleValue(values, fields, "email"),
      student?.email,
      student?.username,
    );
    const phone = firstValue(
      getRoleValue(values, fields, "phone"),
      student?.phone,
      student?.mobile,
      "",
    );

    if (!name) nextErrors.full_name = "Full Name is required.";
    if (!email) nextErrors.email = "Email Address is required.";

    if (!student && password && password.length < 6) {
      nextErrors.password = "Password must contain at least 6 characters.";
    }

    if (!free) {
      if (!selectedPaymentMethod) {
        nextErrors.course_payment_method = "Select the payment method you used.";
      }

      if (!proofFile && !transactionReference.trim()) {
        nextErrors.proof_file =
          "Upload payment proof or provide a transaction reference.";
      }

      if (senderAccountLast4 && !/^\d{4}$/.test(senderAccountLast4)) {
        nextErrors.sender_account_last4 = "Enter exactly the last four digits.";
      }

      if (proofFile && proofFile.size > 12 * 1024 * 1024) {
        nextErrors.proof_file = "Payment proof must not exceed 12 MB.";
      }
    }

    const termsError = getTermsValidationMessage(termsConsent);

    if (Object.keys(nextErrors).length || termsError) {
      setErrors(nextErrors);
      setServerMessage(termsError);
      setSuccess(false);
      return;
    }

    setSubmitting(true);
    setErrors({});
    setServerMessage("");
    setSuccess(false);

    try {
      const searchParams = new URLSearchParams(window.location.search);
      const termsPayload = termsConsent.buildPayload();
      const payload = new FormData();

      payload.append("name", name);
      payload.append("email", email);
      payload.append("phone", phone || "");
      payload.append("consent", "true");
      payload.append("utm_source", searchParams.get("utm_source") || "");
      payload.append("form_response", JSON.stringify(values));

      if (!student && password) payload.append("password", password);
      if (termsPayload) payload.append("terms_condition", JSON.stringify(termsPayload));

      if (!free) {
        payload.append("course_payment_method", String(selectedPaymentMethod));
        payload.append("amount", String(course.price));
        payload.append("transaction_reference", transactionReference.trim());
        if (paymentDate) payload.append("payment_date", paymentDate);
        payload.append("sender_bank_name", senderBankName.trim());
        payload.append("sender_account_last4", senderAccountLast4.trim());
        payload.append("student_note", studentNote.trim());
        if (proofFile) payload.append("proof_file", proofFile);
      }

      const { data } = await publicCourseApi.submitEnrollment(course.id, payload);
      const message = data?.detail || "Course enrollment submitted successfully.";

      setSuccess(true);
      setServerMessage(message);
      setPassword("");
      onSuccess?.(data);
    } catch (error) {
      const normalized = normalizeServerErrors(error);
      setErrors(normalized.fieldErrors);
      setServerMessage(normalized.message);
      setSuccess(false);

      if (normalized.data?.enrollment_id) {
        onExistingEnrollment?.(normalized.data);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="cp-form cp-dynamic-enroll-form" onSubmit={submit}>
      <div className="cp-dynamic-form-head">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
          }}
        >
          <div>
            <span className="cp-section-label">Course Enrollment</span>
            <h3>{course?.enrollment_form?.name || `Enroll in ${course.name}`}</h3>
            <p>
              {free
                ? "Complete the form to activate your free Course access."
                : "Complete the form, make the payment, and submit proof for Admin review."}
            </p>
          </div>

          <button
            className="cp-btn cp-btn-light"
            type="button"
            onClick={onClose}
            aria-label="Close Course enrollment form"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!student ? (
        <div className="cp-login-hint">
          An SSP Live student account will be created for this email. You can set an
          optional password now or use password reset later.
        </div>
      ) : null}

      <DynamicCourseFields
        fields={fields}
        values={values}
        errors={errors}
        onChange={updateValue}
      />

      {!student ? (
        <label className="cp-field full">
          <span>
            Set Account Password <small>(optional)</small>
          </span>

          <input
            className="cp-input"
            type="password"
            value={password}
            minLength={6}
            autoComplete="new-password"
            placeholder="At least 6 characters"
            onChange={(event) => {
              setPassword(event.target.value);
              setErrors((current) => ({ ...current, password: "" }));
            }}
          />

          <FieldValidationError error={errors.password} />
        </label>
      ) : null}

      {!free ? (
        <div className="cp-field full" style={{ display: "grid", gap: 12 }}>
          <span>
            Select Payment Method <strong>*</strong>
          </span>

          {paymentMethods.length ? (
            <div style={{ display: "grid", gap: 10 }}>
              {paymentMethods.map((mapping) => (
                <PaymentMethodDetails
                  key={mapping.id}
                  mapping={mapping}
                  selected={String(selectedPaymentMethod) === String(mapping.id)}
                  onSelect={(value) => {
                    setSelectedPaymentMethod(value);
                    setErrors((current) => ({
                      ...current,
                      course_payment_method: "",
                    }));
                  }}
                />
              ))}
            </div>
          ) : (
            <InlineMessage type="error">
              No active Course payment method is currently available. Please contact
              SSP Live before enrolling.
            </InlineMessage>
          )}

          <FieldValidationError error={errors.course_payment_method} />
        </div>
      ) : null}

      {!free ? (
        <>
          <label className="cp-field">
            <span>Course Amount</span>
            <input
              className="cp-input"
              value={formatMoney(course.price, course.currency)}
              readOnly
            />
          </label>

          <label className="cp-field">
            <span>Payment Date</span>
            <input
              className="cp-input"
              type="date"
              value={paymentDate}
              max={todayDateValue()}
              onChange={(event) => setPaymentDate(event.target.value)}
            />
          </label>

          <label className="cp-field">
            <span>Transaction Reference</span>
            <input
              className="cp-input"
              value={transactionReference}
              placeholder="UTR, transaction ID or reference"
              onChange={(event) => {
                setTransactionReference(event.target.value);
                setErrors((current) => ({ ...current, proof_file: "" }));
              }}
            />
          </label>

          <label className="cp-field">
            <span>Sender Bank Name</span>
            <input
              className="cp-input"
              value={senderBankName}
              placeholder="Optional"
              onChange={(event) => setSenderBankName(event.target.value)}
            />
          </label>

          <label className="cp-field">
            <span>Sender Account Last 4 Digits</span>
            <input
              className="cp-input"
              inputMode="numeric"
              maxLength={4}
              value={senderAccountLast4}
              placeholder="1234"
              onChange={(event) => {
                setSenderAccountLast4(event.target.value.replace(/\D/g, "").slice(0, 4));
                setErrors((current) => ({
                  ...current,
                  sender_account_last4: "",
                }));
              }}
            />
            <FieldValidationError error={errors.sender_account_last4} />
          </label>

          <label className="cp-field">
            <span>
              Payment Proof <small>(JPG, PNG, WEBP or PDF; maximum 12 MB)</small>
            </span>

            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                minHeight: 48,
                padding: "10px 12px",
                border: "1px dashed rgba(35,83,71,.3)",
                borderRadius: 14,
                background: "rgba(231,241,232,.48)",
                cursor: "pointer",
              }}
            >
              <Upload size={17} />
              <span style={{ color: "#235347", fontSize: 12, fontWeight: 800 }}>
                {proofFile?.name || "Choose payment proof"}
              </span>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                onChange={(event) => {
                  setProofFile(event.target.files?.[0] || null);
                  setErrors((current) => ({ ...current, proof_file: "" }));
                }}
                style={{ display: "none" }}
              />
            </span>

            <FieldValidationError error={errors.proof_file} />
          </label>

          <label className="cp-field full">
            <span>Payment Note</span>
            <textarea
              className="cp-input cp-textarea"
              rows={3}
              value={studentNote}
              placeholder="Optional payment note for the Admin"
              onChange={(event) => setStudentNote(event.target.value)}
            />
          </label>
        </>
      ) : null}

      <TermsConsentBox consent={termsConsent} />

      <InlineMessage type={success ? "success" : "error"}>
        {serverMessage}
      </InlineMessage>

      <button
        className="cp-btn cp-btn-solid"
        type="submit"
        disabled={
          submitting ||
          isTermsSubmitDisabled(termsConsent) ||
          (!free && !paymentMethods.length)
        }
        style={{ width: "100%" }}
      >
        {submitting
          ? "Submitting..."
          : free
            ? "Activate Free Course"
            : "Submit Enrollment and Payment Proof"}

        {!submitting ? <ArrowRight size={16} /> : null}
      </button>
    </form>
  );
}

function CurriculumModule({ module, index, hasAccess }) {
  const topics = asArray(module?.topics);

  return (
    <motion.article
      className="cp-module-card"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.2) }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: 11, minWidth: 0 }}>
          {module.logo_svg_url ? (
            <img
              src={module.logo_svg_url}
              alt=""
              style={{
                width: 42,
                height: 42,
                objectFit: "contain",
                borderRadius: 12,
                padding: 5,
                background: "#ffffff",
              }}
            />
          ) : (
            <span
              style={{
                width: 42,
                height: 42,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                background: "rgba(35,83,71,.08)",
                color: "#235347",
              }}
            >
              <Layers3 size={19} />
            </span>
          )}

          <div>
            <small style={{ color: "#6F967A", fontWeight: 850 }}>
              Module {index + 1}
            </small>
            <strong style={{ margin: "2px 0 0" }}>{module.name || "Course Module"}</strong>
          </div>
        </div>

        <span
          style={{
            padding: "5px 9px",
            borderRadius: 999,
            background: "rgba(35,83,71,.07)",
            color: "#235347",
            fontSize: 11,
            fontWeight: 800,
          }}
        >
          {formatDuration(module)}
        </span>
      </div>

      {module.description ? <p>{cleanText(module.description)}</p> : null}

      {topics.length ? (
        <div style={{ display: "grid", gap: 9, marginTop: 12 }}>
          {topics.map((topic, topicIndex) => (
            <div
              key={topic.id || `${module.id}-${topicIndex}`}
              style={{
                display: "grid",
                gridTemplateColumns: "32px minmax(0,1fr) auto",
                gap: 10,
                alignItems: "start",
                padding: 11,
                border: "1px solid rgba(35,83,71,.11)",
                borderRadius: 13,
                background: "rgba(255,255,255,.7)",
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 10,
                  background: "rgba(35,83,71,.08)",
                  color: "#235347",
                  fontSize: 11,
                  fontWeight: 900,
                }}
              >
                {topicIndex + 1}
              </span>

              <div style={{ minWidth: 0 }}>
                <strong style={{ display: "block", margin: 0 }}>
                  {topic.name || "Course Topic"}
                </strong>

                {topic.description ? (
                  <p style={{ margin: "4px 0 0" }}>{cleanText(topic.description)}</p>
                ) : null}

                <small style={{ color: "#6F967A" }}>
                  {formatDuration(topic)}
                  {numericValue(topic.content_count) > 0
                    ? ` · ${topic.content_count} learning item${numericValue(topic.content_count) === 1 ? "" : "s"}`
                    : ""}
                </small>
              </div>

              <span
                title={
                  hasAccess
                    ? "Learning content is available in My Courses"
                    : "Protected content unlocks after payment approval"
                }
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  color: hasAccess ? "#047857" : "#64748b",
                  fontSize: 10,
                  fontWeight: 850,
                  whiteSpace: "nowrap",
                }}
              >
                {hasAccess ? <UnlockKeyhole size={13} /> : <LockKeyhole size={13} />}
                {hasAccess ? "Available" : "Protected"}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="cp-muted-text">Topics will be added to this Module soon.</p>
      )}
    </motion.article>
  );
}

export function CourseDetailPage({
  detailId,
  slugOrId,
  setPage,
  student: studentProp,
}) {
  const navigate = useNavigate();
  const formRef = useRef(null);

  const effectiveDetailId = firstValue(slugOrId, detailId);
  const student = studentProp || getStoredStudent();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeForm, setActiveForm] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [createdEnrollment, setCreatedEnrollment] = useState(null);

  useEffect(() => {
    if (!effectiveDetailId) {
      setCourse(null);
      setLoading(false);
      setError("Course was not specified.");
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError("");
    setActionMessage("");
    setCreatedEnrollment(null);

    publicCourseApi
      .detail(effectiveDetailId)
      .then(({ data }) => {
        if (!active) return;
        setCourse(data || null);
      })
      .catch((requestError) => {
        if (!active) return;
        setCourse(null);
        setError(getApiErrorMessage(requestError, "Could not load Course details."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [effectiveDetailId, student?.id, student?.email]);

  const instructors = useMemo(() => asArray(course?.instructors), [course?.instructors]);
  const curriculum = useMemo(() => asArray(course?.curriculum), [course?.curriculum]);
  const paymentMethods = useMemo(
    () => asArray(course?.payment_methods),
    [course?.payment_methods],
  );

  const currentEnrollmentId = firstValue(
    createdEnrollment?.id,
    course?.enrollment_id,
    "",
  );

  const currentEnrollmentStatus = firstValue(
    createdEnrollment?.status,
    course?.enrollment_status,
    "",
  );

  const currentPaymentStatus = firstValue(
    createdEnrollment?.payment_status,
    course?.payment_status,
    "",
  );

  const hasContentAccess = Boolean(
    createdEnrollment?.has_content_access || course?.has_content_access,
  );

  const openForm = (formName) => {
    setActiveForm(formName);
    setActionMessage("");
    scrollToRef(formRef);
  };

  const closeForm = () => {
    setActiveForm("");
  };

  const openCurrentEnrollment = () => {
    if (!currentEnrollmentId) return;

    navigate(
      hasContentAccess
        ? `/student/my-courses/${currentEnrollmentId}/learning`
        : `/student/my-courses/${currentEnrollmentId}`,
    );
  };

  const enrollAction = () => {
    if (currentEnrollmentId) {
      openCurrentEnrollment();
      return;
    }

    openForm("enrollment");
  };

  const goBack = () => {
    if (typeof setPage === "function") {
      setPage("courses");
    } else {
      navigate("/courses");
    }
  };

  const shareCourse = async () => {
    setShareMessage("");

    const shareUrl =
      typeof window === "undefined"
        ? `/courses/${course?.slug || course?.id || effectiveDetailId}`
        : window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: course?.name || "SSP Live Course",
          text: cleanText(course?.description),
          url: shareUrl,
        });
        setShareMessage("Share sheet opened.");
        return;
      }

      await navigator.clipboard.writeText(shareUrl);
      setShareMessage("Course link copied.");
    } catch (_error) {
      setShareMessage("Copy the page URL from the address bar to share this Course.");
    }
  };

  const onInterestSuccess = (data) => {
    setActionMessage(data?.detail || "Course interest submitted successfully.");
  };

  const onEnrollmentSuccess = (data) => {
    const enrollment = data?.enrollment || null;

    setCreatedEnrollment(enrollment);
    setActionMessage(
      data?.detail ||
        (enrollment?.has_content_access
          ? "Course access is active."
          : "Enrollment received. Course content will unlock after payment approval."),
    );

    setCourse((current) =>
      current
        ? {
            ...current,
            enrollment_id: enrollment?.id || current.enrollment_id,
            enrollment_status: enrollment?.status || current.enrollment_status,
            payment_status: enrollment?.payment_status || current.payment_status,
            has_content_access:
              enrollment?.has_content_access ?? current.has_content_access,
          }
        : current,
    );

    setActiveForm("");
  };

  const onExistingEnrollment = (data) => {
    setCourse((current) =>
      current
        ? {
            ...current,
            enrollment_id: data.enrollment_id,
            enrollment_status: data.status,
            payment_status: data.payment_status,
          }
        : current,
    );
  };

  if (loading) {
    return (
      <main className="cp-section cp-detail-page-wrap">
        <div className="cp-container">
          <LoaderBlock label="Loading Course details..." />
        </div>
      </main>
    );
  }

  if (!course) {
    return (
      <main className="cp-section cp-detail-page-wrap">
        <div className="cp-container">
          <button className="cp-btn cp-btn-light" type="button" onClick={goBack}>
            <ArrowLeft size={16} />
            Back to Courses
          </button>

          <div style={{ marginTop: 18 }}>
            <EmptyBlock
              title="Course not found"
              text={error || "This Course is not publicly available right now."}
            />
          </div>
        </div>
      </main>
    );
  }

  const coursePrice = formatMoney(course.price, course.currency);
  const courseDescription =
    cleanText(course.description) ||
    "A structured SSP Live Course with expert guidance and protected learning resources.";

  return (
    <main className="cp-section cp-detail-page-wrap cp-course-detail-page">
      <div className="cp-container">
        <button
          className="cp-btn cp-btn-light"
          type="button"
          onClick={goBack}
          style={{ marginBottom: 16 }}
        >
          <ArrowLeft size={16} />
          Back to Courses
        </button>

        <AnimIn>
          <section
            className="cp-detail-hero"
            style={{
              position: "relative",
              overflow: "hidden",
              background: course.thumbnail_url
                ? `linear-gradient(90deg,rgba(5,35,28,.94),rgba(35,83,71,.78)),url(${course.thumbnail_url}) center/cover`
                : undefined,
            }}
          >
            <span className="cp-section-label">Structured Course</span>
            <h1 className="cp-section-title">{course.name}</h1>
            <p>{courseDescription}</p>

            <div className="cp-detail-hero-meta">
              <span>{course.code || "SSP Live Course"}</span>
              <span>{coursePrice}</span>
              <span>{formatDuration(course)}</span>
              <span>{course.module_count || 0} Modules</span>
              <span>{course.topic_count || 0} Topics</span>
              <span>{course.instructor_count || 0} Instructors</span>
            </div>
          </section>
        </AnimIn>

        <InlineMessage type="success">{actionMessage}</InlineMessage>
        <InlineMessage type="info">{shareMessage}</InlineMessage>

        <div className="cp-detail-layout">
          <motion.section
            className="cp-detail-main-card is-premium"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              className="cp-share-icon-btn"
              type="button"
              onClick={shareCourse}
              aria-label="Share this Course"
              title="Share this Course"
            >
              <Share2 size={18} />
            </button>

            <span className="cp-class-tag">{course.code || "Course"}</span>
            <p>{courseDescription}</p>

            <div className="cp-detail-stat-grid">
              <div>
                <span>Price</span>
                <strong>{coursePrice}</strong>
              </div>

              <div>
                <span>Duration</span>
                <strong>{formatDuration(course)}</strong>
              </div>

              <div>
                <span>Curriculum</span>
                <strong>
                  {course.module_count || curriculum.length} Modules
                </strong>
              </div>

              <div>
                <span>Topics</span>
                <strong>{course.topic_count || 0}</strong>
              </div>

              <div>
                <span>Enrollment</span>
                <strong>{course.enrollment_open ? "Open" : "Closed"}</strong>
              </div>

              <div>
                <span>Content</span>
                <strong>{hasContentAccess ? "Unlocked" : "Protected"}</strong>
              </div>
            </div>

            {currentEnrollmentId ? (
              <section
                style={{
                  display: "grid",
                  gap: 10,
                  marginTop: 18,
                  padding: 16,
                  border: "1px solid rgba(35,83,71,.16)",
                  borderRadius: 16,
                  background: "rgba(231,241,232,.64)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <strong style={{ color: "#073F3A" }}>Your Course Enrollment</strong>

                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    <StatusBadge value={currentEnrollmentStatus} icon={GraduationCap} />
                    <StatusBadge value={currentPaymentStatus} icon={CreditCard} />
                  </div>
                </div>

                <p style={{ margin: 0 }}>
                  {hasContentAccess
                    ? "Your payment is approved and the protected learning content is available."
                    : "Open the enrollment page to review payment status, Admin remarks, or submit a new proof when requested."}
                </p>

                <button
                  className="cp-btn cp-btn-solid"
                  type="button"
                  onClick={openCurrentEnrollment}
                >
                  {hasContentAccess ? "Start Learning" : "View Enrollment Status"}
                  {hasContentAccess ? <UnlockKeyhole size={16} /> : <ArrowRight size={16} />}
                </button>
              </section>
            ) : null}

            <h3>Course Curriculum</h3>

            {curriculum.length ? (
              <div className="cp-module-list">
                {curriculum.map((module, index) => (
                  <CurriculumModule
                    key={module.id || index}
                    module={module}
                    index={index}
                    hasAccess={hasContentAccess}
                  />
                ))}
              </div>
            ) : (
              <p className="cp-muted-text">
                The public Course curriculum preview will be available soon.
              </p>
            )}

            <h3>Course Instructors</h3>

            {instructors.length ? (
              <div className="cp-trainer-list">
                {instructors.map((mapping, index) => {
                  const person = getInstructorPerson(mapping);
                  const photo = getInstructorPhoto(mapping);
                  const expertise = asArray(person.expertise_tags);

                  return (
                    <article
                      className="cp-trainer-card"
                      key={mapping.id || mapping.instructor || index}
                      style={{ alignItems: "start" }}
                    >
                      {photo ? (
                        <img src={photo} alt={getInstructorName(mapping)} />
                      ) : (
                        <span>
                          <UserRound size={19} />
                        </span>
                      )}

                      <div>
                        <small>
                          {mapping.role_label ||
                            (mapping.is_primary ? "Primary Instructor" : "Instructor")}
                        </small>
                        <strong>{getInstructorName(mapping)}</strong>

                        {person.trainer_bio ? (
                          <p style={{ margin: "5px 0", fontSize: 12 }}>
                            {cleanText(person.trainer_bio)}
                          </p>
                        ) : null}

                        {expertise.length ? (
                          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                            {expertise.slice(0, 6).map((tag) => (
                              <span
                                key={String(tag)}
                                style={{
                                  padding: "3px 7px",
                                  borderRadius: 999,
                                  background: "rgba(35,83,71,.07)",
                                  color: "#235347",
                                  fontSize: 10,
                                  fontWeight: 800,
                                }}
                              >
                                {typeof tag === "object"
                                  ? tag.label || tag.name || tag.value
                                  : tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="cp-muted-text">Instructor information will be added soon.</p>
            )}
          </motion.section>

          <motion.aside
            className="cp-detail-side-card is-premium"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, delay: 0.08 }}
          >
            <span className="cp-section-label">
              {course.enrollment_open ? "Enrollment Open" : "Enrollment Closed"}
            </span>

            <h3 style={{ fontSize: 26, marginBottom: 4 }}>{coursePrice}</h3>
            <p>{formatDuration(course)} of structured learning.</p>

            <div className="cp-detail-action-stack">
              {currentEnrollmentId ? (
                <button
                  className="cp-btn cp-btn-solid"
                  type="button"
                  onClick={openCurrentEnrollment}
                  style={{ width: "100%" }}
                >
                  {hasContentAccess ? "Start Learning" : "View My Enrollment"}
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  className="cp-btn cp-btn-solid"
                  type="button"
                  disabled={!course.enrollment_open}
                  onClick={enrollAction}
                  style={{ width: "100%" }}
                >
                  {isFreeCourse(course) ? "Enroll Free" : "Enroll and Submit Payment"}
                  <GraduationCap size={16} />
                </button>
              )}

              {!currentEnrollmentId ? (
                <button
                  className="cp-btn cp-btn-light"
                  type="button"
                  onClick={() => openForm("interest")}
                  style={{ width: "100%" }}
                >
                  I Am Interested
                  <Sparkles size={16} />
                </button>
              ) : null}
            </div>

            <h3>What You Get</h3>

            <div style={{ display: "grid", gap: 10 }}>
              {[
                [Layers3, `${course.module_count || curriculum.length} structured Modules`],
                [BookOpen, `${course.topic_count || 0} learning Topics`],
                [Users, `${course.instructor_count || instructors.length} Course Instructor${numericValue(course.instructor_count || instructors.length) === 1 ? "" : "s"}`],
                [ShieldCheck, "Protected learning content after approval"],
                [BadgeCheck, "Admin-reviewed payment and access workflow"],
              ].map(([Icon, text]) => (
                <div
                  key={text}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 9,
                    color: "#2D7A73",
                    fontSize: 13,
                  }}
                >
                  <Icon size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {!isFreeCourse(course) ? (
              <>
                <h3>Payment Options</h3>

                {paymentMethods.length ? (
                  <div style={{ display: "grid", gap: 8 }}>
                    {paymentMethods.map((mapping) => {
                      const method = getPaymentMethod(mapping);

                      return (
                        <div
                          key={mapping.id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: 10,
                            border: "1px solid rgba(35,83,71,.12)",
                            borderRadius: 13,
                            background: "rgba(35,83,71,.04)",
                          }}
                        >
                          {method.qr_code_url ? (
                            <QrCode size={16} />
                          ) : method.payment_url ? (
                            <Link2 size={16} />
                          ) : (
                            <Banknote size={16} />
                          )}

                          <span style={{ fontSize: 12, fontWeight: 800 }}>
                            {getPaymentMethodTitle(mapping)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p>Payment methods are currently being configured.</p>
                )}
              </>
            ) : null}

            {course.payment_instructions ? (
              <>
                <h3>Payment Instructions</h3>
                <p style={{ whiteSpace: "pre-wrap" }}>{course.payment_instructions}</p>
              </>
            ) : null}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 16,
                padding: 11,
                borderRadius: 13,
                background: hasContentAccess ? "#ecfdf5" : "rgba(35,83,71,.06)",
                color: hasContentAccess ? "#047857" : "#235347",
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              {hasContentAccess ? <FileCheck2 size={17} /> : <LockKeyhole size={17} />}
              {hasContentAccess
                ? "Protected Course content is unlocked."
                : "Protected content unlocks only after payment approval."}
            </div>
          </motion.aside>
        </div>

        <section className="cp-enroll-form-shell" ref={formRef}>
          {activeForm === "interest" ? (
            <CourseInterestForm
              course={course}
              student={student}
              onClose={closeForm}
              onSuccess={onInterestSuccess}
            />
          ) : null}

          {activeForm === "enrollment" ? (
            <CourseEnrollmentForm
              course={course}
              student={student}
              onClose={closeForm}
              onSuccess={onEnrollmentSuccess}
              onExistingEnrollment={onExistingEnrollment}
            />
          ) : null}
        </section>
      </div>
    </main>
  );
}

export default CourseDetailPage;
