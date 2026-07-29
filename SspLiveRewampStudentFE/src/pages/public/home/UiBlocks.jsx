// export function InlineMessage({ type = "info", children }) {
//   if (!children) return null;
//   return <p className={`cp-inline-message ${type}`}>{children}</p>;
// }

// export function LoaderBlock({ label = "Loading..." }) {
//   return (
//     <div className="cp-loader-block">
//       <span className="cp-loader-dot" />
//       <p>{label}</p>
//     </div>
//   );
// }

// export function EmptyBlock({
//   title = "No data found",
//   text = "Please check again later.",
// }) {
//   return (
//     <div className="cp-empty-block">
//       <h3>{title}</h3>
//       <p>{text}</p>
//     </div>
//   );
// }


// export function FieldValidationError({ error }) {
//   if (!error) return null;
//   return (
//     <small className="cp-field-error">
//       {Array.isArray(error) ? error.join(" ") : error}
//     </small>
//   );
// }


import { motion } from "framer-motion";

export function InlineMessage({ type = "info", children }) {
  if (!children) return null;

  return (
    <motion.p
      className={`cp-inline-message ${type}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.p>
  );
}

export function LoaderBlock({ label = "Loading..." }) {
  return (
    <motion.div
      className="cp-loader-block cp-premium-loader"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="cp-loader-mark">
        <span className="cp-loader-dot" />
      </div>
      <p>{label}</p>
    </motion.div>
  );
}

export function EmptyBlock({
  title = "No data found",
  text = "Please check again later.",
}) {
  return (
    <motion.div
      className="cp-empty-block"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="cp-empty-icon" aria-hidden="true" />
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  );
}

export function FieldValidationError({ error }) {
  if (!error) return null;

  return (
    <motion.small
      className="cp-field-error"
      initial={{ opacity: 0, y: -3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
    >
      {Array.isArray(error) ? error.join(" ") : error}
    </motion.small>
  );
}