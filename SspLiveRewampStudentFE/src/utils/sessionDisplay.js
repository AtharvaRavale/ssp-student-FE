import { API_BASE_URL } from "../api/axiosInstance";

export const resolveMedia = (url) => {
  if (!url) return "";

  if (String(url).startsWith("http") || String(url).startsWith("blob:")) {
    return url;
  }

  return `${API_BASE_URL}${url}`;
};

export const getInstructorPhoto = (session) =>
  session?.instructor_display_photo ||
  session?.instructor_photo ||
  session?.instructor_detail?.photo_url ||
  session?.instructor_detail?.photo ||
  "";

export const getInstructorName = (session) =>
  session?.instructor_name ||
  [
    session?.instructor_detail?.first_name,
    session?.instructor_detail?.last_name,
  ]
    .filter(Boolean)
    .join(" ") ||
  session?.instructor_detail?.username ||
  session?.instructor_detail?.email ||
  "Not assigned";

export const getModuleLogo = (module) =>
  module?.logo_svg ||
  module?.module_logo_svg ||
  module?.module?.logo_svg ||
  module?.logo ||
  "";

export const topicIdOf = (topic) =>
  topic?.topic ||
  topic?.topic_id ||
  topic?.id ||
  topic?.module_topic_id ||
  null;

export const normalizeTopic = (topic = {}) => ({
  ...topic,
  id: topicIdOf(topic),
  session_module_topic_id:
    topic.session_module_topic_id ?? topic.id_if_session_topic ?? null,
  name: topic.custom_name || topic.name || topic.topic_name || "Untitled topic",
  description: topic.custom_description || topic.description || "",
  is_active: topic.is_active !== false,
  source:
    topic.source ||
    (topic.session_module_topic_id ? "session_custom" : "module_default"),
});

export const normalizeModuleFromSessionModule = (entry = {}) => {
  const nestedModule =
    entry?.module && typeof entry.module === "object" ? entry.module : null;

  const module = nestedModule || entry;

  if (!module) return null;

  const rawTopics = Array.isArray(entry?.topics)
    ? entry.topics
    : Array.isArray(entry?.mapped_topics)
      ? entry.mapped_topics
      : Array.isArray(module?.topics)
        ? module.topics
        : [];

  const moduleId =
    nestedModule?.id ??
    entry?.module_id ??
    (typeof entry?.module === "number" ? entry.module : null) ??
    entry?.id ??
    null;

  return {
    ...module,
    id: moduleId,
    name:
      module.name ||
      entry?.module_name ||
      entry?.name ||
      `Module ${moduleId ?? ""}`.trim(),
    description:
      module.description ||
      entry?.module_description ||
      entry?.description ||
      "",
    logo_svg:
      module.logo_svg || entry?.module_logo_svg || entry?.logo_svg || "",
    session_module_id:
      entry?.session_module_id ?? entry?.id ?? module.session_module_id ?? null,
    is_active: entry?.is_active !== false,
    topics: rawTopics.map(normalizeTopic),
  };
};

export const getSessionModules = (session) => {
  if (Array.isArray(session?.modules)) {
    return session.modules
      .map(normalizeModuleFromSessionModule)
      .filter(Boolean);
  }

  if (Array.isArray(session?.session_modules)) {
    return session.session_modules
      .map(normalizeModuleFromSessionModule)
      .filter(Boolean);
  }

  return [];
};

export const formatDurationRange = (item) => {
  const unit = item?.duration_unit || "";
  const min = item?.min_duration;
  const max = item?.max_duration;

  const hasMin =
    min !== "" && min !== null && min !== undefined && Number(min) > 0;

  const hasMax =
    max !== "" && max !== null && max !== undefined && Number(max) > 0;

  if (hasMin && hasMax) return `${min}–${max} ${unit}`.trim();
  if (hasMin) return `${min}+ ${unit}`.trim();
  if (hasMax) return `Up to ${max} ${unit}`.trim();

  return "—";
};

export const topicTitle = (topic) =>
  topic?.custom_name || topic?.name || topic?.topic_name || "Untitled topic";

export const topicDescription = (topic) =>
  topic?.custom_description || topic?.description || "";

export const topicSourceLabel = (topic) => {
  if (topic?.source === "module_default_pending") return "pending";
  if (topic?.source === "session_custom") return "custom";
  if (topic?.source === "module_default") return "default";

  return topic?.source || "default";
};

export const topicSourceClass = (topic) => {
  if (topic?.source === "module_default_pending") return "pending";
  if (topic?.source === "session_custom") return "custom";

  return "default";
};