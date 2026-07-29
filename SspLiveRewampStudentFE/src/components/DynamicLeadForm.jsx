import { useMemo, useState } from "react";
import { publicSessionApi } from "../api/masterclassApi";
import { getApiErrorMessage } from "../utils/apiError";
import TermsConsentBox, { getTermsValidationMessage, isTermsSubmitDisabled, useTermsConsent } from "./TermsConsentBox";

const normalizeFields = (registrationForm = {}) => {
  const raw = registrationForm?.fields || [];

  const fields = Array.isArray(raw)
    ? raw
    : Object.entries(raw || {}).map(([key, value]) => ({
        id: key,
        key,
        ...value,
      }));

  return fields
    .filter((field) => field?.visible !== false && field?.is_active !== false)
    .sort((a, b) => (a.order || 999) - (b.order || 999));
};

const getFieldId = (field) =>
  field.id || field.key || field.name || field.label || "";

const getInitialValue = (field) => {
  if (field.type === "checkbox") return false;
  if (field.type === "multi_select") return [];
  return "";
};

const getNameValue = (values) =>
  values.full_name ||
  values.name ||
  values.FullName ||
  values["Full Name"] ||
  values.fullName ||
  "";

const getEmailValue = (values) =>
  values.email || values.Email || values.email_address || values["Email"] || "";

const getPhoneValue = (values) =>
  values.phone ||
  values.mobile ||
  values.Mobile ||
  values.mobile_number ||
  values["Mobile Number"] ||
  values.contact ||
  "";

const getDefaultFieldValue = (field, values) => {
  const fieldId = getFieldId(field);
  const label = String(field.label || "").toLowerCase();

  if (fieldId === "full_name" || label.includes("full name")) {
    return getNameValue(values);
  }

  if (fieldId === "email" || label.includes("email")) {
    return getEmailValue(values);
  }

  if (
    fieldId === "phone" ||
    fieldId === "mobile" ||
    fieldId === "mobile_number" ||
    label.includes("mobile") ||
    label.includes("phone")
  ) {
    return getPhoneValue(values);
  }

  return values[fieldId];
};

const buildInitialValues = (fields) => {
  const values = {};

  fields.forEach((field) => {
    const fieldId = getFieldId(field);
    if (!fieldId) return;

    values[fieldId] = field.default_value ?? getInitialValue(field);
  });

  return values;
};

function FieldError({ error }) {
  if (!error) return null;

  return <p className="field-error-text">{error}</p>;
}

export default function DynamicLeadForm({ session, registrationForm }) {
  const fields = useMemo(
    () =>
      normalizeFields(registrationForm || session?.registration_form_detail),
    [registrationForm, session],
  );

  const [values, setValues] = useState(() => buildInitialValues(fields));
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const termsConsent = useTermsConsent({ uiPage: "enrollment_page", flow: "class_enrollment" });

  const updateValue = (fieldId, value) => {
    setValues((prev) => ({
      ...prev,
      [fieldId]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [fieldId]: "",
    }));

    setServerMessage("");
  };

  const validateClient = () => {
    const nextErrors = {};

    fields.forEach((field) => {
      const fieldId = getFieldId(field);
      if (!fieldId) return;

      const value = getDefaultFieldValue(field, values);

      if (field.required) {
        const emptyArray = Array.isArray(value) && value.length === 0;
        const emptyText =
          value === undefined || value === null || String(value).trim() === "";

        if (emptyArray || emptyText) {
          nextErrors[fieldId] = "This field is required.";
        }
      }
    });

    const fullName = getNameValue(values);
    const email = getEmailValue(values);

    if (!fullName.trim()) {
      nextErrors.full_name = nextErrors.full_name || "Full name is required.";
    }

    if (!email.trim()) {
      nextErrors.email = nextErrors.email || "Email is required.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const applyServerErrors = (error) => {
    const data = error?.response?.data;

    if (data?.form_response && typeof data.form_response === "object") {
      setErrors(data.form_response);
      return;
    }

    if (typeof data === "object") {
      setErrors(data);
      return;
    }

    setServerMessage(
      getApiErrorMessage(error, "Could not submit registration."),
    );
  };

  const buildPayload = () => {
    const fullName = getNameValue(values);
    const email = getEmailValue(values);
    const phone = getPhoneValue(values);

    const formResponse = {
      ...values,

      // Required dynamic form keys from backend form schema
      full_name: fullName,
      email,
      phone,

      // Common aliases for future forms
      name: fullName,
      mobile: phone,
      mobile_number: phone,

      // Useful meta
      page_name: "class detail page",
      masterclass_id: session?.id,
      masterclass_name: session?.name,
    };

    const termsPayload = termsConsent.buildPayload();

    return {
      name: fullName,
      email,
      phone,
      source: "masterclass_form",
      consent: true,
      form_response: formResponse,
      ...(termsPayload ? { terms_condition: termsPayload } : {}),
    };
  };

  const submit = async (event) => {
    event.preventDefault();

    if (!validateClient()) return;

    const termsError = getTermsValidationMessage(termsConsent);
    if (termsError) {
      setServerMessage(termsError);
      setSuccess(false);
      return;
    }

    setSubmitting(true);
    setServerMessage("");
    setSuccess(false);

    try {
      const payload = buildPayload();

      await publicSessionApi.enroll(session.id, payload);

      setSuccess(true);
      setServerMessage("Registration submitted successfully.");

      setValues(buildInitialValues(fields));
      setErrors({});
    } catch (error) {
      setSuccess(false);
      applyServerErrors(error);
    } finally {
      setSubmitting(false);
    }
  };

  const renderField = (field) => {
    const fieldId = getFieldId(field);
    const value = values[fieldId] ?? "";
    const label = field.label || fieldId;
    const placeholder = field.placeholder || "";

    if (!fieldId) return null;

    if (field.type === "textarea") {
      return (
        <textarea
          rows={4}
          value={value}
          placeholder={placeholder}
          onChange={(event) => updateValue(fieldId, event.target.value)}
        />
      );
    }

    if (field.type === "select" || field.type === "radio") {
      return (
        <select
          value={value}
          onChange={(event) => updateValue(fieldId, event.target.value)}
        >
          <option value="">Select {label}</option>
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "multi_select") {
      const selectedValues = Array.isArray(value) ? value : [];

      return (
        <select
          multiple
          value={selectedValues}
          onChange={(event) =>
            updateValue(
              fieldId,
              Array.from(event.target.selectedOptions).map(
                (option) => option.value,
              ),
            )
          }
        >
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "checkbox") {
      return (
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => updateValue(fieldId, event.target.checked)}
          />
          <span>{field.checkbox_label || label}</span>
        </label>
      );
    }

    const inputType =
      field.type === "phone" || field.type === "tel"
        ? "tel"
        : field.type === "number"
          ? "number"
          : field.type === "date"
            ? "date"
            : field.type === "email"
              ? "email"
              : "text";

    return (
      <input
        type={inputType}
        value={value}
        placeholder={placeholder}
        onChange={(event) => updateValue(fieldId, event.target.value)}
      />
    );
  };

  if (!fields.length) {
    return (
      <section className="card lead-form-card">
        <span className="accent-label">Registration Form</span>
        <h3>Registration is not configured yet.</h3>
        <p className="muted">Please check again later.</p>
      </section>
    );
  }

  return (
    <section className="card lead-form-card">
      <span className="accent-label">Registration Form</span>

      <h3>Reserve your seat</h3>

      <form onSubmit={submit}>
        {fields.map((field) => {
          const fieldId = getFieldId(field);

          return (
            <label key={fieldId} className="dynamic-form-field">
              <span>
                {field.label || fieldId}
                {field.required ? <strong> *</strong> : null}
              </span>

              {renderField(field)}

              <FieldError error={errors[fieldId]} />
            </label>
          );
        })}

        {errors.full_name &&
        !fields.some((f) => getFieldId(f) === "full_name") ? (
          <FieldError error={errors.full_name} />
        ) : null}

        {errors.email && !fields.some((f) => getFieldId(f) === "email") ? (
          <FieldError error={errors.email} />
        ) : null}

        <TermsConsentBox consent={termsConsent} />

        {serverMessage ? (
          <div className={`form-message ${success ? "success" : "error"}`}>
            {serverMessage}
          </div>
        ) : null}

        <button className="btn btn-primary btn-lg w-100" disabled={submitting || isTermsSubmitDisabled(termsConsent)}>
          {submitting ? "Submitting..." : "Submit Registration"}
        </button>
      </form>
    </section>
  );
}
