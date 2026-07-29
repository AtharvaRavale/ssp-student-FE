export const routeForPage = {
  home: "/",
  masterclasses: "/masterclasses",
  login: "/login",
  register: "/register",
  career: "/career",
  "change-password": "/student/reset-password",
  "my-classes": "/student/my-classes",
};

export const asArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.enrollments)) return data.enrollments;
  if (Array.isArray(data?.my_enrolled)) return data.my_enrolled;
  return [];
};

export const getNextPageUrl = (data) =>
  typeof data?.next === "string" && data.next.trim() ? data.next : "";

export const buildSessionListParams = ({ search = "", page = 1 } = {}) => {
  const params = { page };
  const query = String(search || "").trim();
  if (query) params.search = query;
  return params;
};

export const toDisplayLabel = (value = "") =>
  String(value)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export const getEnrollmentId = (item) => {
  if (!item) return "";

  return firstValue(
    item.enrollment_id,
    item.enrollment?.id,
    item.id,
  );
};

export const getEnrollmentClass = (item) => {
  if (!item) return null;

  return (
    item.masterclass_detail ||
    item.masterclass ||
    item.session ||
    item.masterclass_session ||
    item.class_detail ||
    null
  );
};

export const getMasterclassIdFromEnrollment = (item) => {
  if (!item) return "";

  const session = getEnrollmentClass(item);

  return firstValue(
    session?.id,
    item.masterclass_id,
    item.session_id,
    item.masterclass_session_id,
    item.form_response?.masterclass_id,
  );
};

export const normalizeEnrollmentItems = (data) => {
  const list = asArray(data);
  if (list.length) return list;

  const nestedItems = [
    data?.enrollment,
    data?.student_enrollment,
    data?.enrolled_class,
    data?.result,
    data?.data,
  ].flatMap((item) => {
    if (!item) return [];
    const nestedList = asArray(item);
    return nestedList.length ? nestedList : [item];
  });

  if (nestedItems.length) return nestedItems;

  if (
    data &&
    typeof data === "object" &&
    (data.enrolled === true ||
      data.is_enrolled === true ||
      data.exists === true ||
      data.enrollment_id ||
      data.masterclass ||
      data.session ||
      data.form_response)
  ) {
    return [data];
  }

  return [];
};

export const getEnrollmentFromResponse = (data, masterclassId, queryEnrollmentId = "") => {
  if (
    data?.enrolled === false ||
    data?.is_enrolled === false ||
    data?.exists === false
  ) {
    return null;
  }

  const items = normalizeEnrollmentItems(data);
  if (!items.length) return null;

  return (
    items.find((item) => {
      const itemMasterclassId = getMasterclassIdFromEnrollment(item);
      const itemEnrollmentId = getEnrollmentId(item);

      return (
        String(itemMasterclassId || "") === String(masterclassId || "") ||
        (queryEnrollmentId &&
          String(itemEnrollmentId || "") === String(queryEnrollmentId))
      );
    }) || items[0]
  );
};

export const buildClassDetailUrl = (id, query = {}) => {
  const safeId = encodeURIComponent(String(id || ""));
  const search = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });

  if (id && !search.has("masterclass_id")) search.set("masterclass_id", String(id));

  return `/masterclasses/${safeId}${search.toString() ? `?${search.toString()}` : ""}`;
};

export const getFormResponseEntries = (formResponse = {}) => {
  if (!formResponse || typeof formResponse !== "object") return [];

  const hiddenKeys = new Set([
    "masterclass_id",
    "registration_form_id",
    "page_name",
    "masterclass_name",
  ]);

  return Object.entries(formResponse)
    .filter(([key, value]) => {
      if (hiddenKeys.has(key)) return false;
      if (value === undefined || value === null || value === "") return false;
      if (Array.isArray(value) && !value.length) return false;
      return true;
    })
    .map(([key, value]) => ({
      key,
      label: toDisplayLabel(key),
      value: Array.isArray(value) ? value.join(", ") : String(value),
    }));
};

export const firstValue = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== "");

export const formatDateOnly = (value) => {
  if (!value) return "Date TBA";
  const raw = String(value);
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
};

export const formatTimeOnly = (value) => {
  if (!value) return "Time TBA";
  const raw = String(value);
  const date = new Date(raw);
  if (!Number.isNaN(date.getTime())) {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return raw;
};

export const formatLongDateTime = (value) => {
  if (!value) return "Will be announced";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") return "Free";
  const number = Number(String(value).replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(number) || number <= 0)
    return String(value).toLowerCase() === "free" ? "Free" : `₹${value}`;
  return `₹${number.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
};

export const normalizeTextList = (value) => {
  if (Array.isArray(value))
    return value
      .map((item) => item?.title || item?.name || item?.label || item)
      .filter(Boolean);
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return normalizeTextList(parsed);
    } catch (_error) {
      // normal comma/new-line separated text
    }
    return trimmed
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export const getSessionDateTime = (session = {}) =>
  firstValue(
    session.start_datetime,
    session.start_time,
    session.scheduled_at,
    session.session_datetime,
    session.date_time,
    session.date,
    session.session_date,
  );

export const formatSessionDate = (session = {}) =>
  formatDateOnly(firstValue(session.session_date, getSessionDateTime(session)));

export const formatSessionTime = (session = {}) => {
  const value = firstValue(
    session.session_time,
    session.time,
    session.start_time,
    getSessionDateTime(session),
  );
  if (!value) return "Time TBA";

  const raw = String(value);
  const hhmmss = raw.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (hhmmss) {
    const date = new Date();
    date.setHours(Number(hhmmss[1]), Number(hhmmss[2]), 0, 0);
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return formatTimeOnly(raw);
};

export const formatDurationLabel = (value) => {
  if (value === null || value === undefined || value === "")
    return "Duration TBA";
  if (typeof value === "number") return `${value} min`;

  const raw = String(value).trim();
  if (!raw) return "Duration TBA";
  if (/min|hour|hr|day/i.test(raw)) return raw;

  const number = Number(raw);
  return Number.isFinite(number) ? `${number} min` : raw;
};

export const getPersonName = (person = {}) => {
  if (!person || typeof person !== "object") return "";
  const full = [person.first_name, person.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();
  return firstValue(
    person.full_name,
    person.name,
    full,
    person.username,
    person.email,
    "",
  );
};

export const getInstructorName = (session = {}) =>
  firstValue(
    getPersonName(session.instructor_detail),
    getPersonName(session.instructor),
    session.instructor_name,
    session.trainer_name,
    session.trainer,
    "Instructor TBA",
  );

export const getCoTrainerName = (session = {}) =>
  firstValue(
    getPersonName(session.co_trainer_detail),
    getPersonName(session.co_trainer),
    session.co_trainer_name,
    session.assistant_trainer_name,
    "",
  );

export const getHotPoints = (session = {}) =>
  normalizeTextList(
    session.hot_points || session.highlights || session.outcomes,
  );

export const getSessionTopics = (session = {}) => {
  const hotPoints = getHotPoints(session);
  if (hotPoints.length) return hotPoints;

  const direct = asArray(session.topics)
    .map(
      (topic) =>
        topic?.custom_name ||
        topic?.name ||
        topic?.topic_name ||
        topic?.title ||
        topic,
    )
    .filter(Boolean);
  if (direct.length) return direct;

  const modules = asArray(session.modules || session.session_modules);
  const fromModules = modules
    .flatMap((module) => asArray(module?.topics || module?.mapped_topics))
    .map(
      (topic) =>
        topic?.custom_name || topic?.name || topic?.topic_name || topic?.title,
    )
    .filter(Boolean);

  return fromModules.length
    ? fromModules
    : ["Live explanation", "Practical examples", "Q&A support"];
};

export const getSessionTitle = (session = {}) =>
  firstValue(
    session.name,
    session.title,
    session.topic_name,
    session.masterclass_name,
    session.module_name,
    "Live Masterclass",
  );

export const getSessionDescription = (session = {}) =>
  firstValue(
    session.short_description,
    session.description,
    session.overview,
    session.summary,
    session.tagline,
    "Live, practical session with clear guidance and real-world examples.",
  );

export const getSessionTag = (session = {}) =>
  firstValue(
    session.module_name,
    session.module?.name,
    session.category_name,
    session.topic_name,
    session.level,
    "Masterclass",
  );

export const mapSessionToCard = (session = {}, index = 0, palette = {}) => {
  const title = getSessionTitle(session);
  const topics = getSessionTopics(session);
  const theme = session.theme || {};
  const primaryColor =
    theme.primary_color || session.theme_color || palette.color || "#0D9488";
  const secondaryColor = theme.secondary_color || palette.colorEnd || "#0EA5E9";

  return {
    id: session.id ?? `static-${index}`,
    raw: session,
    icon: firstValue(
      session.icon,
      session.module?.icon,
      ["🌐", "🐍", "🔧", "🚀"][index % 4],
    ),
    tag: getSessionTag(session),
    color: primaryColor,
    colorEnd: secondaryColor,
    bg: palette.bg || "rgba(13,148,136,.08)",
    lightColor: palette.lightColor || "#99F6E4",
    shadow: palette.shadow || "rgba(13,148,136,.30)",
    title,
    desc: getSessionDescription(session),
    date: formatSessionDate(session),
    time: formatSessionTime(session),
    level: firstValue(
      session.level,
      session.difficulty,
      session.level_name,
      "Beginner Friendly",
    ),
    duration: formatDurationLabel(
      firstValue(
        session.session_duration,
        session.duration_display,
        session.duration,
        session.duration_minutes,
      ),
    ),
    price: formatPrice(
      firstValue(session.price, session.fee, session.amount, 0),
    ),
    instructor: getInstructorName(session),
    coTrainer: getCoTrainerName(session),
    seats: firstValue(
      session.max_people_allowed,
      session.seats_available,
      session.available_seats,
      session.seats,
      "Limited",
    ),
    topics,
    openGradient: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
  };
};

export const isSessionLive = (session = {}) =>
  String(session?.status || "").toLowerCase() === "live";

export const getEnrollmentStatusLabel = (item = {}, session = {}) =>
  String(
    firstValue(
      session.status,
      item.masterclass_status,
      item.attendance_status,
      item.status,
      "registered",
    ),
  ).replaceAll("_", " ");

export const getDisplayEmail = (student) =>
  student?.email || student?.username || student?.name || "Student";

