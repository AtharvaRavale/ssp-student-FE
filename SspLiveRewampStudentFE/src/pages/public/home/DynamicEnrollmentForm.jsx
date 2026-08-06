// import { useEffect, useMemo, useState } from "react";
// import {
//   getStoredStudent,
//   publicSessionApi,
//   saveStudentAuth,
// } from "../../../api/masterclassApi";
// import TermsConsentBox, {
//   getTermsValidationMessage,
//   isTermsSubmitDisabled,
//   useTermsConsent,
// } from "../../../components/TermsConsentBox";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { FieldValidationError, InlineMessage } from "./UiBlocks.jsx";
// import {
//   asArray,
//   firstValue,
//   getSessionTitle,
// } from "./sessionUtils.js";
// import {
//   getPasswordStrengthIssues,
//   getTodayInputDate,
// } from "./AuthPages.jsx";

// export const normalizeRegistrationFields = (registrationForm = {}) => {
//   const raw = registrationForm?.fields || [];
//   const fields = Array.isArray(raw)
//     ? raw
//     : Object.entries(raw || {}).map(([key, value]) => ({
//         id: key,
//         key,
//         ...value,
//       }));

//   return fields
//     .filter((field) => field?.visible !== false && field?.is_active !== false)
//     .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
// };

// export const getFieldId = (field = {}) =>
//   String(field.id || field.key || field.name || field.label || "");

// export const getFieldInitialValue = (field = {}) => {
//   if (field.default_value !== undefined && field.default_value !== null)
//     return field.default_value;
//   if (field.type === "checkbox") return false;
//   if (field.type === "multi_select") return [];
//   return "";
// };

// export const buildFieldValues = (fields = [], student = null) => {
//   const values = {};

//   fields.forEach((field) => {
//     const fieldId = getFieldId(field);
//     if (!fieldId) return;

//     const label = String(field.label || fieldId).toLowerCase();
//     let value = getFieldInitialValue(field);

//     if (!value && student) {
//       if (
//         label.includes("name") ||
//         ["name", "full_name", "fullname"].includes(fieldId.toLowerCase())
//       ) {
//         value =
//           student.name ||
//           student.full_name ||
//           [student.first_name, student.last_name].filter(Boolean).join(" ");
//       } else if (
//         label.includes("email") ||
//         fieldId.toLowerCase().includes("email")
//       ) {
//         value = student.email || student.username || "";
//       } else if (
//         label.includes("phone") ||
//         label.includes("mobile") ||
//         fieldId.toLowerCase().includes("phone")
//       ) {
//         value = student.phone || student.mobile || "";
//       }
//     }

//     values[fieldId] = value;
//   });

//   return values;
// };

// export const getRoleValue = (values = {}, fields = [], role = "name") => {
//   const checks = {
//     name: ["full_name", "fullname", "name", "student_name"],
//     email: ["email", "email_address", "student_email"],
//     phone: ["phone", "mobile", "mobile_number", "contact", "contact_number"],
//   };

//   for (const field of fields) {
//     const fieldId = getFieldId(field);
//     const id = fieldId.toLowerCase();
//     const label = String(field.label || "").toLowerCase();
//     const type = String(field.type || "").toLowerCase();

//     const matchedById =
//       checks[role].includes(id) || checks[role].some((key) => id.includes(key));
//     const matchedByLabel =
//       role === "name"
//         ? label.includes("name")
//         : role === "email"
//           ? label.includes("email") || type === "email"
//           : label.includes("phone") ||
//             label.includes("mobile") ||
//             label.includes("contact") ||
//             type === "tel";

//     if (
//       (matchedById || matchedByLabel) &&
//       values[fieldId] !== undefined &&
//       values[fieldId] !== null
//     ) {
//       return String(values[fieldId]).trim();
//     }
//   }

//   return "";
// };

// export const fieldOptions = (field = {}) => {
//   const options = Array.isArray(field.options)
//     ? field.options
//     : normalizeTextList(field.options);
//   return options
//     .map((option) => {
//       if (option && typeof option === "object") {
//         return {
//           label: option.label || option.name || option.value,
//           value: option.value || option.id || option.label || option.name,
//         };
//       }
//       return { label: option, value: option };
//     })
//     .filter(
//       (option) => option.label !== undefined && option.value !== undefined,
//     );
// };


// export function DynamicEnrollmentForm({ session, onSuccess, setPage }) {
//   const student = getStoredStudent();
//   const configuredFields = useMemo(
//     () =>
//       normalizeRegistrationFields(
//         session?.registration_form_detail || session?.registration_form,
//       ),
//     [session],
//   );
//   const fields = useMemo(
//     () =>
//       configuredFields.length
//         ? configuredFields
//         : [
//             {
//               id: "full_name",
//               label: "Full Name",
//               type: "text",
//               required: true,
//               placeholder: "Enter full name",
//               order: 1,
//             },
//             {
//               id: "email",
//               label: "Email",
//               type: "email",
//               required: true,
//               placeholder: "Enter email",
//               order: 2,
//             },
//             {
//               id: "phone",
//               label: "Phone",
//               type: "tel",
//               required: false,
//               placeholder: "Enter phone",
//               order: 3,
//             },
//           ],
//     [configuredFields],
//   );

//   const [values, setValues] = useState(() => buildFieldValues(fields, student));
//   const [errors, setErrors] = useState({});
//   const [serverMessage, setServerMessage] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [password, setPassword] = useState("");
//   const termsConsent = useTermsConsent({
//     uiPage: "enrollment_page",
//     flow: "class_enrollment",
//   });

//   useEffect(() => {
//     setValues(buildFieldValues(fields, getStoredStudent()));
//     setErrors({});
//     setServerMessage("");
//     setSuccess(false);
//   }, [fields]);

//   const updateValue = (fieldId, value) => {
//     setValues((prev) => ({ ...prev, [fieldId]: value }));
//     setErrors((prev) => ({ ...prev, [fieldId]: "" }));
//     setServerMessage("");
//   };

//   const validateClient = () => {
//     const nextErrors = {};

//     fields.forEach((field) => {
//       const fieldId = getFieldId(field);
//       if (!fieldId || !field.required) return;

//       const value = values[fieldId];
//       const isEmptyArray = Array.isArray(value) && value.length === 0;
//       const isEmptyCheckbox = field.type === "checkbox" && !value;
//       const isEmptyText =
//         value === undefined || value === null || String(value).trim() === "";
//       if (isEmptyArray || isEmptyCheckbox || isEmptyText)
//         nextErrors[fieldId] = "This field is required.";
//     });

//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   };

//   const applyServerErrors = (error) => {
//     const data = error?.response?.data;
//     if (data?.form_response && typeof data.form_response === "object") {
//       setErrors(data.form_response);
//       return;
//     }
//     if (data && typeof data === "object" && !Array.isArray(data)) {
//       const knownKeys = Object.keys(data).filter((key) =>
//         fields.some((field) => getFieldId(field) === key),
//       );
//       if (knownKeys.length) {
//         setErrors(data);
//         return;
//       }
//     }
//     setServerMessage(getApiErrorMessage(error, "Could not submit enrollment."));
//   };

//   const buildPayload = () => {
//     const currentStudent = getStoredStudent();
//     const fullName = firstValue(
//       getRoleValue(values, fields, "name"),
//       currentStudent?.name,
//       currentStudent?.full_name,
//       [currentStudent?.first_name, currentStudent?.last_name]
//         .filter(Boolean)
//         .join(" "),
//       "",
//     );
//     const email = firstValue(
//       getRoleValue(values, fields, "email"),
//       currentStudent?.email,
//       currentStudent?.username,
//       "",
//     );
//     const phone = firstValue(
//       getRoleValue(values, fields, "phone"),
//       currentStudent?.phone,
//       currentStudent?.mobile,
//       "",
//     );

//     const formResponse = {
//       ...values,
//       full_name: fullName,
//       name: fullName,
//       email,
//       phone,
//       mobile: phone,
//       mobile_number: phone,
//       masterclass_id: session?.id,
//       masterclass_name: getSessionTitle(session),
//       registration_form_id:
//         session?.registration_form_detail?.id ||
//         session?.registration_form ||
//         "",
//       page_name: "class detail page",
//     };

//     const termsPayload = termsConsent.buildPayload();

//     const payload = {
//       name: fullName,
//       email,
//       phone,
//       source: "masterclass_form",
//       consent: true,
//       form_response: formResponse,
//       ...(termsPayload ? { terms_condition: termsPayload } : {}),
//     };

//     if (!currentStudent && password) payload.password = password;
//     return payload;
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     if (!validateClient()) return;

//     const termsError = getTermsValidationMessage(termsConsent);
//     if (termsError) {
//       setServerMessage(termsError);
//       setSuccess(false);
//       return;
//     }

//     setSubmitting(true);
//     setServerMessage("");
//     setSuccess(false);

//     try {
//       const { data } = await publicSessionApi.enroll(
//         session.id,
//         buildPayload(),
//       );
//       setSuccess(true);
//       const msg =
//         data?.detail || data?.message || "Enrollment submitted successfully.";
//       setServerMessage(msg);
//       onSuccess?.(msg);
//       setPassword("");
//     } catch (error) {
//       setSuccess(false);
//       applyServerErrors(error);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const renderField = (field) => {
//     const fieldId = getFieldId(field);
//     const value = values[fieldId] ?? (field.type === "multi_select" ? [] : "");
//     const placeholder = field.placeholder || "";
//     const options = fieldOptions(field);

//     if (field.type === "textarea") {
//       return (
//         <textarea
//           className="cp-input cp-textarea"
//           rows={4}
//           value={value}
//           placeholder={placeholder}
//           onChange={(event) => updateValue(fieldId, event.target.value)}
//         />
//       );
//     }

//     if (field.type === "select") {
//       return (
//         <select
//           className="cp-input"
//           value={value}
//           onChange={(event) => updateValue(fieldId, event.target.value)}
//         >
//           <option value="">Select {field.label || fieldId}</option>
//           {options.map((option) => (
//             <option key={option.value} value={option.value}>
//               {option.label}
//             </option>
//           ))}
//         </select>
//       );
//     }

//     if (field.type === "radio") {
//       return (
//         <div className="cp-radio-list">
//           {options.map((option) => (
//             <label key={option.value}>
//               <input
//                 type="radio"
//                 name={fieldId}
//                 value={option.value}
//                 checked={String(value) === String(option.value)}
//                 onChange={(event) => updateValue(fieldId, event.target.value)}
//               />
//               <span>{option.label}</span>
//             </label>
//           ))}
//         </div>
//       );
//     }

//     if (field.type === "multi_select") {
//       return (
//         <select
//           className="cp-input"
//           multiple
//           value={Array.isArray(value) ? value : []}
//           onChange={(event) =>
//             updateValue(
//               fieldId,
//               Array.from(event.target.selectedOptions).map(
//                 (option) => option.value,
//               ),
//             )
//           }
//         >
//           {options.map((option) => (
//             <option key={option.value} value={option.value}>
//               {option.label}
//             </option>
//           ))}
//         </select>
//       );
//     }

//     if (field.type === "checkbox") {
//       return (
//         <label className="cp-checkbox-line">
//           <input
//             type="checkbox"
//             checked={Boolean(value)}
//             onChange={(event) => updateValue(fieldId, event.target.checked)}
//           />
//           <span>{field.checkbox_label || field.label || fieldId}</span>
//         </label>
//       );
//     }

//     const inputType =
//       field.type === "phone" || field.type === "tel"
//         ? "tel"
//         : field.type === "number"
//           ? "number"
//           : field.type === "date"
//             ? "date"
//             : field.type === "email"
//               ? "email"
//               : "text";

//     return (
//       <input
//         className="cp-input"
//         type={inputType}
//         value={value}
//         placeholder={placeholder}
//         onChange={(event) => updateValue(fieldId, event.target.value)}
//       />
//     );
//   };

//   return (
//     <form className="cp-form cp-dynamic-enroll-form" onSubmit={submit}>
//       <div className="cp-dynamic-form-head">
//         <span className="cp-section-label">Registration Form</span>
//         <h3>
//           {session?.registration_form_detail?.name || "Reserve your seat"}
//         </h3>
//         {!configuredFields.length ? (
//           <p>
//             Default form is shown because this session has no custom form
//             configured.
//           </p>
//         ) : null}
//       </div>

//       {!student ? (
//         <div className="cp-login-hint">
//           Already enrolled?{" "}
//           <button type="button" onClick={() => setPage("login")}>
//             Login
//           </button>{" "}
//           or{" "}
//           <button type="button" onClick={() => setPage("change-password")}>
//             reset password
//           </button>
//           .
//         </div>
//       ) : null}

//       {fields.map((field) => {
//         const fieldId = getFieldId(field);
//         if (!fieldId) return null;
//         return (
//           <label className="cp-field full" key={fieldId}>
//             <span>
//               {field.label || fieldId}
//               {field.required ? <strong> *</strong> : null}
//             </span>
//             {renderField(field)}
//             <FieldValidationError error={errors[fieldId]} />
//           </label>
//         );
//       })}

//       {!student ? (
//         <label className="cp-field full">
//           <span>
//             Set account password <small>(optional)</small>
//           </span>
//           <input
//             className="cp-input"
//             type="password"
//             value={password}
//             placeholder="Create password or use reset later"
//             onChange={(event) => setPassword(event.target.value)}
//           />
//         </label>
//       ) : null}

//       <TermsConsentBox consent={termsConsent} />

//       <InlineMessage type={success ? "success" : "error"}>
//         {serverMessage}
//       </InlineMessage>

//       <button
//         className="cp-btn cp-btn-solid"
//         type="submit"
//         disabled={submitting || isTermsSubmitDisabled(termsConsent)}
//         style={{ width: "100%" }}
//       >
//         {submitting ? "Submitting..." : "Submit Enrollment"}
//       </button>
//     </form>
//   );
// }



import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  getStoredStudent,
  publicSessionApi,
} from "../../../api/masterclassApi";
import TermsConsentBox, {
  getTermsValidationMessage,
  isTermsSubmitDisabled,
  useTermsConsent,
} from "../../../components/TermsConsentBox";
import { getApiErrorMessage } from "../../../utils/apiError";
import { FieldValidationError, InlineMessage } from "./UiBlocks.jsx";
import {
  firstValue,
  getSessionTitle,
  normalizeTextList,
} from "./sessionUtils.js";
import { getPasswordStrengthIssues } from "./AuthPages.jsx";

export const normalizeRegistrationFields = (registrationForm = {}) => {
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
    .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
};

export const getFieldId = (field = {}) =>
  String(field.id || field.key || field.name || field.label || "");

// export const getFieldInitialValue = (field = {}) => {
//   if (field.default_value !== undefined && field.default_value !== null) {
//     return field.default_value;
//   }

//   if (field.type === "checkbox") return false;
//   if (field.type === "multi_select") return [];

//   return "";
// };

export const getFieldInitialValue = (
  field = {},
  allowConfiguredDefault = true,
) => {
  /*
   * Backend-configured default values are allowed only when
   * a logged-in student is opening the form.
   *
   * Guest/public forms must always begin empty.
   */
  if (
    allowConfiguredDefault &&
    field.default_value !== undefined &&
    field.default_value !== null
  ) {
    return field.default_value;
  }

  const type = String(field.type || "text").toLowerCase();

  if (type === "checkbox") return false;
  if (type === "multi_select") return [];

  return "";
};

// export const buildFieldValues = (fields = [], student = null) => {
//   const values = {};

//   fields.forEach((field) => {
//     const fieldId = getFieldId(field);
//     if (!fieldId) return;

//     const label = String(field.label || fieldId).toLowerCase();
//     let value = getFieldInitialValue(field);

//     if (!value && student) {
//       if (
//         label.includes("name") ||
//         ["name", "full_name", "fullname"].includes(fieldId.toLowerCase())
//       ) {
//         value =
//           student.name ||
//           student.full_name ||
//           [student.first_name, student.last_name].filter(Boolean).join(" ");
//       } else if (
//         label.includes("email") ||
//         fieldId.toLowerCase().includes("email")
//       ) {
//         value = student.email || student.username || "";
//       } else if (
//         label.includes("phone") ||
//         label.includes("mobile") ||
//         fieldId.toLowerCase().includes("phone")
//       ) {
//         value = student.phone || student.mobile || "";
//       }
//     }

//     values[fieldId] = value;
//   });

//   return values;
// };


export const buildFieldValues = (
  fields = [],
  student = null,
) => {
  const values = {};
  const hasLoggedInStudent = Boolean(student);

  fields.forEach((field) => {
    const fieldId = getFieldId(field);

    if (!fieldId) return;

    const normalizedFieldId =
      String(fieldId).toLowerCase();

    const label =
      String(field.label || fieldId).toLowerCase();

    /*
     * When there is no logged-in student:
     * - text/email/phone/date fields start empty
     * - checkbox starts false
     * - multi-select starts []
     * - backend default_value is ignored
     */
    let value = getFieldInitialValue(
      field,
      hasLoggedInStudent,
    );

    if (hasLoggedInStudent) {
      const isNameField =
        label.includes("name") ||
        [
          "name",
          "full_name",
          "fullname",
          "student_name",
        ].includes(normalizedFieldId);

      const isEmailField =
        label.includes("email") ||
        normalizedFieldId.includes("email");

      const isPhoneField =
        label.includes("phone") ||
        label.includes("mobile") ||
        label.includes("contact") ||
        normalizedFieldId.includes("phone") ||
        normalizedFieldId.includes("mobile") ||
        normalizedFieldId.includes("contact");

      if (isNameField) {
        const loggedInName =
          student.name ||
          student.full_name ||
          student.display_name ||
          [
            student.first_name,
            student.last_name,
          ]
            .filter(Boolean)
            .join(" ") ||
          "";

        if (loggedInName) {
          value = loggedInName;
        }
      } else if (isEmailField) {
        const loggedInEmail =
          student.email ||
          student.username ||
          "";

        if (loggedInEmail) {
          value = loggedInEmail;
        }
      } else if (isPhoneField) {
        const loggedInPhone =
          student.phone ||
          student.mobile ||
          student.mobile_number ||
          "";

        if (loggedInPhone) {
          value = loggedInPhone;
        }
      }
    }

    values[fieldId] = value;
  });

  return values;
};

export const getRoleValue = (values = {}, fields = [], role = "name") => {
  const checks = {
    name: ["full_name", "fullname", "name", "student_name"],
    email: ["email", "email_address", "student_email"],
    phone: ["phone", "mobile", "mobile_number", "contact", "contact_number"],
  };

  for (const field of fields) {
    const fieldId = getFieldId(field);
    const id = fieldId.toLowerCase();
    const label = String(field.label || "").toLowerCase();
    const type = String(field.type || "").toLowerCase();

    const matchedById =
      checks[role].includes(id) || checks[role].some((key) => id.includes(key));

    const matchedByLabel =
      role === "name"
        ? label.includes("name")
        : role === "email"
          ? label.includes("email") || type === "email"
          : label.includes("phone") ||
            label.includes("mobile") ||
            label.includes("contact") ||
            type === "tel";

    if (
      (matchedById || matchedByLabel) &&
      values[fieldId] !== undefined &&
      values[fieldId] !== null
    ) {
      return String(values[fieldId]).trim();
    }
  }

  return "";
};

export const fieldOptions = (field = {}) => {
  const options = Array.isArray(field.options)
    ? field.options
    : normalizeTextList(field.options);

  return options
    .map((option) => {
      if (option && typeof option === "object") {
        return {
          label: option.label || option.name || option.value,
          value: option.value || option.id || option.label || option.name,
        };
      }

      return { label: option, value: option };
    })
    .filter(
      (option) => option.label !== undefined && option.value !== undefined,
    );
};

const normalizeFieldType = (type = "") => String(type || "text").toLowerCase();

export function DynamicEnrollmentForm({ session, onSuccess, setPage }) {
  const student = getStoredStudent();

  const configuredFields = useMemo(
    () =>
      normalizeRegistrationFields(
        session?.registration_form_detail || session?.registration_form,
      ),
    [session],
  );

  const fields = useMemo(
    () =>
      configuredFields.length
        ? configuredFields
        : [
            {
              id: "full_name",
              label: "Full Name",
              type: "text",
              required: true,
              placeholder: "Enter full name",
              order: 1,
            },
            {
              id: "email",
              label: "Email",
              type: "email",
              required: true,
              placeholder: "Enter email",
              order: 2,
            },
            {
              id: "phone",
              label: "Phone",
              type: "tel",
              required: false,
              placeholder: "Enter phone",
              order: 3,
            },
          ],
    [configuredFields],
  );

  const [values, setValues] = useState(() => buildFieldValues(fields, student));
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState("");

  const termsConsent = useTermsConsent({
    uiPage: "enrollment_page",
    flow: "class_enrollment",
  });

  const passwordIssues = getPasswordStrengthIssues(password);
  const passwordHasValue = Boolean(password);

  // useEffect(() => {
  //   setValues(buildFieldValues(fields, getStoredStudent()));
  //   setErrors({});
  //   setServerMessage("");
  //   setSuccess(false);
  // }, [fields]);

  useEffect(() => {
  setValues(
    buildFieldValues(
      fields,
      student,
    ),
  );

  setPassword("");
  setErrors({});
  setServerMessage("");
  setSuccess(false);
}, [
  fields,
  student?.id,
  student?.email,
  student?.phone,
  student?.mobile,
  student?.first_name,
  student?.last_name,
]);

  const updateValue = (fieldId, value) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
    setErrors((prev) => ({ ...prev, [fieldId]: "" }));
    setServerMessage("");
  };

  const validateClient = () => {
    const nextErrors = {};

    fields.forEach((field) => {
      const fieldId = getFieldId(field);
      if (!fieldId || !field.required) return;

      const type = normalizeFieldType(field.type);
      const value = values[fieldId];

      const isEmptyArray = Array.isArray(value) && value.length === 0;
      const isEmptyCheckbox = type === "checkbox" && !value;
      const isEmptyText =
        value === undefined || value === null || String(value).trim() === "";

      if (isEmptyArray || isEmptyCheckbox || isEmptyText) {
        nextErrors[fieldId] = "This field is required.";
      }
    });

    if (passwordHasValue && passwordIssues.length) {
      nextErrors.password = `Password must include ${passwordIssues.join(", ")}.`;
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

    if (data && typeof data === "object" && !Array.isArray(data)) {
      const knownKeys = Object.keys(data).filter((key) =>
        fields.some((field) => getFieldId(field) === key),
      );

      if (knownKeys.length) {
        setErrors(data);
        return;
      }
    }

    setServerMessage(getApiErrorMessage(error, "Could not submit enrollment."));
  };

  const buildPayload = () => {
    const currentStudent = getStoredStudent();

    const fullName = firstValue(
      getRoleValue(values, fields, "name"),
      currentStudent?.name,
      currentStudent?.full_name,
      [currentStudent?.first_name, currentStudent?.last_name]
        .filter(Boolean)
        .join(" "),
      "",
    );

    const email = firstValue(
      getRoleValue(values, fields, "email"),
      currentStudent?.email,
      currentStudent?.username,
      "",
    );

    const phone = firstValue(
      getRoleValue(values, fields, "phone"),
      currentStudent?.phone,
      currentStudent?.mobile,
      "",
    );

    const formResponse = {
      ...values,
      full_name: fullName,
      name: fullName,
      email,
      phone,
      mobile: phone,
      mobile_number: phone,
      masterclass_id: session?.id,
      masterclass_name: getSessionTitle(session),
      registration_form_id:
        session?.registration_form_detail?.id ||
        session?.registration_form ||
        "",
      page_name: "class detail page",
    };

    const termsPayload = termsConsent.buildPayload();

    const payload = {
      name: fullName,
      email,
      phone,
      source: "masterclass_form",
      consent: true,
      form_response: formResponse,
      ...(termsPayload ? { terms_condition: termsPayload } : {}),
    };

    if (!currentStudent && password) payload.password = password;

    return payload;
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
      const { data } = await publicSessionApi.enroll(
        session.id,
        buildPayload(),
      );

      setSuccess(true);

      const msg =
        data?.detail || data?.message || "Enrollment submitted successfully.";

      setServerMessage(msg);
      onSuccess?.(msg);
      setPassword("");
    } catch (error) {
      setSuccess(false);
      applyServerErrors(error);
    } finally {
      setSubmitting(false);
    }
  };

  const getBrowserFieldName = (fieldId) =>
  `ssp_masterclass_${session?.id || "public"}_${fieldId}`;

  const renderField = (field) => {
    const fieldId = getFieldId(field);
    const type = normalizeFieldType(field.type);
    const value = values[fieldId] ?? (type === "multi_select" ? [] : "");
    const placeholder = field.placeholder || "";
    const options = fieldOptions(field);

    if (type === "textarea") {
      return (
        <textarea
  className="cp-input cp-textarea"
  name={getBrowserFieldName(fieldId)}
  autoComplete="off"
  rows={4}
  value={value}
  placeholder={placeholder}
  onChange={(event) =>
    updateValue(
      fieldId,
      event.target.value,
    )
  }
/>
      );
    }

    if (type === "select") {
      return (
        <select
          className="cp-input"
          value={value}
          onChange={(event) => updateValue(fieldId, event.target.value)}
        >
          <option value="">Select {field.label || fieldId}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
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
            <label key={option.value}>
              <input
                type="radio"
                name={fieldId}
                value={option.value}
                checked={String(value) === String(option.value)}
                onChange={(event) => updateValue(fieldId, event.target.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      );
    }

    if (type === "multi_select") {
      return (
        <>
          <select
            className="cp-input"
            multiple
            value={Array.isArray(value) ? value : []}
            onChange={(event) =>
              updateValue(
                fieldId,
                Array.from(event.target.selectedOptions).map(
                  (option) => option.value,
                ),
              )
            }
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <small className="cp-select-multiple-hint">
            Hold Ctrl / Cmd to select multiple options.
          </small>
        </>
      );
    }

    if (type === "checkbox") {
      return (
        <label className="cp-checkbox-line">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => updateValue(fieldId, event.target.checked)}
          />
          <span>{field.checkbox_label || field.label || fieldId}</span>
        </label>
      );
    }

    const inputType =
      type === "phone" || type === "tel"
        ? "tel"
        : type === "number"
          ? "number"
          : type === "date"
            ? "date"
            : type === "email"
              ? "email"
              : "text";

    return (
      // <input
      //   className="cp-input"
      //   type={inputType}
      //   value={value}
      //   placeholder={placeholder}
      //   onChange={(event) => updateValue(fieldId, event.target.value)}
      // />
      <input
  className="cp-input"
  name={getBrowserFieldName(fieldId)}
  autoComplete="off"
  type={inputType}
  value={value}
  placeholder={placeholder}
  onChange={(event) =>
    updateValue(
      fieldId,
      event.target.value,
    )
  }
/>
    );
  };

  return (
    <motion.form
  className="cp-form cp-dynamic-enroll-form cp-enrollment-card"
  name={`ssp-masterclass-enrollment-${session?.id || "public"}`}
  autoComplete="off"
  onSubmit={submit}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="cp-dynamic-form-head cp-enrollment-intro">
        <span className="cp-section-label">Registration Form</span>
        <h3>{session?.registration_form_detail?.name || "Reserve your seat"}</h3>

        {!configuredFields.length ? (
          <p>
            Default form is shown because this session has no custom form
            configured.
          </p>
        ) : (
          <p>
            Complete the details below to submit your enrollment request for this
            masterclass.
          </p>
        )}
      </div>

      {!student ? (
        <div className="cp-login-hint">
          Already enrolled?{" "}
          <button type="button" onClick={() => setPage("login")}>
            Login
          </button>{" "}
          or{" "}
          <button type="button" onClick={() => setPage("change-password")}>
            reset password
          </button>
          .
        </div>
      ) : null}

      <div className="cp-form-divider" />

      {fields.map((field) => {
        const fieldId = getFieldId(field);
        if (!fieldId) return null;

        return (
          <label className="cp-field cp-field-shell full" key={fieldId}>
            <span>
              {field.label || fieldId}
              {field.required ? <strong className="cp-required-star">*</strong> : null}
            </span>

            {renderField(field)}

            <FieldValidationError error={errors[fieldId]} />
          </label>
        );
      })}

      {!student ? (
        <label className="cp-field cp-field-shell full">
          <span>
            Set account password <small>(optional)</small>
          </span>

          <input
            className="cp-input"
            type="password"
            value={password}
            placeholder="Create password or use reset later"
            onChange={(event) => {
              setPassword(event.target.value);
              setErrors((prev) => ({ ...prev, password: "" }));
            }}
          />

          <div className="cp-password-note">
            <small>
              Optional password creates easier future access to your student
              portal.
            </small>

            {passwordHasValue ? (
              <small
                className={`cp-password-strength ${
                  passwordIssues.length ? "warn" : "strong"
                }`}
              >
                {passwordIssues.length ? "Improve password" : "Strong password"}
              </small>
            ) : null}
          </div>

          <FieldValidationError error={errors.password} />
        </label>
      ) : null}

      <TermsConsentBox consent={termsConsent} />

      <InlineMessage type={success ? "success" : "error"}>
        {serverMessage}
      </InlineMessage>

      <button
        className="cp-btn cp-btn-solid cp-submit-wide"
        type="submit"
        disabled={submitting || isTermsSubmitDisabled(termsConsent)}
      >
        {submitting ? "Submitting..." : "Submit Enrollment"}
      </button>
    </motion.form>
  );
}