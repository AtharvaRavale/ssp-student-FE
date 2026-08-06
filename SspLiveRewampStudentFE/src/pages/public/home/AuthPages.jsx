// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   authApi,
//   getStoredStudent,
//   saveStudentAuth,
// } from "../../../api/masterclassApi";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { FieldValidationError, InlineMessage } from "./UiBlocks.jsx";

// export function SimpleFormHeader({ label, title }) {
//   return (
//     <div className="cp-form-head">
//       <span className="cp-section-label">{label}</span>
//       <h1>{title}</h1>
//     </div>
//   );
// }

// export function LoginPage({ setPage }) {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   useEffect(() => {
//     if (getStoredStudent()) navigate("/", { replace: true });
//   }, [navigate]);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     try {
//       const { data } = await authApi.login({
//         username: form.email,
//         email: form.email,
//         password: form.password,
//       });

//       const role = data?.user?.role;
//       if (role && !["student", "lead"].includes(role)) {
//         setMessage("This portal is only for student accounts.");
//         return;
//       }

//       saveStudentAuth(data);
//       setSuccess(true);
//       setMessage("Logged in successfully.");
//       navigate("/", { replace: true });
//     } catch (error) {
//       setMessage(
//         getApiErrorMessage(error, "Login failed. Please check your details."),
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="cp-page-wrap">
//       <section className="cp-container cp-auth-shell">
//         <div className="cp-form-card cp-auth-card">
//           <SimpleFormHeader label="Student" title="Login" />
//           <form className="cp-form" onSubmit={submit}>
//             <label className="cp-field full">
//               <span>Email</span>
//               <input
//                 className="cp-input"
//                 type="email"
//                 value={form.email}
//                 onChange={(event) => update("email", event.target.value)}
//                 placeholder="student@example.com"
//                 required
//               />
//             </label>
//             <label className="cp-field full">
//               <span>Password</span>
//               <input
//                 className="cp-input"
//                 type="password"
//                 value={form.password}
//                 onChange={(event) => update("password", event.target.value)}
//                 placeholder="Password"
//                 required
//               />
//             </label>
//             <InlineMessage type={success ? "success" : "error"}>
//               {message}
//             </InlineMessage>
//             <button
//               className="cp-btn cp-btn-solid cp-submit-btn"
//               type="submit"
//               disabled={loading}
//             >
//               {loading ? "Logging in..." : "Login"}
//             </button>
//           </form>
//           <div className="cp-form-links">
//             <button type="button" onClick={() => setPage("register")}>
//               Register
//             </button>
//             <button type="button" onClick={() => setPage("change-password")}>
//               Change password
//             </button>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export const padDatePart = (value) => String(value).padStart(2, "0");

// export const toDateInputValue = (date) =>
//   `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;

// export const getTodayInputDate = () => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   return toDateInputValue(date);
// };

// export const getYesterdayInputDate = () => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   date.setDate(date.getDate() - 1);
//   return toDateInputValue(date);
// };

// export const getPasswordStrengthIssues = (password = "") => {
//   const value = String(password || "");
//   const issues = [];
//   if (value.length < 8) issues.push("minimum 8 characters");
//   if (!/[a-z]/.test(value)) issues.push("one lowercase letter");
//   if (!/[A-Z]/.test(value)) issues.push("one uppercase letter");
//   if (!/\d/.test(value)) issues.push("one number");
//   if (!/[^A-Za-z0-9]/.test(value)) issues.push("one special character");
//   return issues;
// };

// export const getPasswordStrengthLabel = (password = "") => {
//   const passed = 5 - getPasswordStrengthIssues(password).length;
//   if (!password) return "";
//   if (passed >= 5) return "Strong password";
//   if (passed >= 3) return "Medium password";
//   return "Weak password";
// };

// export function RegisterPage({ setPage }) {
//   const navigate = useNavigate();
//   const initialForm = {
//     full_name: "",
//     email: "",
//     phone: "",
//     date_of_birth: "",
//     gender: "",
//     password: "",
//     confirm_password: "",
//   };
//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);
//   const maxBirthDate = getYesterdayInputDate();
//   const passwordIssues = getPasswordStrengthIssues(form.password);
//   const passwordStrength = getPasswordStrengthLabel(form.password);

//   useEffect(() => {
//     if (getStoredStudent()) navigate("/", { replace: true });
//   }, [navigate]);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setErrors((prev) => ({ ...prev, [key]: "" }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const validateClient = () => {
//     const nextErrors = {};
//     const today = getTodayInputDate();

//     if (!form.full_name.trim()) nextErrors.full_name = "Full name is required.";
//     if (!form.email.trim()) nextErrors.email = "Email is required.";

//     if (form.date_of_birth && form.date_of_birth >= today) {
//       nextErrors.date_of_birth = "Birthdate must be before today.";
//     }

//     if (!form.password) {
//       nextErrors.password = "Password is required.";
//     } else if (passwordIssues.length) {
//       nextErrors.password = `Password must include ${passwordIssues.join(", ")}.`;
//     }

//     if (!form.confirm_password) {
//       nextErrors.confirm_password = "Confirm password is required.";
//     } else if (form.password !== form.confirm_password) {
//       nextErrors.confirm_password = "Password and confirm password must match.";
//     }

//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   };

//   const applyServerErrors = (error) => {
//     const data = error?.response?.data;
//     if (data && typeof data === "object" && !Array.isArray(data)) {
//       const fieldErrors = {};
//       [
//         "full_name",
//         "email",
//         "phone",
//         "date_of_birth",
//         "gender",
//         "password",
//         "confirm_password",
//       ].forEach((key) => {
//         if (data[key])
//           fieldErrors[key] = Array.isArray(data[key])
//             ? data[key].join(" ")
//             : String(data[key]);
//       });
//       if (Object.keys(fieldErrors).length) {
//         setErrors(fieldErrors);
//         return;
//       }
//     }
//     setMessage(
//       getApiErrorMessage(
//         error,
//         "Registration failed. Please check your details.",
//       ),
//     );
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setMessage("");
//     setSuccess(false);

//     if (!validateClient()) return;

//     setLoading(true);

//     try {
//       const payload = { ...form };
//       const { data } = await authApi.register(payload);
//       saveStudentAuth(data);
//       setSuccess(true);
//       setMessage(data?.detail || "Account created successfully.");
//       navigate("/", { replace: true });
//     } catch (error) {
//       setSuccess(false);
//       applyServerErrors(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="cp-page-wrap">
//       <section className="cp-container cp-auth-shell">
//         <div className="cp-form-card cp-register-card">
//           <SimpleFormHeader label="Student" title="Student Register" />
//           <form className="cp-form cp-form-grid" onSubmit={submit}>
//             <label className="cp-field">
//               <span>Full name</span>
//               <input
//                 className="cp-input"
//                 type="text"
//                 value={form.full_name}
//                 onChange={(event) => update("full_name", event.target.value)}
//                 placeholder="Enter full name"
//                 required
//               />
//               <FieldValidationError error={errors.full_name} />
//             </label>
//             <label className="cp-field">
//               <span>Email</span>
//               <input
//                 className="cp-input"
//                 type="email"
//                 value={form.email}
//                 onChange={(event) => update("email", event.target.value)}
//                 placeholder="student@example.com"
//                 required
//               />
//               <FieldValidationError error={errors.email} />
//             </label>
//             <label className="cp-field">
//               <span>Phone</span>
//               <input
//                 className="cp-input"
//                 type="tel"
//                 value={form.phone}
//                 onChange={(event) => update("phone", event.target.value)}
//                 placeholder="Mobile number"
//               />
//               <FieldValidationError error={errors.phone} />
//             </label>
//             <label className="cp-field">
//               <span>Date of birth</span>
//               <input
//                 className="cp-input"
//                 type="date"
//                 max={maxBirthDate}
//                 value={form.date_of_birth}
//                 onChange={(event) =>
//                   update("date_of_birth", event.target.value)
//                 }
//               />
//               <FieldValidationError error={errors.date_of_birth} />
//             </label>
//             <label className="cp-field">
//               <span>Gender</span>
//               <select
//                 className="cp-input"
//                 value={form.gender}
//                 onChange={(event) => update("gender", event.target.value)}
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Other</option>
//               </select>
//               <FieldValidationError error={errors.gender} />
//             </label>
//             <label className="cp-field">
//               <span>Password</span>
//               <input
//                 className="cp-input"
//                 type="password"
//                 value={form.password}
//                 onChange={(event) => update("password", event.target.value)}
//                 placeholder="8+ chars, A-z, number, symbol"
//                 required
//               />
//               {passwordStrength ? (
//                 <small
//                   className={`cp-password-strength ${passwordIssues.length ? "warn" : "strong"}`}
//                 >
//                   {passwordStrength}
//                 </small>
//               ) : null}
//               <FieldValidationError error={errors.password} />
//             </label>
//             <label className="cp-field full">
//               <span>Confirm password</span>
//               <input
//                 className="cp-input"
//                 type="password"
//                 value={form.confirm_password}
//                 onChange={(event) =>
//                   update("confirm_password", event.target.value)
//                 }
//                 placeholder="Repeat password"
//                 required
//               />
//               <FieldValidationError error={errors.confirm_password} />
//             </label>
//             <InlineMessage type={success ? "success" : "error"}>
//               {message}
//             </InlineMessage>
//             <div className="cp-form-actions full">
//               <button
//                 className="cp-btn cp-btn-solid"
//                 type="submit"
//                 disabled={loading}
//               >
//                 {loading ? "Creating..." : "Create account"}
//               </button>
//               <button
//                 className="cp-link-btn"
//                 type="button"
//                 onClick={() => setPage("login")}
//               >
//                 Login
//               </button>
//             </div>
//           </form>
//         </div>
//       </section>
//     </main>
//   );
// }


// export function ChangePasswordPage({ setPage }) {
//   const [step, setStep] = useState("request");
//   const [form, setForm] = useState({
//     email: "",
//     otp: "",
//     new_password: "",
//     confirm_password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const requestOtp = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);
//     try {
//       const { data } = await authApi.requestPasswordReset({
//         email: form.email,
//       });
//       setMessage(data?.detail || "OTP sent to your email.");
//       setSuccess(true);
//       setStep("confirm");
//     } catch (error) {
//       setMessage(getApiErrorMessage(error, "Could not send OTP."));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const confirmReset = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     if (form.new_password !== form.confirm_password) {
//       setMessage("Password and confirm password do not match.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const { data } = await authApi.confirmPasswordReset({
//         email: form.email,
//         otp: form.otp,
//         new_password: form.new_password,
//         password: form.new_password,
//       });
//       setMessage(data?.detail || "Password updated successfully.");
//       setSuccess(true);
//     } catch (error) {
//       setMessage(getApiErrorMessage(error, "Could not update password."));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="cp-page-wrap">
//       <section className="cp-container cp-auth-shell">
//         <div className="cp-form-card cp-auth-card">
//           <SimpleFormHeader label="Student" title="Change Password" />
//           {step === "request" ? (
//             <form className="cp-form" onSubmit={requestOtp}>
//               <label className="cp-field full">
//                 <span>Email</span>
//                 <input
//                   className="cp-input"
//                   type="email"
//                   value={form.email}
//                   onChange={(event) => update("email", event.target.value)}
//                   placeholder="student@example.com"
//                   required
//                 />
//               </label>
//               <InlineMessage type={success ? "success" : "error"}>
//                 {message}
//               </InlineMessage>
//               <button
//                 className="cp-btn cp-btn-solid cp-submit-btn"
//                 type="submit"
//                 disabled={loading}
//               >
//                 {loading ? "Sending..." : "Send OTP"}
//               </button>
//             </form>
//           ) : (
//             <form className="cp-form" onSubmit={confirmReset}>
//               <label className="cp-field full">
//                 <span>Email</span>
//                 <input
//                   className="cp-input"
//                   type="email"
//                   value={form.email}
//                   onChange={(event) => update("email", event.target.value)}
//                   required
//                 />
//               </label>
//               <label className="cp-field full">
//                 <span>OTP</span>
//                 <input
//                   className="cp-input"
//                   type="text"
//                   value={form.otp}
//                   onChange={(event) => update("otp", event.target.value)}
//                   placeholder="Enter OTP"
//                   required
//                 />
//               </label>
//               <label className="cp-field full">
//                 <span>New password</span>
//                 <input
//                   className="cp-input"
//                   type="password"
//                   value={form.new_password}
//                   onChange={(event) =>
//                     update("new_password", event.target.value)
//                   }
//                   placeholder="New password"
//                   required
//                 />
//               </label>
//               <label className="cp-field full">
//                 <span>Confirm password</span>
//                 <input
//                   className="cp-input"
//                   type="password"
//                   value={form.confirm_password}
//                   onChange={(event) =>
//                     update("confirm_password", event.target.value)
//                   }
//                   placeholder="Confirm password"
//                   required
//                 />
//               </label>
//               <InlineMessage type={success ? "success" : "error"}>
//                 {message}
//               </InlineMessage>
//               <button
//                 className="cp-btn cp-btn-solid cp-submit-btn"
//                 type="submit"
//                 disabled={loading}
//               >
//                 {loading ? "Updating..." : "Update password"}
//               </button>
//             </form>
//           )}
//           <div className="cp-form-links single">
//             <button type="button" onClick={() => setPage("login")}>
//               Back to login
//             </button>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }



// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import authBg from "./bg1.jpeg";
// import {
//   authApi,
//   getStoredStudent,
//   saveStudentAuth,
// } from "../../../api/masterclassApi";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { FieldValidationError, InlineMessage } from "./UiBlocks.jsx";

// export function SimpleFormHeader({ label, title }) {
//   return (
//     <div className="cp-form-head">
//       <span className="cp-section-label">{label}</span>
//       <h1>{title}</h1>
//     </div>
//   );
// }

// export const padDatePart = (value) => String(value).padStart(2, "0");

// export const toDateInputValue = (date) =>
//   `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(
//     date.getDate(),
//   )}`;

// export const getTodayInputDate = () => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   return toDateInputValue(date);
// };

// export const getYesterdayInputDate = () => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   date.setDate(date.getDate() - 1);
//   return toDateInputValue(date);
// };

// export const getPasswordStrengthIssues = (password = "") => {
//   const value = String(password || "");
//   const issues = [];

//   if (value.length < 8) issues.push("minimum 8 characters");
//   if (!/[a-z]/.test(value)) issues.push("one lowercase letter");
//   if (!/[A-Z]/.test(value)) issues.push("one uppercase letter");
//   if (!/\d/.test(value)) issues.push("one number");
//   if (!/[^A-Za-z0-9]/.test(value)) issues.push("one special character");

//   return issues;
// };

// export const getPasswordStrengthLabel = (password = "") => {
//   const passed = 5 - getPasswordStrengthIssues(password).length;

//   if (!password) return "";
//   if (passed >= 5) return "Strong password";
//   if (passed >= 3) return "Medium password";

//   return "Weak password";
// };

// const authCopy = {
//   login: {
//     chip: "SSP Live",
//     title: "Premium live learning starts here.",
//     text: "Login to continue enrolled classes, access live links, review class details and watch recordings.",
//   },
//   register: {
//     chip: "Student Access",
//     title: "Create your learning identity.",
//     text: "Register once and keep every masterclass, enrollment detail and recording connected to your account.",
//   },
//   "change-password": {
//     chip: "Secure Access",
//     title: "Reset and return to learning.",
//     text: "Use your registered email and OTP to update your student password safely.",
//   },
// };

// function AuthImageSide({ mode }) {
//   const copy = authCopy[mode] || authCopy.login;

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={`image-side-${mode}`}
//         className="cp-auth-image-side"
//         initial={{ opacity: 0, y: 24 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -18 }}
//         transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
//       >
//         <span className="cp-auth-brand-chip">{copy.chip}</span>
//         <h2>{copy.title}</h2>
//         <p>{copy.text}</p>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// function LoginForm({ switchMode }) {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [remember, setRemember] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     try {
//       const { data } = await authApi.login({
//         username: form.email,
//         email: form.email,
//         password: form.password,
//       });

//       const role = data?.user?.role;
//       if (role && !["student", "lead"].includes(role)) {
//         setMessage("This portal is only for student accounts.");
//         return;
//       }

//       saveStudentAuth(data);
//       setSuccess(true);
//       setMessage("Logged in successfully.");
//       navigate("/", { replace: true });
//     } catch (error) {
//       setMessage(
//         getApiErrorMessage(error, "Login failed. Please check your details."),
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       key="login-form"
//       initial={{ opacity: 0, x: -36, filter: "blur(8px)" }}
//       animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
//       exit={{ opacity: 0, x: 36, filter: "blur(8px)" }}
//       transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
//     >
//       <div className="cp-auth-title">
//         <span>Student portal</span>
//         <h1>Welcome back</h1>
//         <p>Please enter your details.</p>
//       </div>

//       <form className="cp-auth-clean-form" onSubmit={submit}>
//         <div className="cp-auth-clean-field full">
//           <label htmlFor="login-email">E-mail</label>
//           <input
//             id="login-email"
//             className="cp-auth-line-input"
//             type="email"
//             value={form.email}
//             onChange={(event) => update("email", event.target.value)}
//             placeholder="Enter your e-mail"
//             required
//           />
//         </div>

//         <div className="cp-auth-clean-field full">
//           <label htmlFor="login-password">Password</label>
//           <input
//             id="login-password"
//             className="cp-auth-line-input"
//             type="password"
//             value={form.password}
//             onChange={(event) => update("password", event.target.value)}
//             placeholder="Enter password"
//             required
//           />
//         </div>

//         <div className="cp-auth-row">
//           <label className="cp-auth-check">
//             <input
//               type="checkbox"
//               checked={remember}
//               onChange={(event) => setRemember(event.target.checked)}
//             />
//             <span>Remember me</span>
//           </label>

//           <button
//             className="cp-auth-link"
//             type="button"
//             onClick={() => switchMode("change-password")}
//           >
//             Forgot your password?
//           </button>
//         </div>

//         <InlineMessage type={success ? "success" : "error"}>
//           {message}
//         </InlineMessage>

//         <button className="cp-auth-submit" type="submit" disabled={loading}>
//           {loading ? "Logging in..." : "Log in"}
//         </button>

//         <p className="cp-auth-bottom-text">
//           Don’t have an account?{" "}
//           <button type="button" onClick={() => switchMode("register")}>
//             Register here
//           </button>
//         </p>
//       </form>
//     </motion.div>
//   );
// }

// function RegisterForm({ switchMode }) {
//   const navigate = useNavigate();

//   const initialForm = useMemo(
//     () => ({
//       full_name: "",
//       email: "",
//       phone: "",
//       date_of_birth: "",
//       gender: "",
//       password: "",
//       confirm_password: "",
//     }),
//     [],
//   );

//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const maxBirthDate = getYesterdayInputDate();
//   const passwordIssues = getPasswordStrengthIssues(form.password);
//   const passwordStrength = getPasswordStrengthLabel(form.password);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setErrors((prev) => ({ ...prev, [key]: "" }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const validateClient = () => {
//     const nextErrors = {};
//     const today = getTodayInputDate();

//     if (!form.full_name.trim()) nextErrors.full_name = "Full name is required.";
//     if (!form.email.trim()) nextErrors.email = "Email is required.";

//     if (form.date_of_birth && form.date_of_birth >= today) {
//       nextErrors.date_of_birth = "Birthdate must be before today.";
//     }

//     if (!form.password) {
//       nextErrors.password = "Password is required.";
//     } else if (passwordIssues.length) {
//       nextErrors.password = `Password must include ${passwordIssues.join(", ")}.`;
//     }

//     if (!form.confirm_password) {
//       nextErrors.confirm_password = "Confirm password is required.";
//     } else if (form.password !== form.confirm_password) {
//       nextErrors.confirm_password = "Password and confirm password must match.";
//     }

//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   };

//   const applyServerErrors = (error) => {
//     const data = error?.response?.data;

//     if (data && typeof data === "object" && !Array.isArray(data)) {
//       const fieldErrors = {};

//       [
//         "full_name",
//         "email",
//         "phone",
//         "date_of_birth",
//         "gender",
//         "password",
//         "confirm_password",
//       ].forEach((key) => {
//         if (data[key]) {
//           fieldErrors[key] = Array.isArray(data[key])
//             ? data[key].join(" ")
//             : String(data[key]);
//         }
//       });

//       if (Object.keys(fieldErrors).length) {
//         setErrors(fieldErrors);
//         return;
//       }
//     }

//     setMessage(
//       getApiErrorMessage(
//         error,
//         "Registration failed. Please check your details.",
//       ),
//     );
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setMessage("");
//     setSuccess(false);

//     if (!validateClient()) return;

//     setLoading(true);

//     try {
//       const { data } = await authApi.register({ ...form });

//       saveStudentAuth(data);
//       setSuccess(true);
//       setMessage(data?.detail || "Account created successfully.");
//       navigate("/", { replace: true });
//     } catch (error) {
//       setSuccess(false);
//       applyServerErrors(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       key="register-form"
//       initial={{ opacity: 0, x: 36, filter: "blur(8px)" }}
//       animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
//       exit={{ opacity: 0, x: -36, filter: "blur(8px)" }}
//       transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
//     >
//       <div className="cp-auth-title">
//         <span>Student access</span>
//         <h1>Create account</h1>
//         <p>Register once and keep your masterclasses saved.</p>
//       </div>

//       <form className="cp-auth-clean-form" onSubmit={submit}>
//         <div className="cp-auth-clean-grid">
//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-name">Full name</label>
//             <input
//               id="reg-name"
//               className="cp-auth-line-input"
//               type="text"
//               value={form.full_name}
//               onChange={(event) => update("full_name", event.target.value)}
//               placeholder="Enter full name"
//               required
//             />
//             <FieldValidationError error={errors.full_name} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-email">E-mail</label>
//             <input
//               id="reg-email"
//               className="cp-auth-line-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => update("email", event.target.value)}
//               placeholder="Enter e-mail"
//               required
//             />
//             <FieldValidationError error={errors.email} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-phone">Phone</label>
//             <input
//               id="reg-phone"
//               className="cp-auth-line-input"
//               type="tel"
//               value={form.phone}
//               onChange={(event) => update("phone", event.target.value)}
//               placeholder="Mobile number"
//             />
//             <FieldValidationError error={errors.phone} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-dob">Date of birth</label>
//             <input
//               id="reg-dob"
//               className="cp-auth-line-input"
//               type="date"
//               max={maxBirthDate}
//               value={form.date_of_birth}
//               onChange={(event) => update("date_of_birth", event.target.value)}
//             />
//             <FieldValidationError error={errors.date_of_birth} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-gender">Gender</label>
//             <select
//               id="reg-gender"
//               className="cp-auth-line-input"
//               value={form.gender}
//               onChange={(event) => update("gender", event.target.value)}
//             >
//               <option value="">Select gender</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//             <FieldValidationError error={errors.gender} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-password">Password</label>
//             <input
//               id="reg-password"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.password}
//               onChange={(event) => update("password", event.target.value)}
//               placeholder="Create password"
//               required
//             />
//             {passwordStrength ? (
//               <small
//                 className={`cp-password-strength ${
//                   passwordIssues.length ? "warn" : "strong"
//                 }`}
//               >
//                 {passwordStrength}
//               </small>
//             ) : null}
//             <FieldValidationError error={errors.password} />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reg-confirm">Confirm password</label>
//             <input
//               id="reg-confirm"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.confirm_password}
//               onChange={(event) =>
//                 update("confirm_password", event.target.value)
//               }
//               placeholder="Repeat password"
//               required
//             />
//             <FieldValidationError error={errors.confirm_password} />
//           </div>
//         </div>

//         <InlineMessage type={success ? "success" : "error"}>
//           {message}
//         </InlineMessage>

//         <button className="cp-auth-submit" type="submit" disabled={loading}>
//           {loading ? "Creating..." : "Register"}
//         </button>

//         <p className="cp-auth-bottom-text">
//           Already have an account?{" "}
//           <button type="button" onClick={() => switchMode("login")}>
//             Log in here
//           </button>
//         </p>
//       </form>
//     </motion.div>
//   );
// }

// function ChangePasswordForm({ switchMode }) {
//   const [step, setStep] = useState("request");

//   const [form, setForm] = useState({
//     email: "",
//     otp: "",
//     new_password: "",
//     confirm_password: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const requestOtp = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     try {
//       const { data } = await authApi.requestPasswordReset({
//         email: form.email,
//       });

//       setMessage(data?.detail || "OTP sent to your email.");
//       setSuccess(true);
//       setStep("confirm");
//     } catch (error) {
//       setMessage(getApiErrorMessage(error, "Could not send OTP."));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const confirmReset = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     if (form.new_password !== form.confirm_password) {
//       setMessage("Password and confirm password do not match.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const { data } = await authApi.confirmPasswordReset({
//         email: form.email,
//         otp: form.otp,
//         new_password: form.new_password,
//         password: form.new_password,
//       });

//       setMessage(data?.detail || "Password updated successfully.");
//       setSuccess(true);
//     } catch (error) {
//       setMessage(getApiErrorMessage(error, "Could not update password."));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       key="change-password-form"
//       initial={{ opacity: 0, x: -36, filter: "blur(8px)" }}
//       animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
//       exit={{ opacity: 0, x: 36, filter: "blur(8px)" }}
//       transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
//     >
//       <div className="cp-auth-title">
//         <span>Secure access</span>
//         <h1>Reset password</h1>
//         <p>Use your registered e-mail and OTP to update your password.</p>
//       </div>

//       {step === "request" ? (
//         <form className="cp-auth-clean-form" onSubmit={requestOtp}>
//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-email">E-mail</label>
//             <input
//               id="reset-email"
//               className="cp-auth-line-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => update("email", event.target.value)}
//               placeholder="Enter your e-mail"
//               required
//             />
//           </div>

//           <InlineMessage type={success ? "success" : "error"}>
//             {message}
//           </InlineMessage>

//           <button className="cp-auth-submit" type="submit" disabled={loading}>
//             {loading ? "Sending..." : "Send OTP"}
//           </button>
//         </form>
//       ) : (
//         <form className="cp-auth-clean-form" onSubmit={confirmReset}>
//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-email-confirm">E-mail</label>
//             <input
//               id="reset-email-confirm"
//               className="cp-auth-line-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => update("email", event.target.value)}
//               required
//             />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-otp">OTP</label>
//             <input
//               id="reset-otp"
//               className="cp-auth-line-input"
//               type="text"
//               value={form.otp}
//               onChange={(event) => update("otp", event.target.value)}
//               placeholder="Enter OTP"
//               required
//             />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-password">New password</label>
//             <input
//               id="reset-password"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.new_password}
//               onChange={(event) => update("new_password", event.target.value)}
//               placeholder="New password"
//               required
//             />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-confirm-password">Confirm password</label>
//             <input
//               id="reset-confirm-password"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.confirm_password}
//               onChange={(event) =>
//                 update("confirm_password", event.target.value)
//               }
//               placeholder="Confirm password"
//               required
//             />
//           </div>

//           <InlineMessage type={success ? "success" : "error"}>
//             {message}
//           </InlineMessage>

//           <button className="cp-auth-submit" type="submit" disabled={loading}>
//             {loading ? "Updating..." : "Update password"}
//           </button>
//         </form>
//       )}

//       <p className="cp-auth-bottom-text">
//         Remember password?{" "}
//         <button type="button" onClick={() => switchMode("login")}>
//           Back to login
//         </button>
//       </p>
//     </motion.div>
//   );
// }

// function AuthExperience({ initialMode = "login", setPage }) {
//   const navigate = useNavigate();
//   const [mode, setMode] = useState(initialMode);

//   useEffect(() => {
//     if (getStoredStudent()) {
//       navigate("/", { replace: true });
//     }
//   }, [navigate]);

//   useEffect(() => {
//     setMode(initialMode);
//   }, [initialMode]);

//   const switchMode = (nextMode) => {
//     if (nextMode === mode) return;

//     setMode(nextMode);

//     window.setTimeout(() => {
//       setPage(nextMode);
//     }, 560);
//   };

//   const stageMode =
//     mode === "register"
//       ? "register"
//       : mode === "change-password"
//         ? "change-password"
//         : "login";

//   const paneX = mode === "register" ? "0%" : "100%";

//   return (
//     <main className="cp-auth-page">
//       <section className="cp-auth-shell-full">
// <div
//   className={`cp-auth-photo-stage is-${stageMode}`}
//   style={{ "--auth-bg-image": `url(${authBg})` }}
// >          <AuthImageSide mode={stageMode} />

//           <motion.div
//             className="cp-auth-glass-pane"
//             animate={{ x: paneX }}
//             initial={false}
//             transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
//           >
//             <div className="cp-auth-form-box">
//               <AnimatePresence mode="wait">
//                 {mode === "login" ? (
//                   <LoginForm switchMode={switchMode} />
//                 ) : mode === "register" ? (
//                   <RegisterForm switchMode={switchMode} />
//                 ) : (
//                   <ChangePasswordForm switchMode={switchMode} />
//                 )}
//               </AnimatePresence>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export function LoginPage({ setPage }) {
//   return <AuthExperience initialMode="login" setPage={setPage} />;
// }

// export function RegisterPage({ setPage }) {
//   return <AuthExperience initialMode="register" setPage={setPage} />;
// }

// export function ChangePasswordPage({ setPage }) {
//   return <AuthExperience initialMode="change-password" setPage={setPage} />;
// }


// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import authBg from "./bg3.jpeg";
// import {
//   authApi,
//   getStoredStudent,
//   saveStudentAuth,
// } from "../../../api/masterclassApi";
// import { getApiErrorMessage } from "../../../utils/apiError";
// import { FieldValidationError, InlineMessage } from "./UiBlocks.jsx";

// export function SimpleFormHeader({ label, title }) {
//   return (
//     <div className="cp-form-head">
//       <span className="cp-section-label">{label}</span>
//       <h1>{title}</h1>
//     </div>
//   );
// }

// export const padDatePart = (value) => String(value).padStart(2, "0");

// export const toDateInputValue = (date) =>
//   `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(
//     date.getDate(),
//   )}`;

// export const getTodayInputDate = () => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   return toDateInputValue(date);
// };

// export const getYesterdayInputDate = () => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   date.setDate(date.getDate() - 1);
//   return toDateInputValue(date);
// };

// export const getPasswordStrengthIssues = (password = "") => {
//   const value = String(password || "");
//   const issues = [];

//   if (value.length < 8) issues.push("minimum 8 characters");
//   if (!/[a-z]/.test(value)) issues.push("one lowercase letter");
//   if (!/[A-Z]/.test(value)) issues.push("one uppercase letter");
//   if (!/\d/.test(value)) issues.push("one number");
//   if (!/[^A-Za-z0-9]/.test(value)) issues.push("one special character");

//   return issues;
// };

// export const getPasswordStrengthLabel = (password = "") => {
//   const passed = 5 - getPasswordStrengthIssues(password).length;

//   if (!password) return "";
//   if (passed >= 5) return "Strong password";
//   if (passed >= 3) return "Medium password";

//   return "Weak password";
// };

// const authCopy = {
//   login: {
//     chip: "SSP Live",
//     title: "Premium live learning starts here.",
//     text: "Login to continue enrolled classes, access live links, review class details and watch recordings.",
//   },
//   register: {
//     chip: "Student Access",
//     title: "Create your learning identity.",
//     text: "Register once and keep every masterclass, enrollment detail and recording connected to your account.",
//   },
//   "change-password": {
//     chip: "Secure Access",
//     title: "Reset and return to learning.",
//     text: "Use your registered email and OTP to update your student password safely.",
//   },
// };

// function AuthImageSide({ mode }) {
//   const copy = authCopy[mode] || authCopy.login;

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={`image-side-${mode}`}
//         className="cp-auth-image-side"
//         initial={{ opacity: 0, y: 18 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -14 }}
//         transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
//       >
//         <span className="cp-auth-brand-chip">{copy.chip}</span>
//         <h2>{copy.title}</h2>
//         <p>{copy.text}</p>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// function LoginForm({ switchMode }) {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [remember, setRemember] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     try {
//       const { data } = await authApi.login({
//         username: form.email,
//         email: form.email,
//         password: form.password,
//       });

//       const role = data?.user?.role;
//       if (role && !["student", "lead"].includes(role)) {
//         setMessage("This portal is only for student accounts.");
//         return;
//       }

//       saveStudentAuth(data);
//       setSuccess(true);
//       setMessage("Logged in successfully.");
//       navigate("/", { replace: true });
//     } catch (error) {
//       setMessage(
//         getApiErrorMessage(error, "Login failed. Please check your details."),
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       key="login-form"
//       className="cp-auth-form-motion"
//       initial={{ opacity: 0, x: -16 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: 16 }}
//       transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
//     >
//       <div className="cp-auth-title">
//         <span>Student portal</span>
//         <h1>Welcome back</h1>
//         <p>Please enter your details.</p>
//       </div>

//       <form className="cp-auth-clean-form" onSubmit={submit}>
//         <div className="cp-auth-clean-field full">
//           <label htmlFor="login-email">E-mail</label>
//           <input
//             id="login-email"
//             className="cp-auth-line-input"
//             type="email"
//             value={form.email}
//             onChange={(event) => update("email", event.target.value)}
//             placeholder="Enter your e-mail"
//             required
//           />
//         </div>

//         <div className="cp-auth-clean-field full">
//           <label htmlFor="login-password">Password</label>
//           <input
//             id="login-password"
//             className="cp-auth-line-input"
//             type="password"
//             value={form.password}
//             onChange={(event) => update("password", event.target.value)}
//             placeholder="Enter password"
//             required
//           />
//         </div>

//         <div className="cp-auth-row">
//           <label className="cp-auth-check">
//             <input
//               type="checkbox"
//               checked={remember}
//               onChange={(event) => setRemember(event.target.checked)}
//             />
//             <span>Remember me</span>
//           </label>

//           <button
//             className="cp-auth-link"
//             type="button"
//             onClick={() => switchMode("change-password")}
//           >
//             Forgot your password?
//           </button>
//         </div>

//         <InlineMessage type={success ? "success" : "error"}>
//           {message}
//         </InlineMessage>

//         <button className="cp-auth-submit" type="submit" disabled={loading}>
//           {loading ? "Logging in..." : "Log in"}
//         </button>

//         <p className="cp-auth-bottom-text">
//           Don’t have an account?{" "}
//           <button type="button" onClick={() => switchMode("register")}>
//             Register here
//           </button>
//         </p>
//       </form>
//     </motion.div>
//   );
// }

// function RegisterForm({ switchMode }) {
//   const navigate = useNavigate();

//   const initialForm = useMemo(
//     () => ({
//       full_name: "",
//       email: "",
//       phone: "",
//       date_of_birth: "",
//       gender: "",
//       password: "",
//       confirm_password: "",
//     }),
//     [],
//   );

//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const maxBirthDate = getYesterdayInputDate();
//   const passwordIssues = getPasswordStrengthIssues(form.password);
//   const passwordStrength = getPasswordStrengthLabel(form.password);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setErrors((prev) => ({ ...prev, [key]: "" }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const validateClient = () => {
//     const nextErrors = {};
//     const today = getTodayInputDate();

//     if (!form.full_name.trim()) nextErrors.full_name = "Full name is required.";
//     if (!form.email.trim()) nextErrors.email = "Email is required.";

//     if (form.date_of_birth && form.date_of_birth >= today) {
//       nextErrors.date_of_birth = "Birthdate must be before today.";
//     }

//     if (!form.password) {
//       nextErrors.password = "Password is required.";
//     } else if (passwordIssues.length) {
//       nextErrors.password = `Password must include ${passwordIssues.join(", ")}.`;
//     }

//     if (!form.confirm_password) {
//       nextErrors.confirm_password = "Confirm password is required.";
//     } else if (form.password !== form.confirm_password) {
//       nextErrors.confirm_password = "Password and confirm password must match.";
//     }

//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   };

//   const applyServerErrors = (error) => {
//     const data = error?.response?.data;

//     if (data && typeof data === "object" && !Array.isArray(data)) {
//       const fieldErrors = {};

//       [
//         "full_name",
//         "email",
//         "phone",
//         "date_of_birth",
//         "gender",
//         "password",
//         "confirm_password",
//       ].forEach((key) => {
//         if (data[key]) {
//           fieldErrors[key] = Array.isArray(data[key])
//             ? data[key].join(" ")
//             : String(data[key]);
//         }
//       });

//       if (Object.keys(fieldErrors).length) {
//         setErrors(fieldErrors);
//         return;
//       }
//     }

//     setMessage(
//       getApiErrorMessage(
//         error,
//         "Registration failed. Please check your details.",
//       ),
//     );
//   };

//   const submit = async (event) => {
//     event.preventDefault();
//     setMessage("");
//     setSuccess(false);

//     if (!validateClient()) return;

//     setLoading(true);

//     try {
//       const { data } = await authApi.register({ ...form });

//       saveStudentAuth(data);
//       setSuccess(true);
//       setMessage(data?.detail || "Account created successfully.");
//       navigate("/", { replace: true });
//     } catch (error) {
//       setSuccess(false);
//       applyServerErrors(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       key="register-form"
//       className="cp-auth-form-motion"
//       initial={{ opacity: 0, x: 16 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: -16 }}
//       transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
//     >
//       <div className="cp-auth-title">
//         <span>Student access</span>
//         <h1>Create account</h1>
//         <p>Register once and keep your masterclasses saved.</p>
//       </div>

//       <form className="cp-auth-clean-form" onSubmit={submit}>
//         <div className="cp-auth-clean-grid">
//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-name">Full name</label>
//             <input
//               id="reg-name"
//               className="cp-auth-line-input"
//               type="text"
//               value={form.full_name}
//               onChange={(event) => update("full_name", event.target.value)}
//               placeholder="Enter full name"
//               required
//             />
//             <FieldValidationError error={errors.full_name} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-email">E-mail</label>
//             <input
//               id="reg-email"
//               className="cp-auth-line-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => update("email", event.target.value)}
//               placeholder="Enter e-mail"
//               required
//             />
//             <FieldValidationError error={errors.email} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-phone">Phone</label>
//             <input
//               id="reg-phone"
//               className="cp-auth-line-input"
//               type="tel"
//               value={form.phone}
//               onChange={(event) => update("phone", event.target.value)}
//               placeholder="Mobile number"
//             />
//             <FieldValidationError error={errors.phone} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-dob">Date of birth</label>
//             <input
//               id="reg-dob"
//               className="cp-auth-line-input"
//               type="date"
//               max={maxBirthDate}
//               value={form.date_of_birth}
//               onChange={(event) => update("date_of_birth", event.target.value)}
//             />
//             <FieldValidationError error={errors.date_of_birth} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-gender">Gender</label>
//             <select
//               id="reg-gender"
//               className="cp-auth-line-input"
//               value={form.gender}
//               onChange={(event) => update("gender", event.target.value)}
//             >
//               <option value="">Select gender</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//             <FieldValidationError error={errors.gender} />
//           </div>

//           <div className="cp-auth-clean-field">
//             <label htmlFor="reg-password">Password</label>
//             <input
//               id="reg-password"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.password}
//               onChange={(event) => update("password", event.target.value)}
//               placeholder="Create password"
//               required
//             />
//             {passwordStrength ? (
//               <small
//                 className={`cp-password-strength ${
//                   passwordIssues.length ? "warn" : "strong"
//                 }`}
//               >
//                 {passwordStrength}
//               </small>
//             ) : null}
//             <FieldValidationError error={errors.password} />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reg-confirm">Confirm password</label>
//             <input
//               id="reg-confirm"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.confirm_password}
//               onChange={(event) =>
//                 update("confirm_password", event.target.value)
//               }
//               placeholder="Repeat password"
//               required
//             />
//             <FieldValidationError error={errors.confirm_password} />
//           </div>
//         </div>

//         <InlineMessage type={success ? "success" : "error"}>
//           {message}
//         </InlineMessage>

//         <button className="cp-auth-submit" type="submit" disabled={loading}>
//           {loading ? "Creating..." : "Register"}
//         </button>

//         <p className="cp-auth-bottom-text">
//           Already have an account?{" "}
//           <button type="button" onClick={() => switchMode("login")}>
//             Log in here
//           </button>
//         </p>
//       </form>
//     </motion.div>
//   );
// }

// function ChangePasswordForm({ switchMode }) {
//   const [step, setStep] = useState("request");

//   const [form, setForm] = useState({
//     email: "",
//     otp: "",
//     new_password: "",
//     confirm_password: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   const update = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//     setMessage("");
//     setSuccess(false);
//   };

//   const requestOtp = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     try {
//       const { data } = await authApi.requestPasswordReset({
//         email: form.email,
//       });

//       setMessage(data?.detail || "OTP sent to your email.");
//       setSuccess(true);
//       setStep("confirm");
//     } catch (error) {
//       setMessage(getApiErrorMessage(error, "Could not send OTP."));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const confirmReset = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage("");
//     setSuccess(false);

//     if (form.new_password !== form.confirm_password) {
//       setMessage("Password and confirm password do not match.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const { data } = await authApi.confirmPasswordReset({
//         email: form.email,
//         otp: form.otp,
//         new_password: form.new_password,
//         password: form.new_password,
//       });

//       setMessage(data?.detail || "Password updated successfully.");
//       setSuccess(true);
//     } catch (error) {
//       setMessage(getApiErrorMessage(error, "Could not update password."));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       key="change-password-form"
//       className="cp-auth-form-motion"
//       initial={{ opacity: 0, x: -16 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: 16 }}
//       transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
//     >
//       <div className="cp-auth-title">
//         <span>Secure access</span>
//         <h1>Reset password</h1>
//         <p>Use your registered e-mail and OTP to update your password.</p>
//       </div>

//       {step === "request" ? (
//         <form className="cp-auth-clean-form" onSubmit={requestOtp}>
//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-email">E-mail</label>
//             <input
//               id="reset-email"
//               className="cp-auth-line-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => update("email", event.target.value)}
//               placeholder="Enter your e-mail"
//               required
//             />
//           </div>

//           <InlineMessage type={success ? "success" : "error"}>
//             {message}
//           </InlineMessage>

//           <button className="cp-auth-submit" type="submit" disabled={loading}>
//             {loading ? "Sending..." : "Send OTP"}
//           </button>
//         </form>
//       ) : (
//         <form className="cp-auth-clean-form" onSubmit={confirmReset}>
//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-email-confirm">E-mail</label>
//             <input
//               id="reset-email-confirm"
//               className="cp-auth-line-input"
//               type="email"
//               value={form.email}
//               onChange={(event) => update("email", event.target.value)}
//               required
//             />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-otp">OTP</label>
//             <input
//               id="reset-otp"
//               className="cp-auth-line-input"
//               type="text"
//               value={form.otp}
//               onChange={(event) => update("otp", event.target.value)}
//               placeholder="Enter OTP"
//               required
//             />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-password">New password</label>
//             <input
//               id="reset-password"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.new_password}
//               onChange={(event) => update("new_password", event.target.value)}
//               placeholder="New password"
//               required
//             />
//           </div>

//           <div className="cp-auth-clean-field full">
//             <label htmlFor="reset-confirm-password">Confirm password</label>
//             <input
//               id="reset-confirm-password"
//               className="cp-auth-line-input"
//               type="password"
//               value={form.confirm_password}
//               onChange={(event) =>
//                 update("confirm_password", event.target.value)
//               }
//               placeholder="Confirm password"
//               required
//             />
//           </div>

//           <InlineMessage type={success ? "success" : "error"}>
//             {message}
//           </InlineMessage>

//           <button className="cp-auth-submit" type="submit" disabled={loading}>
//             {loading ? "Updating..." : "Update password"}
//           </button>
//         </form>
//       )}

//       <p className="cp-auth-bottom-text">
//         Remember password?{" "}
//         <button type="button" onClick={() => switchMode("login")}>
//           Back to login
//         </button>
//       </p>
//     </motion.div>
//   );
// }

// function AuthExperience({ initialMode = "login" }) {
//   const navigate = useNavigate();

//   const [panelMode, setPanelMode] = useState(initialMode);
//   const [contentMode, setContentMode] = useState(initialMode);
//   const [contentChanging, setContentChanging] = useState(false);

//   useEffect(() => {
//     if (getStoredStudent()) {
//       navigate("/", { replace: true });
//     }
//   }, [navigate]);

//   useEffect(() => {
//     setPanelMode(initialMode);
//     setContentMode(initialMode);
//     setContentChanging(false);
//   }, [initialMode]);

//   const switchMode = (nextMode) => {
//     if (nextMode === contentMode || contentChanging) return;

//     setPanelMode(nextMode);
//     setContentChanging(true);

//     window.setTimeout(() => {
//       setContentMode(nextMode);
//     }, 210);

//     window.setTimeout(() => {
//       setContentChanging(false);
//     }, 330);
//   };

//   const stageMode =
//     panelMode === "register"
//       ? "register"
//       : panelMode === "change-password"
//         ? "change-password"
//         : "login";

//   const paneX = panelMode === "register" ? "0%" : "100%";

//   return (
//     <main className="cp-auth-page">
//       <section className="cp-auth-shell-full">
//         <div
//           className={`cp-auth-photo-stage is-${stageMode}`}
//           style={{ "--auth-bg-image": `url(${authBg})` }}
//         >
//           <AuthImageSide mode={stageMode} />

//           <div
//             className="cp-auth-glass-pane"
//             style={{ transform: `translate3d(${paneX}, 0, 0)` }}
//           >
//             <div
//               className={`cp-auth-form-box ${
//                 contentChanging ? "is-changing" : ""
//               }`}
//             >
//               <AnimatePresence mode="wait">
//                 {contentMode === "login" ? (
//                   <LoginForm switchMode={switchMode} />
//                 ) : contentMode === "register" ? (
//                   <RegisterForm switchMode={switchMode} />
//                 ) : (
//                   <ChangePasswordForm switchMode={switchMode} />
//                 )}
//               </AnimatePresence>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export function LoginPage() {
//   return <AuthExperience initialMode="login" />;
// }

// export function RegisterPage() {
//   return <AuthExperience initialMode="register" />;
// }

// export function ChangePasswordPage() {
//   return <AuthExperience initialMode="change-password" />;
// }


import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
// import authBg from "./bg3.jpeg";
import authBg from "./loginbg.jpg";

import {
  authApi,
  getStoredStudent,
  saveStudentAuth,
} from "../../../api/masterclassApi";
import { getApiErrorMessage } from "../../../utils/apiError";
import { FieldValidationError, InlineMessage } from "./UiBlocks.jsx";

export function SimpleFormHeader({ label, title }) {
  return (
    <div className="cp-form-head">
      <span className="cp-section-label">{label}</span>
      <h1>{title}</h1>
    </div>
  );
}

export const padDatePart = (value) => String(value).padStart(2, "0");

export const toDateInputValue = (date) =>
  `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(
    date.getDate(),
  )}`;

export const getTodayInputDate = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return toDateInputValue(date);
};

export const getYesterdayInputDate = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - 1);
  return toDateInputValue(date);
};

export const getPasswordStrengthIssues = (password = "") => {
  const value = String(password || "");
  const issues = [];

  if (value.length < 8) issues.push("minimum 8 characters");
  if (!/[a-z]/.test(value)) issues.push("one lowercase letter");
  if (!/[A-Z]/.test(value)) issues.push("one uppercase letter");
  if (!/\d/.test(value)) issues.push("one number");
  if (!/[^A-Za-z0-9]/.test(value)) issues.push("one special character");

  return issues;
};

export const getPasswordStrengthLabel = (password = "") => {
  const passed = 5 - getPasswordStrengthIssues(password).length;

  if (!password) return "";
  if (passed >= 5) return "Strong password";
  if (passed >= 3) return "Medium password";

  return "Weak password";
};

const authCopy = {
  login: {
    
    title: "Learn Like a Student. Work Like an Intern.",
    text: "Login to continue your enrolled classes, live sessions, recordings and learning progress.",
    kicker: "Deliver Like a Developer.",
  },
  register: {
    chip: "Student Access",
    title: "Create your learning identity.",
    text: "Register once and keep every masterclass, enrollment detail and recording connected to your account.",
    kicker: "Build proof of capability.",
  },
  "change-password": {
    chip: "Secure Access",
    title: "Reset and return to learning.",
    text: "Use your registered email and OTP to update your student password safely.",
    kicker: "Continue your workspace.",
  },
};

const floatingWords = [
  
];

function AuthTopLogo() {
  const navigate = useNavigate();

  return (
    <button
      className="cp-auth-top-logo"
      type="button"
      onClick={() => navigate("/", { replace: true })}
      aria-label="Go to landing page"
    >
      <span className="cp-auth-logo-mark">S</span>

      <span className="cp-auth-logo-text">
        <strong>SSP Live</strong>
        <small>Tech Internship Lab</small>
      </span>
    </button>
  );
}

function AuthImageSide({ mode }) {
  const copy = authCopy[mode] || authCopy.login;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`image-side-${mode}`}
        className="cp-auth-image-side"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="cp-auth-brand-chip"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {copy.chip}
        </motion.span>

        <motion.h2
          animate={{ y: [0, -13, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {copy.title}
        </motion.h2>

        <motion.strong
          className="cp-auth-kicker"
          animate={{ y: [0, 9, 0] }}
          transition={{
            duration: 6.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {copy.kicker}
        </motion.strong>

        <motion.p
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 7.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {copy.text}
        </motion.p>

        <div className="cp-auth-floating-words" aria-hidden="true">
          {floatingWords.map((word, index) => (
            <motion.span
              key={word}
              className={`word-${index + 1}`}
              animate={{
                y: [0, index % 2 ? -9 : 9, 0],
                x: [0, index % 2 ? 5 : -5, 0],
              }}
              transition={{
                duration: 4.8 + index * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function LoginForm({ switchMode }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMessage("");
    setSuccess(false);
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const { data } = await authApi.login({
        username: form.email,
        email: form.email,
        password: form.password,
      });

      const role = data?.user?.role;
      if (role && !["student", "lead"].includes(role)) {
        setMessage("This portal is only for student accounts.");
        return;
      }

      saveStudentAuth(data);
      setSuccess(true);
      setMessage("Logged in successfully.");
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(
        getApiErrorMessage(error, "Login failed. Please check your details."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      key="login-form"
      className="cp-auth-form-motion"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="cp-auth-title">
        <span>Student portal</span>
        <h1>Welcome back</h1>
        <p>Please enter your details.</p>
      </div>

      <form className="cp-auth-clean-form" onSubmit={submit}>
        <div className="cp-auth-clean-field full">
          <label htmlFor="login-email">E-mail</label>
          <input
            id="login-email"
            className="cp-auth-line-input"
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="Enter your e-mail"
            required
          />
        </div>

        <div className="cp-auth-clean-field full">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            className="cp-auth-line-input"
            type="password"
            value={form.password}
            onChange={(event) => update("password", event.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <div className="cp-auth-row">
          <label className="cp-auth-check">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <span>Remember me</span>
          </label>

          <button
            className="cp-auth-link"
            type="button"
            onClick={() => switchMode("change-password")}
          >
            Forgot your password?
          </button>
        </div>

        <InlineMessage type={success ? "success" : "error"}>
          {message}
        </InlineMessage>

        <button className="cp-auth-submit" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </button>

        <p className="cp-auth-bottom-text">
          Don’t have an account?{" "}
          <button type="button" onClick={() => switchMode("register")}>
            Register here
          </button>
        </p>
      </form>
    </motion.div>
  );
}

function RegisterForm({ switchMode }) {
  const navigate = useNavigate();

  const initialForm = useMemo(
    () => ({
      full_name: "",
      email: "",
      phone: "",
      date_of_birth: "",
      gender: "",
      password: "",
      confirm_password: "",
    }),
    [],
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const maxBirthDate = getYesterdayInputDate();
  const passwordIssues = getPasswordStrengthIssues(form.password);
  const passwordStrength = getPasswordStrengthLabel(form.password);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
    setMessage("");
    setSuccess(false);
  };

  const validateClient = () => {
    const nextErrors = {};
    const today = getTodayInputDate();

    if (!form.full_name.trim()) nextErrors.full_name = "Full name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";

    if (form.date_of_birth && form.date_of_birth >= today) {
      nextErrors.date_of_birth = "Birthdate must be before today.";
    }

    if (!form.password) {
      nextErrors.password = "Password is required.";
    } else if (passwordIssues.length) {
      nextErrors.password = `Password must include ${passwordIssues.join(", ")}.`;
    }

    if (!form.confirm_password) {
      nextErrors.confirm_password = "Confirm password is required.";
    } else if (form.password !== form.confirm_password) {
      nextErrors.confirm_password = "Password and confirm password must match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const applyServerErrors = (error) => {
    const data = error?.response?.data;

    if (data && typeof data === "object" && !Array.isArray(data)) {
      const fieldErrors = {};

      [
        "full_name",
        "email",
        "phone",
        "date_of_birth",
        "gender",
        "password",
        "confirm_password",
      ].forEach((key) => {
        if (data[key]) {
          fieldErrors[key] = Array.isArray(data[key])
            ? data[key].join(" ")
            : String(data[key]);
        }
      });

      if (Object.keys(fieldErrors).length) {
        setErrors(fieldErrors);
        return;
      }
    }

    setMessage(
      getApiErrorMessage(
        error,
        "Registration failed. Please check your details.",
      ),
    );
  };

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    setSuccess(false);

    if (!validateClient()) return;

    setLoading(true);

    try {
      const { data } = await authApi.register({ ...form });

      saveStudentAuth(data);
      setSuccess(true);
      setMessage(data?.detail || "Account created successfully.");
      navigate("/", { replace: true });
    } catch (error) {
      setSuccess(false);
      applyServerErrors(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      key="register-form"
      className="cp-auth-form-motion"
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="cp-auth-title">
        <span>Student access</span>
        <h1>Create account</h1>
        <p>Register once and keep your masterclasses saved.</p>
      </div>

      <form className="cp-auth-clean-form" onSubmit={submit}>
        <div className="cp-auth-clean-grid">
          <div className="cp-auth-clean-field">
            <label htmlFor="reg-name">Full name</label>
            <input
              id="reg-name"
              className="cp-auth-line-input"
              type="text"
              value={form.full_name}
              onChange={(event) => update("full_name", event.target.value)}
              placeholder="Enter full name"
              required
            />
            <FieldValidationError error={errors.full_name} />
          </div>

          <div className="cp-auth-clean-field">
            <label htmlFor="reg-email">E-mail</label>
            <input
              id="reg-email"
              className="cp-auth-line-input"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="Enter e-mail"
              required
            />
            <FieldValidationError error={errors.email} />
          </div>

          <div className="cp-auth-clean-field">
            <label htmlFor="reg-phone">Phone</label>
            <input
              id="reg-phone"
              className="cp-auth-line-input"
              type="tel"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder="Mobile number"
            />
            <FieldValidationError error={errors.phone} />
          </div>

          <div className="cp-auth-clean-field">
            <label htmlFor="reg-dob">Date of birth</label>
            <input
              id="reg-dob"
              className="cp-auth-line-input"
              type="date"
              max={maxBirthDate}
              value={form.date_of_birth}
              onChange={(event) => update("date_of_birth", event.target.value)}
            />
            <FieldValidationError error={errors.date_of_birth} />
          </div>

          <div className="cp-auth-clean-field">
            <label htmlFor="reg-gender">Gender</label>
            <select
              id="reg-gender"
              className="cp-auth-line-input"
              value={form.gender}
              onChange={(event) => update("gender", event.target.value)}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <FieldValidationError error={errors.gender} />
          </div>

          <div className="cp-auth-clean-field">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              className="cp-auth-line-input"
              type="password"
              value={form.password}
              onChange={(event) => update("password", event.target.value)}
              placeholder="Create password"
              required
            />
            {passwordStrength ? (
              <small
                className={`cp-password-strength ${
                  passwordIssues.length ? "warn" : "strong"
                }`}
              >
                {passwordStrength}
              </small>
            ) : null}
            <FieldValidationError error={errors.password} />
          </div>

          <div className="cp-auth-clean-field full">
            <label htmlFor="reg-confirm">Confirm password</label>
            <input
              id="reg-confirm"
              className="cp-auth-line-input"
              type="password"
              value={form.confirm_password}
              onChange={(event) =>
                update("confirm_password", event.target.value)
              }
              placeholder="Repeat password"
              required
            />
            <FieldValidationError error={errors.confirm_password} />
          </div>
        </div>

        <InlineMessage type={success ? "success" : "error"}>
          {message}
        </InlineMessage>

        <button className="cp-auth-submit" type="submit" disabled={loading}>
          {loading ? "Creating..." : "Register"}
        </button>

        <p className="cp-auth-bottom-text">
          Already have an account?{" "}
          <button type="button" onClick={() => switchMode("login")}>
            Log in here
          </button>
        </p>
      </form>
    </motion.div>
  );
}

function ChangePasswordForm({ switchMode }) {
  const [step, setStep] = useState("request");

  const [form, setForm] = useState({
    email: "",
    otp: "",
    new_password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMessage("");
    setSuccess(false);
  };

  const requestOtp = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const { data } = await authApi.requestPasswordReset({
        email: form.email,
      });

      setMessage(data?.detail || "OTP sent to your email.");
      setSuccess(true);
      setStep("confirm");
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Could not send OTP."));
    } finally {
      setLoading(false);
    }
  };

  const confirmReset = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setSuccess(false);

    if (form.new_password !== form.confirm_password) {
      setMessage("Password and confirm password do not match.");
      setLoading(false);
      return;
    }

    try {
      const { data } = await authApi.confirmPasswordReset({
        email: form.email,
        otp: form.otp,
        new_password: form.new_password,
        password: form.new_password,
      });

      setMessage(data?.detail || "Password updated successfully.");
      setSuccess(true);
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Could not update password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      key="change-password-form"
      className="cp-auth-form-motion"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="cp-auth-title">
        <span>Secure access</span>
        <h1>Reset password</h1>
        <p>Use your registered e-mail and OTP to update your password.</p>
      </div>

      {step === "request" ? (
        <form className="cp-auth-clean-form" onSubmit={requestOtp}>
          <div className="cp-auth-clean-field full">
            <label htmlFor="reset-email">E-mail</label>
            <input
              id="reset-email"
              className="cp-auth-line-input"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="Enter your e-mail"
              required
            />
          </div>

          <InlineMessage type={success ? "success" : "error"}>
            {message}
          </InlineMessage>

          <button className="cp-auth-submit" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form className="cp-auth-clean-form" onSubmit={confirmReset}>
          <div className="cp-auth-clean-field full">
            <label htmlFor="reset-email-confirm">E-mail</label>
            <input
              id="reset-email-confirm"
              className="cp-auth-line-input"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              required
            />
          </div>

          <div className="cp-auth-clean-field full">
            <label htmlFor="reset-otp">OTP</label>
            <input
              id="reset-otp"
              className="cp-auth-line-input"
              type="text"
              value={form.otp}
              onChange={(event) => update("otp", event.target.value)}
              placeholder="Enter OTP"
              required
            />
          </div>

          <div className="cp-auth-clean-field full">
            <label htmlFor="reset-password">New password</label>
            <input
              id="reset-password"
              className="cp-auth-line-input"
              type="password"
              value={form.new_password}
              onChange={(event) => update("new_password", event.target.value)}
              placeholder="New password"
              required
            />
          </div>

          <div className="cp-auth-clean-field full">
            <label htmlFor="reset-confirm-password">Confirm password</label>
            <input
              id="reset-confirm-password"
              className="cp-auth-line-input"
              type="password"
              value={form.confirm_password}
              onChange={(event) =>
                update("confirm_password", event.target.value)
              }
              placeholder="Confirm password"
              required
            />
          </div>

          <InlineMessage type={success ? "success" : "error"}>
            {message}
          </InlineMessage>

          <button className="cp-auth-submit" type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update password"}
          </button>
        </form>
      )}

      <p className="cp-auth-bottom-text">
        Remember password?{" "}
        <button type="button" onClick={() => switchMode("login")}>
          Back to login
        </button>
      </p>
    </motion.div>
  );
}

function AuthExperience({ initialMode = "login" }) {
  const navigate = useNavigate();

  const [panelMode, setPanelMode] = useState(initialMode);
  const [contentMode, setContentMode] = useState(initialMode);
  const [contentChanging, setContentChanging] = useState(false);

  // useEffect(() => {
  //   if (getStoredStudent()) {
  //     navigate("/", { replace: true });
  //   }
  // }, [navigate]);
  useEffect(() => {
  /*
   * Logged-in students should not reopen
   * the login or registration pages.
   *
   * However, they must be allowed to open
   * the change-password page from the navbar.
   */
  if (
    getStoredStudent() &&
    initialMode !== "change-password"
  ) {
    navigate("/", {
      replace: true,
    });
  }
}, [initialMode, navigate]);

  useEffect(() => {
    setPanelMode(initialMode);
    setContentMode(initialMode);
    setContentChanging(false);
  }, [initialMode]);

  const switchMode = (nextMode) => {
    if (nextMode === contentMode || contentChanging) return;

    setPanelMode(nextMode);
    setContentChanging(true);

    window.setTimeout(() => {
      setContentMode(nextMode);
    }, 210);

    window.setTimeout(() => {
      setContentChanging(false);
    }, 330);
  };

  const stageMode =
    panelMode === "register"
      ? "register"
      : panelMode === "change-password"
        ? "change-password"
        : "login";

  const paneX = panelMode === "register" ? "0%" : "100%";

  return (
    <main className="cp-auth-page">
      <section className="cp-auth-shell-full">
        <div
          className={`cp-auth-photo-stage is-${stageMode}`}
          style={{ "--auth-bg-image": `url(${authBg})` }}
        >
          <AuthTopLogo />

          <AuthImageSide mode={stageMode} />

          <div
            className="cp-auth-glass-pane"
            style={{ transform: `translate3d(${paneX}, 0, 0)` }}
          >
            <div
              className={`cp-auth-form-box ${
                contentChanging ? "is-changing" : ""
              }`}
            >
              <AnimatePresence mode="wait">
                {contentMode === "login" ? (
                  <LoginForm switchMode={switchMode} />
                ) : contentMode === "register" ? (
                  <RegisterForm switchMode={switchMode} />
                ) : (
                  <ChangePasswordForm switchMode={switchMode} />
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function LoginPage() {
  return <AuthExperience initialMode="login" />;
}

export function RegisterPage() {
  return <AuthExperience initialMode="register" />;
}

export function ChangePasswordPage() {
  return <AuthExperience initialMode="change-password" />;
}