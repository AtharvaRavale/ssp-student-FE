import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { publicTrainerApi } from "../../api/masterclassApi";
import Loader from "../../components/Loader";

const splitTags = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const getErrorMessage = (error, fallback) => {
  const data = error?.response?.data;

  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (data.detail) return data.detail;
  if (data.token?.[0]) return data.token[0];

  const firstKey = Object.keys(data)[0];

  if (firstKey && Array.isArray(data[firstKey])) {
    return data[firstKey][0];
  }

  if (firstKey && typeof data[firstKey] === "string") {
    return data[firstKey];
  }

  return fallback;
};

export default function TrainerDetailsPage() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";

  const [checking, setChecking] = useState(true);
  const [tokenInfo, setTokenInfo] = useState(null);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [photoPreview, setPhotoPreview] = useState("");
  const [resumeName, setResumeName] = useState("");

  const [form, setForm] = useState({
    bio: "",
    expertise_tags_text: "",
    linkedin_url: "",
    phone: "",
    headshot: null,
    resume: null,

    bank_account_name: "",
    bank_account_number: "",
    bank_ifsc: "",
    bank_upi: "",
  });

  const trainerType = tokenInfo?.trainer_type || "";
  const isPermanentTrainer = trainerType === "permanent";
  const isGuestTrainer = trainerType === "guest";

  useEffect(() => {
    if (!token) {
      setStatus("Invalid trainer details link. Token is missing.");
      setChecking(false);
      return;
    }

    const openInvite = async () => {
      try {
        const { data } = await publicTrainerApi.acceptInvite(token);
        setTokenInfo(data);
      } catch (error) {
        setStatus(
          getErrorMessage(error, "Invalid or expired trainer details link."),
        );
      } finally {
        setChecking(false);
      }
    };

    openInvite();
  }, [token]);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStatus("");
  };

  const updateHeadshot = (file) => {
    update("headshot", file);

    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }

    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
    } else {
      setPhotoPreview("");
    }
  };

  const updateResume = (file) => {
    update("resume", file);
    setResumeName(file?.name || "");
  };

  const submit = async (event) => {
    event.preventDefault();

    if (!tokenInfo?.trainer_type) {
      setStatus("Trainer type not found. Please contact admin.");
      return;
    }

    if (isPermanentTrainer && !form.resume) {
      setStatus("Please upload your resume.");
      return;
    }

    setSubmitting(true);
    setStatus("");

    const formData = new FormData();

    formData.append("token", token);
    formData.append("bio", form.bio.trim());
    formData.append(
      "expertise_tags",
      splitTags(form.expertise_tags_text).join(","),
    );
    formData.append("linkedin_url", form.linkedin_url.trim());
    formData.append("phone", form.phone.trim());

    if (form.headshot) {
      formData.append("headshot", form.headshot);
    }

    if (form.resume) {
      formData.append("resume", form.resume);
    }

    if (isPermanentTrainer) {
      formData.append("bank_account_name", form.bank_account_name.trim());
      formData.append("bank_account_number", form.bank_account_number.trim());
      formData.append("bank_ifsc", form.bank_ifsc.trim().toUpperCase());
      formData.append("bank_upi", form.bank_upi.trim());
    }

    try {
      await publicTrainerApi.submitDetails(formData);

      setStatus(
        isPermanentTrainer
          ? "Your trainer profile, profile photo, resume and bank details are submitted successfully. Admin will review your profile."
          : "Your guest trainer profile details are submitted successfully. Admin will review your profile.",
      );
    } catch (error) {
      setStatus(getErrorMessage(error, "Could not submit trainer details."));
    } finally {
      setSubmitting(false);
    }
  };

  if (checking) {
    return <Loader label="Checking trainer link..." />;
  }

  const submitted = status.toLowerCase().includes("submitted successfully");

  return (
    <div className="trainer-apply-page">
      <section className="trainer-apply-hero">
        <span className="trainer-pill">
          {isPermanentTrainer
            ? "Permanent Trainer"
            : isGuestTrainer
              ? "Guest Trainer"
              : "Trainer Details"}
        </span>

        <h1>Complete your trainer profile</h1>

        <p>
          {tokenInfo?.trainer_email
            ? `This secure form is linked to ${tokenInfo.trainer_email}.`
            : "Submit your details so admin can review your profile."}
        </p>
      </section>

      <section className="trainer-shell-card">
        {submitted ? (
          <div className="trainer-success-box">
            <h3>Details submitted</h3>
            <p>{status}</p>

            <Link className="btn btn-primary" to="/masterclasses">
              Back to website
            </Link>
          </div>
        ) : (
          <form className="trainer-modern-form" onSubmit={submit}>
            <aside className="trainer-profile-side">
              <div className="trainer-side-title">
                <span>Secure Invite</span>
                <h3>Profile Files</h3>
                <p>
                  {isPermanentTrainer
                    ? "Complete your permanent trainer profile with profile photo, resume and bank details."
                    : "Complete your guest trainer profile with profile photo and professional details."}
                </p>
              </div>

              <label className="trainer-avatar-upload">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    updateHeadshot(event.target.files?.[0] || null)
                  }
                />

                <div className="trainer-avatar-frame">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Profile preview" />
                  ) : (
                    <div className="trainer-avatar-empty">
                      <span>👤</span>
                      <strong>Choose Photo</strong>
                      <small>PNG, JPG up to 2 MB</small>
                    </div>
                  )}
                </div>
              </label>

              <label className="trainer-resume-upload">
                <span>Resume File</span>

                <input
                  type="file"
                  required={isPermanentTrainer}
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(event) =>
                    updateResume(event.target.files?.[0] || null)
                  }
                />

                <div className="trainer-resume-box">
                  <strong>{resumeName || "Choose Resume"}</strong>
                  <small>
                    {isPermanentTrainer
                      ? "Required. PDF, DOC, DOCX up to 5 MB"
                      : "Optional. PDF, DOC, DOCX up to 5 MB"}
                  </small>
                </div>
              </label>

              <div className="trainer-side-note">
                <strong>Trainer Type</strong>
                <span>
                  {isPermanentTrainer
                    ? "Permanent Trainer"
                    : isGuestTrainer
                      ? "Guest Trainer"
                      : "Trainer"}
                </span>
              </div>

              <div className="trainer-side-note">
                <strong>Invite Status</strong>
                <span>{tokenInfo?.onboarding_status || "Pending"}</span>
              </div>
            </aside>

            <main className="trainer-form-main">
              <div className="trainer-form-section">
                <div className="trainer-section-head">
                  <span>01</span>
                  <div>
                    <h3>Basic Profile</h3>
                    <p>Enter your contact and public trainer details.</p>
                  </div>
                </div>

                <div className="trainer-field-grid two">
                  <label>
                    Phone
                    <input
                      type="tel"
                      value={form.phone}
                      required
                      placeholder="Enter mobile number"
                      onChange={(event) => update("phone", event.target.value)}
                    />
                  </label>

                  <label>
                    Expertise Tags
                    <input
                      value={form.expertise_tags_text}
                      required
                      placeholder="Python, Django, React"
                      onChange={(event) =>
                        update("expertise_tags_text", event.target.value)
                      }
                    />
                    <small>Comma separated tags.</small>
                  </label>
                </div>

                <label className="trainer-full-field">
                  Professional Bio
                  <textarea
                    rows="5"
                    value={form.bio}
                    required
                    placeholder="Short professional bio..."
                    onChange={(event) => update("bio", event.target.value)}
                  />
                </label>
              </div>

              <div className="trainer-form-section">
                <div className="trainer-section-head">
                  <span>02</span>
                  <div>
                    <h3>Professional Links</h3>
                    <p>Add your LinkedIn profile for admin verification.</p>
                  </div>
                </div>

                <label className="trainer-full-field no-margin">
                  LinkedIn URL
                  <input
                    type="url"
                    value={form.linkedin_url}
                    placeholder="https://linkedin.com/in/..."
                    onChange={(event) =>
                      update("linkedin_url", event.target.value)
                    }
                  />
                </label>
              </div>

              {isPermanentTrainer ? (
                <div className="trainer-form-section">
                  <div className="trainer-section-head">
                    <span>03</span>
                    <div>
                      <h3>Bank Details</h3>
                      <p>Required for permanent trainer payment processing.</p>
                    </div>
                  </div>

                  <div className="trainer-field-grid two">
                    <label>
                      Bank Account Name
                      <input
                        value={form.bank_account_name}
                        required
                        placeholder="Account holder name"
                        onChange={(event) =>
                          update("bank_account_name", event.target.value)
                        }
                      />
                    </label>

                    <label>
                      Bank Account Number
                      <input
                        value={form.bank_account_number}
                        required
                        placeholder="Account number"
                        onChange={(event) =>
                          update("bank_account_number", event.target.value)
                        }
                      />
                    </label>

                    <label>
                      IFSC Code
                      <input
                        value={form.bank_ifsc}
                        required
                        placeholder="Example: HDFC0001234"
                        onChange={(event) =>
                          update("bank_ifsc", event.target.value.toUpperCase())
                        }
                      />
                    </label>

                    <label>
                      UPI ID
                      <input
                        value={form.bank_upi}
                        placeholder="optional@upi"
                        onChange={(event) =>
                          update("bank_upi", event.target.value)
                        }
                      />
                      <small>Optional alternate payment method.</small>
                    </label>
                  </div>
                </div>
              ) : null}

              {status ? <p className="trainer-form-error">{status}</p> : null}

              <div className="trainer-submit-bar">
                <p>
                  Your details will be sent to admin for verification and
                  onboarding.
                </p>

                <button className="btn btn-primary" disabled={submitting}>
                  {submitting ? "Submitting..." : "Submit for Review"}
                </button>
              </div>
            </main>
          </form>
        )}
      </section>
    </div>
  );
}
