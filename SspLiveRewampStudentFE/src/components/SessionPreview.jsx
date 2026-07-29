import {
  getInstructorName,
  getInstructorPhoto,
  getModuleLogo,
  getSessionModules,
  resolveMedia,
} from "../utils/sessionDisplay";

const safeColor = (value, fallback) => {
  if (!value || typeof value !== "string") return fallback;
  return value.startsWith("#") ? value : fallback;
};

const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") return "Free";

  const number = Number(String(value).replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(number)) return `₹${value}`;

  return `₹${number.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
};

const formatDate = (session) => {
  if (session?.session_date) return session.session_date;

  if (session?.scheduled_at) {
    try {
      return new Date(session.scheduled_at).toLocaleDateString("en-CA");
    } catch {
      return "Soon";
    }
  }

  return "Soon";
};

const formatTime = (session) => {
  if (session?.session_time) return String(session.session_time).slice(0, 5);

  if (session?.scheduled_at) {
    try {
      return new Date(session.scheduled_at).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Soon";
    }
  }

  return "Soon";
};

const topicCountOf = (modules = []) =>
  modules.reduce((total, module) => {
    const topics = module?.topics || module?.mapped_topics || [];
    return total + topics.filter((topic) => topic?.is_active !== false).length;
  }, 0);

const getBackgroundImage = (session) =>
  session?.background_image ||
  session?.background_image_url ||
  session?.poster_url ||
  "";

export default function SessionPreview({
  session,
  previewRef,
  compact = false,
  onReserveClick,
  reserveLabel = "Reserve your seat",
  adminMode = false,
}) {
  const instructorPhoto =
    getInstructorPhoto(session) || session?.instructor_photo || "";

  const instructorName = getInstructorName(session);

  const modules = getSessionModules(session).filter(
    (module) => module?.is_active !== false
  );

  const visibleModules = compact ? modules.slice(0, 5) : modules.slice(0, 8);
  const totalTopics = topicCountOf(modules);
  const backgroundImage = resolveMedia(getBackgroundImage(session));

  const primaryColor = safeColor(session?.theme?.primary_color, "#FFD166");
  const secondaryColor = safeColor(session?.theme?.secondary_color, "#06D6A0");
  const buttonColor = safeColor(session?.theme?.button_color, "#F97316");

  const style = {
    "--ssp-primary": primaryColor,
    "--ssp-secondary": secondaryColor,
    "--ssp-button": buttonColor,
    "--ssp-bg-image": backgroundImage ? `url("${backgroundImage}")` : "none",
  };

  return (
    <section
      ref={previewRef}
      className={`ssp-session-hero ${compact ? "is-compact" : "is-detail"} ${
        adminMode ? "is-admin" : ""
      }`}
      style={style}
    >
      <div className="ssp-session-bg" />
      <div className="ssp-session-overlay" />

      <div className="ssp-session-shell">
        <div className="ssp-session-main">
          <div className="ssp-session-top">
            <span className="ssp-live-pill">
              <i /> Live Masterclass
            </span>

            <div className="ssp-theme-dots" title="Theme colors">
              <span style={{ backgroundColor: primaryColor }} />
              <span style={{ backgroundColor: secondaryColor }} />
              <span style={{ backgroundColor: buttonColor }} />
            </div>
          </div>

          <h1>{session?.name || "Masterclass"}</h1>
          <h2>{session?.topic_name || "Live learning experience"}</h2>

          <div className="ssp-info-grid">
            <div>
              <span>Date</span>
              <strong>{formatDate(session)}</strong>
            </div>

            <div>
              <span>Time</span>
              <strong>{formatTime(session)}</strong>
            </div>

            <div>
              <span>Duration</span>
              <strong>
                {session?.session_duration
                  ? `${session.session_duration} mins`
                  : "Flexible"}
              </strong>
            </div>

            <div>
              <span>Price</span>
              <strong>{formatPrice(session?.price)}</strong>
            </div>
          </div>

          <div className="ssp-stats-row">
            <span>{modules.length || 0} modules</span>
            <span>{totalTopics || 0} topics</span>
            <span>{session?.max_people_allowed || "Limited"} seats</span>
          </div>

          {visibleModules.length ? (
            <div className="ssp-module-row">
              {visibleModules.map((module) => {
                const logo = getModuleLogo(module);
                const name = module.name || module.module_name || "Module";

                return (
                  <span
                    key={module.session_module_id || module.id || name}
                    className="ssp-module-chip"
                  >
                    {logo ? (
                      <img src={resolveMedia(logo)} alt={`${name} logo`} />
                    ) : (
                      <b>{name.charAt(0).toUpperCase()}</b>
                    )}
                    {name}
                  </span>
                );
              })}

              {modules.length > visibleModules.length ? (
                <span className="ssp-module-chip">
                  +{modules.length - visibleModules.length}
                </span>
              ) : null}
            </div>
          ) : null}

          {!compact && (session?.hot_points || []).length ? (
            <ul className="ssp-hot-points">
              {(session.hot_points || []).slice(0, 6).map((point, index) => (
                <li key={`${point}-${index}`}>{point}</li>
              ))}
            </ul>
          ) : null}

          {onReserveClick ? (
            <button
              type="button"
              className="ssp-hero-cta"
              onClick={onReserveClick}
            >
              {reserveLabel}
            </button>
          ) : null}
        </div>

        <aside className="ssp-instructor-side">
          <div className="ssp-instructor-card">
            {instructorPhoto ? (
              <img src={resolveMedia(instructorPhoto)} alt={instructorName} />
            ) : (
              <div className="ssp-instructor-empty">Instructor</div>
            )}

            <div>
              <span>Instructor</span>
              <strong>{instructorName || "Instructor"}</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
