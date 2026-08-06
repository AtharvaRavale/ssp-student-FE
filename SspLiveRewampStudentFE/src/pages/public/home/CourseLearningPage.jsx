import {
  useCallback,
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
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Download,
  ExternalLink,
  File,
  FileImage,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Layers3,
  Link2,
  LoaderCircle,
  LockKeyhole,
  Menu,
  MonitorPlay,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import {
  getStoredStudent,
  saveBlobResponse,
  studentCourseApi,
} from "../../../api/masterclassApi";

import {
  getApiErrorMessage,
} from "../../../utils/apiError";

import {
  AnimIn,
} from "./animation.jsx";

import {
  EmptyBlock,
  InlineMessage,
  LoaderBlock,
} from "./UiBlocks.jsx";

const CONTENT_TYPE_META = {
  video: {
    label: "Video",
    icon: CirclePlay,
    color: "#7c3aed",
    background: "#f5f3ff",
    border: "#ddd6fe",
  },

  document: {
    label: "Document",
    icon: FileText,
    color: "#2563eb",
    background: "#eff6ff",
    border: "#bfdbfe",
  },

  pdf: {
    label: "PDF",
    icon: FileText,
    color: "#dc2626",
    background: "#fef2f2",
    border: "#fecaca",
  },

  image: {
    label: "Image",
    icon: ImageIcon,
    color: "#0f766e",
    background: "#f0fdfa",
    border: "#99f6e4",
  },

  text: {
    label: "Text / Notes",
    icon: BookOpen,
    color: "#235347",
    background: "#e7f1e8",
    border: "#bfd4c5",
  },

  external_link: {
    label: "External Link",
    icon: Link2,
    color: "#0369a1",
    background: "#f0f9ff",
    border: "#bae6fd",
  },

  download: {
    label: "Download",
    icon: Download,
    color: "#b45309",
    background: "#fffbeb",
    border: "#fde68a",
  },
};

const firstValue = (...values) => {
  for (const value of values) {
    if (value === 0) {
      return value;
    }

    if (
      value !== undefined &&
      value !== null &&
      String(value).trim()
    ) {
      return value;
    }
  }

  return "";
};

const asItems = (value) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (Array.isArray(value?.results)) {
    return value.results;
  }

  if (Array.isArray(value?.data)) {
    return value.data;
  }

  return [];
};

const numericValue = (
  value,
  fallback = 0,
) => {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
};

const labelize = (value = "") =>
  String(value)
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase(),
    ) || "—";

const cleanText = (value = "") =>
  String(value || "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();

const formatDuration = (item = {}) => {
  const minimum = numericValue(
    item.min_duration,
  );

  const maximum = numericValue(
    item.max_duration,
  );

  if (!minimum && !maximum) {
    return "Flexible duration";
  }

  const rawUnit = String(
    item.duration_unit || "hour",
  )
    .replaceAll("_", " ")
    .trim();

  const singularUnit = rawUnit.endsWith("s")
    ? rawUnit.slice(0, -1)
    : rawUnit;

  const finalValue = maximum || minimum;

  const range =
    minimum &&
    maximum &&
    minimum !== maximum
      ? `${minimum}–${maximum}`
      : String(finalValue);

  return `${range} ${
    finalValue === 1
      ? singularUnit
      : `${singularUnit}s`
  }`;
};

const getInstructorPerson = (
  mapping = {},
) =>
  mapping.instructor_detail ||
  mapping.instructor ||
  {};

const getInstructorName = (
  mapping = {},
) => {
  const person =
    getInstructorPerson(mapping);

  return firstValue(
    person.display_name,
    person.full_name,
    [
      person.first_name,
      person.last_name,
    ]
      .filter(Boolean)
      .join(" "),
    person.name,
    person.username,
    person.email,
    "SSP Live Instructor",
  );
};

const getInstructorPhoto = (
  mapping = {},
) => {
  const person =
    getInstructorPerson(mapping);

  return firstValue(
    person.trainer_headshot_url,
    person.photo_url,
    person.photo,
    "",
  );
};

const getInstructorRole = (
  mapping = {},
) =>
  firstValue(
    mapping.role_label,
    mapping.role,
    getInstructorPerson(mapping).role,
    "Instructor",
  );

const getTopicContents = (
  topic = {},
) => {
  const values = firstValue(
    topic.content_preview,
    topic.contents,
    [],
  );

  return Array.isArray(values)
    ? [...values].sort(
        (left, right) =>
          numericValue(left.sort_order) -
            numericValue(right.sort_order) ||
          numericValue(left.id) -
            numericValue(right.id),
      )
    : [];
};

const getContentMeta = (
  contentType,
) =>
  CONTENT_TYPE_META[contentType] || {
    label: labelize(
      contentType || "Content",
    ),
    icon: File,
    color: "#475569",
    background: "#f8fafc",
    border: "#e2e8f0",
  };

const getAbsoluteUrl = (url) => {
  if (!url) {
    return "";
  }

  try {
    return new URL(
      url,
      window.location.origin,
    ).href;
  } catch (_error) {
    return String(url);
  }
};

const getEmbeddableVideoUrl = (
  url,
) => {
  if (!url) {
    return "";
  }

  try {
    const parsed = new URL(
      url,
      window.location.origin,
    );

    const host = parsed.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    if (
      host === "youtu.be"
    ) {
      const videoId = parsed.pathname
        .split("/")
        .filter(Boolean)[0];

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : "";
    }

    if (
      host.includes("youtube.com")
    ) {
      if (
        parsed.pathname.startsWith(
          "/embed/",
        )
      ) {
        return parsed.href;
      }

      const videoId =
        parsed.searchParams.get("v") ||
        parsed.pathname
          .split("/")
          .filter(Boolean)
          .at(-1);

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : "";
    }

    if (
      host.includes("vimeo.com")
    ) {
      const videoId = parsed.pathname
        .split("/")
        .filter(Boolean)
        .at(-1);

      return videoId
        ? `https://player.vimeo.com/video/${videoId}`
        : "";
    }

    return "";
  } catch (_error) {
    return "";
  }
};

const getBlobKind = (
  content,
  response,
) => {
  const responseType = String(
    response?.headers?.[
      "content-type"
    ] || "",
  ).toLowerCase();

  if (
    responseType.startsWith("image/")
  ) {
    return "image";
  }

  if (
    responseType.includes("pdf")
  ) {
    return "pdf";
  }

  if (
    responseType.startsWith("video/")
  ) {
    return "video";
  }

  if (
    responseType.startsWith("audio/")
  ) {
    return "audio";
  }

  if (
    ["image", "pdf", "video"].includes(
      content?.content_type,
    )
  ) {
    return content.content_type;
  }

  return "file";
};

const getFallbackFilename = (
  content = {},
) => {
  const title = cleanText(
    content.title || "course-content",
  )
    .replace(/[^a-z0-9-_]+/gi, "-")
    .replace(/^-+|-+$/g, "") ||
    "course-content";

  const extensionMap = {
    pdf: "pdf",
    image: "jpg",
    video: "mp4",
    document: "document",
    download: "file",
  };

  return `${title}.${
    extensionMap[
      content.content_type
    ] || "file"
  }`;
};

function LearningStyles() {
  return (
    <style>{`
      .cp-spin {
        animation: cpSpin .8s linear infinite;
      }

      .cp-icon-btn {
        width: 36px;
        height: 36px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 1px solid rgba(35,83,71,.15);
        border-radius: 11px;
        background: rgba(255,255,255,.88);
        color: #235347;
        cursor: pointer;
      }

      .cp-icon-btn:hover {
        background: #e7f1e8;
      }

      .cp-course-learning-page {
        min-height: calc(100vh - 150px);
        padding-top: 34px;
        padding-bottom: 56px;
      }

      .cp-learning-topbar {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        flex-wrap: wrap;
        margin-bottom: 18px;
      }

      .cp-learning-topbar-actions {
        display: flex;
        align-items: center;
        gap: 9px;
        flex-wrap: wrap;
      }

      .cp-learning-hero {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(230px, 320px);
        gap: 24px;
        align-items: center;
        padding: 26px;
        overflow: hidden;
        border: 1px solid rgba(35, 83, 71, .14);
        border-radius: 28px;
        background:
          radial-gradient(circle at 88% 8%, rgba(142, 182, 155, .28), transparent 34%),
          linear-gradient(135deg, rgba(255,255,255,.96), rgba(231,241,232,.88));
        box-shadow: 0 24px 70px rgba(20,45,39,.10);
        margin-bottom: 20px;
      }

      .cp-learning-hero-copy {
        position: relative;
        z-index: 1;
        min-width: 0;
      }

      .cp-learning-hero-copy h1 {
        margin: 8px 0 10px;
        color: #142d27;
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(2rem, 4vw, 3.3rem);
        line-height: 1.04;
        letter-spacing: -1.6px;
      }

      .cp-learning-hero-copy p {
        max-width: 760px;
        margin: 0;
        color: #5f786f;
        line-height: 1.68;
      }

      .cp-learning-hero-image {
        position: relative;
        min-height: 210px;
        overflow: hidden;
        border-radius: 22px;
        background: linear-gradient(135deg, #1b3f35, #8eb69b);
        box-shadow: 0 20px 50px rgba(20,45,39,.18);
      }

      .cp-learning-hero-image img {
        width: 100%;
        height: 100%;
        min-height: 210px;
        object-fit: cover;
      }

      .cp-learning-hero-image-fallback {
        min-height: 210px;
        display: grid;
        place-items: center;
        color: rgba(255,255,255,.92);
      }

      .cp-learning-stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
        margin-top: 20px;
      }

      .cp-learning-stat {
        display: grid;
        gap: 3px;
        padding: 12px;
        border: 1px solid rgba(35,83,71,.12);
        border-radius: 15px;
        background: rgba(255,255,255,.72);
      }

      .cp-learning-stat small {
        color: #6f8379;
        font-size: 10px;
        font-weight: 900;
        letter-spacing: .55px;
        text-transform: uppercase;
      }

      .cp-learning-stat strong {
        color: #1b3f35;
        font-size: 14px;
      }

      .cp-learning-layout {
        display: grid;
        grid-template-columns: minmax(280px, 340px) minmax(0, 1fr);
        gap: 20px;
        align-items: start;
      }

      .cp-learning-sidebar {
        position: sticky;
        top: 96px;
        max-height: calc(100vh - 118px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid rgba(35,83,71,.14);
        border-radius: 22px;
        background: rgba(255,255,255,.90);
        box-shadow: 0 18px 50px rgba(20,45,39,.08);
      }

      .cp-learning-sidebar-head {
        padding: 16px;
        border-bottom: 1px solid rgba(35,83,71,.11);
        background: rgba(231,241,232,.48);
      }

      .cp-learning-sidebar-head h2 {
        margin: 0;
        color: #1b3f35;
        font-size: 17px;
      }

      .cp-learning-sidebar-head p {
        margin: 4px 0 12px;
        color: #6b7f76;
        font-size: 11px;
      }

      .cp-learning-search {
        position: relative;
      }

      .cp-learning-search svg {
        position: absolute;
        left: 11px;
        top: 50%;
        transform: translateY(-50%);
        color: #6f967a;
        pointer-events: none;
      }

      .cp-learning-search input {
        width: 100%;
        min-height: 40px;
        padding: 8px 10px 8px 34px;
        border: 1px solid rgba(35,83,71,.16);
        border-radius: 12px;
        background: rgba(255,255,255,.92);
        color: #1b3f35;
      }

      .cp-learning-sidebar-scroll {
        min-height: 0;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: #bfd4c5 transparent;
      }

      .cp-learning-module {
        border-bottom: 1px solid rgba(35,83,71,.10);
      }

      .cp-learning-module:last-child {
        border-bottom: 0;
      }

      .cp-learning-module-button {
        width: 100%;
        display: grid;
        grid-template-columns: 34px minmax(0,1fr) auto;
        gap: 10px;
        align-items: center;
        padding: 13px 14px;
        border: 0;
        background: transparent;
        color: #1b3f35;
        text-align: left;
        cursor: pointer;
      }

      .cp-learning-module-button:hover {
        background: rgba(231,241,232,.54);
      }

      .cp-learning-module-number {
        width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        background: #e7f1e8;
        color: #235347;
        font-size: 11px;
        font-weight: 950;
      }

      .cp-learning-module-copy {
        min-width: 0;
      }

      .cp-learning-module-copy strong {
        display: block;
        overflow: hidden;
        color: #1b3f35;
        font-size: 12px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cp-learning-module-copy small {
        display: block;
        margin-top: 2px;
        color: #7b8d85;
        font-size: 10px;
      }

      .cp-learning-module-topics {
        display: grid;
        padding: 0 9px 10px;
      }

      .cp-learning-topic-button {
        width: 100%;
        display: grid;
        grid-template-columns: 28px minmax(0,1fr) auto;
        gap: 9px;
        align-items: center;
        padding: 10px;
        border: 1px solid transparent;
        border-radius: 12px;
        background: transparent;
        color: #526a60;
        text-align: left;
        cursor: pointer;
      }

      .cp-learning-topic-button:hover {
        background: rgba(231,241,232,.50);
        color: #235347;
      }

      .cp-learning-topic-button.active {
        border-color: rgba(35,83,71,.18);
        background: linear-gradient(135deg, #e7f1e8, #f7faf5);
        color: #1b3f35;
        box-shadow: 0 8px 22px rgba(20,45,39,.07);
      }

      .cp-learning-topic-index {
        width: 27px;
        height: 27px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 9px;
        background: rgba(35,83,71,.08);
        color: #235347;
        font-size: 10px;
        font-weight: 900;
      }

      .cp-learning-topic-copy {
        min-width: 0;
      }

      .cp-learning-topic-copy strong {
        display: block;
        overflow: hidden;
        font-size: 11px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cp-learning-topic-copy small {
        display: block;
        margin-top: 2px;
        color: #8a9a93;
        font-size: 9px;
      }

      .cp-learning-main {
        min-width: 0;
        display: grid;
        gap: 16px;
      }

      .cp-learning-topic-card,
      .cp-learning-content-card,
      .cp-learning-instructor-card {
        border: 1px solid rgba(35,83,71,.13);
        border-radius: 22px;
        background: rgba(255,255,255,.92);
        box-shadow: 0 18px 54px rgba(20,45,39,.075);
      }

      .cp-learning-topic-card {
        padding: 22px;
      }

      .cp-learning-topic-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        flex-wrap: wrap;
      }

      .cp-learning-topic-head h2 {
        margin: 6px 0 8px;
        color: #142d27;
        font-family: "Fraunces", Georgia, serif;
        font-size: clamp(1.65rem, 3vw, 2.35rem);
        line-height: 1.08;
      }

      .cp-learning-topic-head p {
        max-width: 760px;
        margin: 0;
        color: #60776d;
        line-height: 1.65;
      }

      .cp-learning-topic-nav {
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
      }

      .cp-learning-content-list {
        display: grid;
        gap: 14px;
      }

      .cp-learning-content-card {
        overflow: hidden;
      }

      .cp-learning-content-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        flex-wrap: wrap;
        padding: 17px 18px;
        border-bottom: 1px solid rgba(35,83,71,.10);
        background: rgba(247,250,245,.68);
      }

      .cp-learning-content-title {
        min-width: 0;
        display: flex;
        align-items: flex-start;
        gap: 11px;
      }

      .cp-learning-content-icon {
        width: 38px;
        height: 38px;
        flex: 0 0 38px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 1px solid;
        border-radius: 12px;
      }

      .cp-learning-content-title h3 {
        margin: 0;
        color: #1b3f35;
        font-family: "Plus Jakarta Sans", Inter, sans-serif;
        font-size: 15px;
        line-height: 1.35;
      }

      .cp-learning-content-title p {
        max-width: 700px;
        margin: 5px 0 0;
        color: #6b7f76;
        font-size: 12px;
        line-height: 1.55;
      }

      .cp-learning-content-actions {
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
      }

      .cp-learning-content-body {
        padding: 18px;
      }

      .cp-learning-text-content {
        margin: 0;
        color: #334d43;
        font-family: "Plus Jakarta Sans", Inter, sans-serif;
        font-size: 14px;
        line-height: 1.82;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      .cp-learning-media-shell {
        overflow: hidden;
        border: 1px solid rgba(35,83,71,.13);
        border-radius: 16px;
        background: #10231e;
      }

      .cp-learning-media-shell iframe,
      .cp-learning-media-shell video,
      .cp-learning-media-shell img {
        display: block;
        width: 100%;
        border: 0;
      }

      .cp-learning-media-shell iframe {
        min-height: min(66vh, 620px);
        background: #fff;
      }

      .cp-learning-media-shell video {
        max-height: 650px;
        background: #000;
      }

      .cp-learning-media-shell img {
        max-height: 680px;
        object-fit: contain;
        background: #f8fafc;
      }

      .cp-learning-external-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
        padding: 16px;
        border: 1px solid rgba(35,83,71,.14);
        border-radius: 15px;
        background: #f7faf5;
      }

      .cp-learning-external-card strong {
        display: block;
        color: #1b3f35;
        font-size: 13px;
      }

      .cp-learning-external-card small {
        display: block;
        max-width: 680px;
        margin-top: 4px;
        overflow: hidden;
        color: #71857b;
        font-size: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cp-learning-file-placeholder {
        display: grid;
        place-items: center;
        gap: 9px;
        min-height: 170px;
        padding: 24px;
        border: 1px dashed rgba(35,83,71,.20);
        border-radius: 16px;
        background: #f8fbf7;
        color: #60776d;
        text-align: center;
      }

      .cp-learning-file-placeholder strong {
        color: #235347;
      }

      .cp-learning-instructors {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 10px;
      }

      .cp-learning-instructor-card {
        display: grid;
        grid-template-columns: 44px minmax(0,1fr);
        gap: 11px;
        align-items: center;
        padding: 12px;
      }

      .cp-learning-instructor-card img,
      .cp-learning-instructor-avatar {
        width: 44px;
        height: 44px;
        border-radius: 14px;
        object-fit: cover;
      }

      .cp-learning-instructor-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: #e7f1e8;
        color: #235347;
      }

      .cp-learning-instructor-card strong {
        display: block;
        overflow: hidden;
        color: #1b3f35;
        font-size: 12px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cp-learning-instructor-card small {
        display: block;
        margin-top: 3px;
        color: #72867c;
        font-size: 10px;
      }

      .cp-learning-mobile-curriculum {
        display: none;
      }

      .cp-learning-sidebar-overlay {
        display: none;
      }

      @media (max-width: 1040px) {
        .cp-learning-hero {
          grid-template-columns: minmax(0,1fr) 260px;
        }

        .cp-learning-stats {
          grid-template-columns: repeat(2, minmax(0,1fr));
        }

        .cp-learning-layout {
          grid-template-columns: 290px minmax(0,1fr);
        }
      }

      @media (max-width: 820px) {
        .cp-learning-hero {
          grid-template-columns: minmax(0,1fr);
        }

        .cp-learning-hero-image {
          min-height: 230px;
        }

        .cp-learning-layout {
          grid-template-columns: minmax(0,1fr);
        }

        .cp-learning-sidebar {
          position: fixed;
          inset: 0 auto 0 0;
          z-index: 210;
          width: min(360px, calc(100vw - 42px));
          max-height: none;
          border-radius: 0 22px 22px 0;
          transform: translateX(-105%);
          transition: transform .24s cubic-bezier(.16,1,.3,1);
          box-shadow: 28px 0 90px rgba(20,45,39,.24);
        }

        .cp-learning-sidebar.open {
          transform: translateX(0);
        }

        .cp-learning-sidebar-overlay {
          position: fixed;
          inset: 0;
          z-index: 205;
          display: block;
          border: 0;
          background: rgba(20,45,39,.48);
          backdrop-filter: blur(4px);
        }

        .cp-learning-mobile-curriculum {
          display: inline-flex;
        }
      }

      @media (max-width: 560px) {
        .cp-course-learning-page {
          padding-top: 20px;
        }

        .cp-learning-hero,
        .cp-learning-topic-card {
          padding: 17px;
          border-radius: 20px;
        }

        .cp-learning-stats {
          grid-template-columns: minmax(0,1fr);
        }

        .cp-learning-content-head,
        .cp-learning-content-body {
          padding: 14px;
        }

        .cp-learning-content-actions,
        .cp-learning-content-actions > * {
          width: 100%;
        }

        .cp-learning-topic-nav,
        .cp-learning-topic-nav > * {
          width: 100%;
        }

        .cp-learning-media-shell iframe {
          min-height: 420px;
        }
      }
    `}</style>
  );
}

function ContentTypeBadge({
  contentType,
}) {
  const meta =
    getContentMeta(contentType);

  const Icon = meta.icon;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        width: "fit-content",
        padding: "5px 8px",
        border: `1px solid ${meta.border}`,
        borderRadius: 999,
        background: meta.background,
        color: meta.color,
        fontSize: 10,
        fontWeight: 900,
        whiteSpace: "nowrap",
      }}
    >
      <Icon size={11} />

      {meta.label}
    </span>
  );
}

function InstructorCard({
  mapping,
}) {
  const photo =
    getInstructorPhoto(mapping);

  const name =
    getInstructorName(mapping);

  return (
    <article className="cp-learning-instructor-card">
      {photo ? (
        <img
          src={photo}
          alt={name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display =
              "none";
          }}
        />
      ) : (
        <span className="cp-learning-instructor-avatar">
          <UserRound size={19} />
        </span>
      )}

      <span
        style={{
          minWidth: 0,
        }}
      >
        <strong>{name}</strong>

        <small>
          {getInstructorRole(mapping)}
        </small>
      </span>
    </article>
  );
}

function ContentRenderer({
  content,
  preview,
  previewLoading,
  onPreview,
  onDownload,
  downloading,
}) {
  const contentType =
    content.content_type;

  const externalUrl =
    getAbsoluteUrl(
      content.external_url,
    );

  const embedUrl =
    contentType === "video"
      ? getEmbeddableVideoUrl(
          externalUrl,
        )
      : "";

  if (contentType === "text") {
    return (
      <p className="cp-learning-text-content">
        {content.text_content ||
          content.description ||
          "No lesson notes were added."}
      </p>
    );
  }

  if (
    contentType === "video" &&
    embedUrl
  ) {
    return (
      <div className="cp-learning-media-shell">
        <iframe
          src={embedUrl}
          title={
            content.title ||
            "Course video"
          }
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  if (
    contentType === "video" &&
    externalUrl
  ) {
    return (
      <div className="cp-learning-external-card">
        <span>
          <strong>
            Open this video in a new tab
          </strong>

          <small>
            {externalUrl}
          </small>
        </span>

        <a
          className="cp-btn cp-btn-solid"
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MonitorPlay size={15} />
          Watch Video
          <ExternalLink size={14} />
        </a>
      </div>
    );
  }

  if (
    contentType === "image" &&
    externalUrl &&
    !content.has_file
  ) {
    return (
      <div className="cp-learning-media-shell">
        <img
          src={externalUrl}
          alt={
            content.title ||
            "Course content"
          }
          loading="lazy"
        />
      </div>
    );
  }

  if (
    contentType === "external_link" &&
    externalUrl
  ) {
    return (
      <div className="cp-learning-external-card">
        <span>
          <strong>
            Continue to the external resource
          </strong>

          <small>
            {externalUrl}
          </small>
        </span>

        <a
          className="cp-btn cp-btn-solid"
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={15} />
          Open Resource
        </a>
      </div>
    );
  }

  if (preview?.url) {
    if (
      preview.kind === "image"
    ) {
      return (
        <div className="cp-learning-media-shell">
          <img
            src={preview.url}
            alt={
              content.title ||
              "Course image"
            }
          />
        </div>
      );
    }

    if (
      preview.kind === "pdf"
    ) {
      return (
        <div className="cp-learning-media-shell">
          <iframe
            src={preview.url}
            title={
              content.title ||
              "Course PDF"
            }
          />
        </div>
      );
    }

    if (
      preview.kind === "video"
    ) {
      return (
        <div className="cp-learning-media-shell">
          <video
            src={preview.url}
            controls
            controlsList={
              content.is_downloadable
                ? undefined
                : "nodownload"
            }
          >
            Your browser does not support this video.
          </video>
        </div>
      );
    }
  }

  if (
    externalUrl &&
    !content.has_file
  ) {
    return (
      <div className="cp-learning-external-card">
        <span>
          <strong>
            Open the attached resource
          </strong>

          <small>
            {externalUrl}
          </small>
        </span>

        <a
          className="cp-btn cp-btn-solid"
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={15} />
          Open Resource
        </a>
      </div>
    );
  }

  if (content.has_file) {
    return (
      <div className="cp-learning-file-placeholder">
        {previewLoading ? (
          <LoaderCircle
            size={30}
            className="cp-spin"
          />
        ) : contentType === "image" ? (
          <FileImage size={34} />
        ) : (
          <FileText size={34} />
        )}

        <strong>
          {previewLoading
            ? "Preparing secure preview..."
            : "Protected Course file"}
        </strong>

        <span>
          {previewLoading
            ? "The file is being loaded through your approved Course access."
            : "Open the file securely or download it when downloads are allowed."}
        </span>

        {!previewLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent:
                "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            {[
              "image",
              "pdf",
              "video",
              "document",
            ].includes(
              contentType,
            ) ? (
              <button
                className="cp-btn cp-btn-solid"
                type="button"
                onClick={() =>
                  onPreview(content)
                }
              >
                <MonitorPlay size={15} />
                Secure Preview
              </button>
            ) : null}

            {content.is_downloadable ? (
              <button
                className="cp-btn cp-btn-light"
                type="button"
                disabled={downloading}
                onClick={() =>
                  onDownload(content)
                }
              >
                {downloading ? (
                  <LoaderCircle
                    size={15}
                    className="cp-spin"
                  />
                ) : (
                  <Download size={15} />
                )}

                {downloading
                  ? "Downloading..."
                  : "Download File"}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="cp-learning-file-placeholder">
      <File size={32} />

      <strong>
        Content unavailable
      </strong>

      <span>
        This learning item does not contain text, a file, or an external link.
      </span>
    </div>
  );
}

function LearningContentCard({
  content,
  index,
  preview,
  previewLoading,
  onPreview,
  onClearPreview,
  onDownload,
  downloading,
}) {
  const meta =
    getContentMeta(
      content.content_type,
    );

  const Icon = meta.icon;

  return (
    <AnimIn delay={index * 0.045}>
      <motion.article
        className="cp-learning-content-card"
        initial={{
          opacity: 0,
          y: 12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <header className="cp-learning-content-head">
          <div className="cp-learning-content-title">
            <span
              className="cp-learning-content-icon"
              style={{
                color: meta.color,
                background:
                  meta.background,
                borderColor:
                  meta.border,
              }}
            >
              <Icon size={18} />
            </span>

            <div>
              <h3>
                {content.title ||
                  `Learning Content ${
                    index + 1
                  }`}
              </h3>

              {content.description ? (
                <p>
                  {content.description}
                </p>
              ) : null}
            </div>
          </div>

          <div className="cp-learning-content-actions">
            <ContentTypeBadge
              contentType={
                content.content_type
              }
            />

            {preview?.url ? (
              <button
                className="cp-btn cp-btn-light cp-small-link"
                type="button"
                onClick={() =>
                  onClearPreview(
                    content.id,
                  )
                }
              >
                <X size={14} />
                Close Preview
              </button>
            ) : null}

            {content.has_file &&
            content.is_downloadable ? (
              <button
                className="cp-btn cp-btn-light cp-small-link"
                type="button"
                disabled={downloading}
                onClick={() =>
                  onDownload(content)
                }
              >
                {downloading ? (
                  <LoaderCircle
                    size={14}
                    className="cp-spin"
                  />
                ) : (
                  <Download size={14} />
                )}

                {downloading
                  ? "Downloading..."
                  : "Download"}
              </button>
            ) : null}
          </div>
        </header>

        <div className="cp-learning-content-body">
          <ContentRenderer
            content={content}
            preview={preview}
            previewLoading={
              previewLoading
            }
            onPreview={onPreview}
            onDownload={onDownload}
            downloading={
              downloading
            }
          />
        </div>
      </motion.article>
    </AnimIn>
  );
}

export function CourseLearningPage({
  detailId,
  enrollmentId,
  setPage,
  student,
}) {
  const navigate =
    useNavigate();

  const resolvedEnrollmentId =
    enrollmentId ||
    detailId ||
    "";

  const currentStudent =
    student ||
    getStoredStudent();

  const [payload, setPayload] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const [accessState, setAccessState] =
    useState(null);

  const [selectedTopicId, setSelectedTopicId] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [openModules, setOpenModules] =
    useState(() => new Set());

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [previews, setPreviews] =
    useState({});

  const [previewLoadingIds, setPreviewLoadingIds] =
    useState(() => new Set());

  const [downloadingIds, setDownloadingIds] =
    useState(() => new Set());

  const contentTopRef =
    useRef(null);

  const objectUrlsRef =
    useRef(new Map());

  useEffect(() => {
    if (!currentStudent) {
      navigate(
        "/login",
        {
          replace: true,
          state: {
            from: `/student/my-courses/${resolvedEnrollmentId}/learning`,
          },
        },
      );
    }
  }, [
    currentStudent,
    navigate,
    resolvedEnrollmentId,
  ]);

  useEffect(
    () => () => {
      objectUrlsRef.current.forEach(
        (url) => {
          URL.revokeObjectURL(url);
        },
      );

      objectUrlsRef.current.clear();
    },
    [],
  );

  const course =
    payload?.course || {};

  const curriculum =
    useMemo(
      () =>
        asItems(
          course.curriculum,
        )
          .map((module) => ({
            ...module,
            topics: asItems(
              module.topics,
            )
              .map((topic) => ({
                ...topic,
                content_preview:
                  getTopicContents(
                    topic,
                  ),
              }))
              .sort(
                (left, right) =>
                  numericValue(
                    left.sort_order,
                  ) -
                    numericValue(
                      right.sort_order,
                    ) ||
                  numericValue(
                    left.id,
                  ) -
                    numericValue(
                      right.id,
                    ),
              ),
          }))
          .sort(
            (left, right) =>
              numericValue(
                left.sort_order,
              ) -
                numericValue(
                  right.sort_order,
                ) ||
              numericValue(left.id) -
                numericValue(
                  right.id,
                ),
          ),
      [course.curriculum],
    );

  const flatTopics =
    useMemo(() => {
      const values = [];

      curriculum.forEach(
        (module, moduleIndex) => {
          module.topics.forEach(
            (topic, topicIndex) => {
              values.push({
                ...topic,
                module,
                moduleIndex,
                topicIndex,
                globalIndex:
                  values.length,
              });
            },
          );
        },
      );

      return values;
    }, [curriculum]);

  const totalContents =
    useMemo(
      () =>
        flatTopics.reduce(
          (total, topic) =>
            total +
            getTopicContents(
              topic,
            ).length,
          0,
        ),
      [flatTopics],
    );

  const filteredCurriculum =
    useMemo(() => {
      const term = search
        .trim()
        .toLowerCase();

      if (!term) {
        return curriculum;
      }

      return curriculum
        .map((module) => {
          const moduleMatches = [
            module.name,
            module.description,
          ].some((value) =>
            cleanText(value)
              .toLowerCase()
              .includes(term),
          );

          const topics =
            module.topics.filter(
              (topic) => {
                if (moduleMatches) {
                  return true;
                }

                const topicMatches = [
                  topic.name,
                  topic.description,
                ].some((value) =>
                  cleanText(value)
                    .toLowerCase()
                    .includes(term),
                );

                const contentMatches =
                  getTopicContents(
                    topic,
                  ).some((content) =>
                    [
                      content.title,
                      content.description,
                      content.text_content,
                    ].some((value) =>
                      cleanText(value)
                        .toLowerCase()
                        .includes(term),
                    ),
                  );

                return (
                  topicMatches ||
                  contentMatches
                );
              },
            );

          return {
            ...module,
            topics,
          };
        })
        .filter(
          (module) =>
            module.topics.length,
        );
    }, [curriculum, search]);

  const selectedTopic =
    useMemo(
      () =>
        flatTopics.find(
          (topic) =>
            String(topic.id) ===
            String(
              selectedTopicId,
            ),
        ) ||
        flatTopics[0] ||
        null,
      [
        flatTopics,
        selectedTopicId,
      ],
    );

  const selectedTopicPosition =
    useMemo(
      () =>
        selectedTopic
          ? flatTopics.findIndex(
              (topic) =>
                String(topic.id) ===
                String(
                  selectedTopic.id,
                ),
            )
          : -1,
      [
        flatTopics,
        selectedTopic,
      ],
    );

  const selectedContents =
    useMemo(
      () =>
        selectedTopic
          ? getTopicContents(
              selectedTopic,
            )
          : [],
      [selectedTopic],
    );

  const instructors =
    asItems(course.instructors);

  const loadLearning =
    useCallback(
      async ({
        showRefresh = false,
      } = {}) => {
        if (
          !currentStudent ||
          !resolvedEnrollmentId
        ) {
          return;
        }

        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setMessage("");
        setSuccessMessage("");
        setAccessState(null);

        try {
          const { data } =
            await studentCourseApi.learning(
              resolvedEnrollmentId,
            );

          setPayload(data || null);
        } catch (error) {
          const responseData =
            error?.response?.data ||
            null;

          setPayload(null);

          setAccessState(
            responseData
              ? {
                  detail:
                    responseData.detail,
                  enrollment_status:
                    responseData.enrollment_status,
                  payment_status:
                    responseData.payment_status,
                  has_content_access:
                    responseData.has_content_access,
                }
              : null,
          );

          setMessage(
            getApiErrorMessage(
              error,
              "Could not load protected Course content.",
            ),
          );
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      },
      [
        currentStudent,
        resolvedEnrollmentId,
      ],
    );

  useEffect(() => {
    loadLearning();
  }, [loadLearning]);

  useEffect(() => {
    if (
      flatTopics.length &&
      !flatTopics.some(
        (topic) =>
          String(topic.id) ===
          String(
            selectedTopicId,
          ),
      )
    ) {
      setSelectedTopicId(
        flatTopics[0].id,
      );
    }
  }, [
    flatTopics,
    selectedTopicId,
  ]);

  useEffect(() => {
    if (!curriculum.length) {
      return;
    }

    setOpenModules(
      new Set(
        curriculum.map(
          (module) =>
            String(module.id),
        ),
      ),
    );
  }, [curriculum]);

  const selectTopic = (
    topic,
  ) => {
    setSelectedTopicId(topic.id);
    setSidebarOpen(false);

    window.requestAnimationFrame(
      () => {
        contentTopRef.current?.scrollIntoView(
          {
            behavior: "smooth",
            block: "start",
          },
        );
      },
    );
  };

  const toggleModule = (
    moduleId,
  ) => {
    setOpenModules(
      (current) => {
        const next =
          new Set(current);

        const key =
          String(moduleId);

        if (next.has(key)) {
          next.delete(key);
        } else {
          next.add(key);
        }

        return next;
      },
    );
  };

  const goToPreviousTopic =
    () => {
      if (
        selectedTopicPosition <= 0
      ) {
        return;
      }

      selectTopic(
        flatTopics[
          selectedTopicPosition - 1
        ],
      );
    };

  const goToNextTopic = () => {
    if (
      selectedTopicPosition < 0 ||
      selectedTopicPosition >=
        flatTopics.length - 1
    ) {
      return;
    }

    selectTopic(
      flatTopics[
        selectedTopicPosition + 1
      ],
    );
  };

  const clearPreview = (
    contentId,
  ) => {
    const currentUrl =
      objectUrlsRef.current.get(
        contentId,
      );

    if (currentUrl) {
      URL.revokeObjectURL(
        currentUrl,
      );

      objectUrlsRef.current.delete(
        contentId,
      );
    }

    setPreviews(
      (current) => {
        const next = {
          ...current,
        };

        delete next[contentId];

        return next;
      },
    );
  };

  const previewContent =
    async (content) => {
      if (!content?.id) {
        return;
      }

      if (
        previews[content.id]?.url
      ) {
        return;
      }

      setMessage("");
      setSuccessMessage("");

      setPreviewLoadingIds(
        (current) => {
          const next =
            new Set(current);

          next.add(content.id);

          return next;
        },
      );

      try {
        const response =
          await studentCourseApi.downloadContent(
            content.id,
          );

        const blob =
          response.data instanceof Blob
            ? response.data
            : new Blob([
                response.data,
              ]);

        const objectUrl =
          URL.createObjectURL(blob);

        const oldUrl =
          objectUrlsRef.current.get(
            content.id,
          );

        if (oldUrl) {
          URL.revokeObjectURL(
            oldUrl,
          );
        }

        objectUrlsRef.current.set(
          content.id,
          objectUrl,
        );

        setPreviews(
          (current) => ({
            ...current,
            [content.id]: {
              url: objectUrl,
              kind: getBlobKind(
                content,
                response,
              ),
              contentType:
                response?.headers?.[
                  "content-type"
                ] || "",
            },
          }),
        );
      } catch (error) {
        setMessage(
          getApiErrorMessage(
            error,
            "Could not open this protected Course file.",
          ),
        );
      } finally {
        setPreviewLoadingIds(
          (current) => {
            const next =
              new Set(current);

            next.delete(
              content.id,
            );

            return next;
          },
        );
      }
    };

  const downloadContent =
    async (content) => {
      if (!content?.id) {
        return;
      }

      setMessage("");
      setSuccessMessage("");

      setDownloadingIds(
        (current) => {
          const next =
            new Set(current);

          next.add(content.id);

          return next;
        },
      );

      try {
        const response =
          await studentCourseApi.downloadContent(
            content.id,
          );

        const filename =
          saveBlobResponse(
            response,
            getFallbackFilename(
              content,
            ),
          );

        setSuccessMessage(
          `${filename} downloaded successfully.`,
        );
      } catch (error) {
        setMessage(
          getApiErrorMessage(
            error,
            "Could not download this protected Course file.",
          ),
        );
      } finally {
        setDownloadingIds(
          (current) => {
            const next =
              new Set(current);

            next.delete(
              content.id,
            );

            return next;
          },
        );
      }
    };

  const backToCourses = () => {
    if (
      typeof setPage ===
      "function"
    ) {
      setPage("my-courses");
      return;
    }

    navigate(
      "/student/my-courses",
    );
  };

  const openEnrollment = () => {
    navigate(
      `/student/my-courses/${encodeURIComponent(
        String(
          resolvedEnrollmentId,
        ),
      )}`,
    );
  };

  if (!currentStudent) {
    return (
      <main className="cp-section cp-course-learning-page">
        <LearningStyles />

        <div className="cp-container">
          <LoaderBlock label="Redirecting to login..." />
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="cp-section cp-course-learning-page">
        <LearningStyles />

        <div className="cp-container">
          <LoaderBlock label="Loading your protected Course content..." />
        </div>
      </main>
    );
  }

  if (!payload?.has_content_access) {
    return (
      <main className="cp-section cp-course-learning-page">
        <LearningStyles />

        <div className="cp-container">
          <AnimIn>
            <button
              className="cp-btn cp-btn-light"
              type="button"
              onClick={
                backToCourses
              }
            >
              <ArrowLeft size={15} />
              My Courses
            </button>
          </AnimIn>

          <AnimIn delay={0.08}>
            <section
              style={{
                maxWidth: 700,
                display: "grid",
                placeItems: "center",
                gap: 14,
                margin: "30px auto 0",
                padding: 32,
                border: "1px solid #fed7aa",
                borderRadius: 24,
                background: "#fff7ed",
                color: "#9a3412",
                textAlign: "center",
                boxShadow: "0 22px 60px rgba(154,52,18,.08)",
              }}
            >
              <span
                style={{
                  width: 58,
                  height: 58,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 18,
                  background: "#ffedd5",
                }}
              >
                <LockKeyhole size={28} />
              </span>

              <div>
                <h1
                  style={{
                    margin: "0 0 8px",
                    color: "#9a3412",
                    fontFamily: '"Fraunces", Georgia, serif',
                  }}
                >
                  Course Content Locked
                </h1>

                <p
                  style={{
                    margin: 0,
                    lineHeight: 1.65,
                  }}
                >
                  {accessState?.detail ||
                    message ||
                    "Approved Course enrollment is required to view protected content."}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 9,
                  flexWrap: "wrap",
                }}
              >
                {accessState?.enrollment_status ? (
                  <span className="cp-class-tag">
                    Enrollment: {labelize(accessState.enrollment_status)}
                  </span>
                ) : null}

                {accessState?.payment_status ? (
                  <span className="cp-class-tag">
                    Payment: {labelize(accessState.payment_status)}
                  </span>
                ) : null}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 9,
                  flexWrap: "wrap",
                }}
              >
                <button
                  className="cp-btn cp-btn-solid"
                  type="button"
                  onClick={
                    openEnrollment
                  }
                >
                  View Enrollment
                  <ArrowRight size={15} />
                </button>

                <button
                  className="cp-btn cp-btn-light"
                  type="button"
                  disabled={refreshing}
                  onClick={() =>
                    loadLearning({
                      showRefresh: true,
                    })
                  }
                >
                  <RefreshCw size={15} />
                  {refreshing
                    ? "Checking..."
                    : "Check Access Again"}
                </button>
              </div>
            </section>
          </AnimIn>
        </div>
      </main>
    );
  }

  return (
    <main className="cp-section cp-course-learning-page">
      <LearningStyles />

      {sidebarOpen ? (
        <button
          className="cp-learning-sidebar-overlay"
          type="button"
          aria-label="Close curriculum"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      ) : null}

      <div className="cp-container">
        <AnimIn>
          <div className="cp-learning-topbar">
            <button
              className="cp-btn cp-btn-light"
              type="button"
              onClick={
                backToCourses
              }
            >
              <ArrowLeft size={15} />
              My Courses
            </button>

            <div className="cp-learning-topbar-actions">
              <button
                className="cp-btn cp-btn-light cp-learning-mobile-curriculum"
                type="button"
                onClick={() =>
                  setSidebarOpen(true)
                }
              >
                <Menu size={15} />
                Curriculum
              </button>

              <button
                className="cp-btn cp-btn-light"
                type="button"
                onClick={
                  openEnrollment
                }
              >
                <ShieldCheck size={15} />
                Enrollment
              </button>

              <button
                className="cp-btn cp-btn-light"
                type="button"
                disabled={refreshing}
                onClick={() =>
                  loadLearning({
                    showRefresh: true,
                  })
                }
              >
                <RefreshCw size={15} />
                {refreshing
                  ? "Refreshing..."
                  : "Refresh"}
              </button>
            </div>
          </div>
        </AnimIn>

        <InlineMessage type="error">
          {message}
        </InlineMessage>

        <InlineMessage type="success">
          {successMessage}
        </InlineMessage>

        <AnimIn delay={0.05}>
          <section className="cp-learning-hero">
            <div className="cp-learning-hero-copy">
              <span className="cp-section-label">
                <ShieldCheck size={13} />
                Protected Course Access
              </span>

              <h1>
                {course.name ||
                  "Course Learning"}
              </h1>

              <p>
                {course.description ||
                  "Continue through your approved Course curriculum and protected learning resources."}
              </p>

              <div className="cp-learning-stats">
                <div className="cp-learning-stat">
                  <small>Course Code</small>
                  <strong>
                    {course.code || "—"}
                  </strong>
                </div>

                <div className="cp-learning-stat">
                  <small>Duration</small>
                  <strong>
                    {formatDuration(course)}
                  </strong>
                </div>

                <div className="cp-learning-stat">
                  <small>Curriculum</small>
                  <strong>
                    {curriculum.length} Modules · {flatTopics.length} Topics
                  </strong>
                </div>

                <div className="cp-learning-stat">
                  <small>Resources</small>
                  <strong>
                    {totalContents} Protected Items
                  </strong>
                </div>
              </div>
            </div>

            <div className="cp-learning-hero-image">
              {course.thumbnail_url ? (
                <img
                  src={course.thumbnail_url}
                  alt={`${course.name || "Course"} thumbnail`}
                  onError={(event) => {
                    event.currentTarget.style.display =
                      "none";
                  }}
                />
              ) : (
                <div className="cp-learning-hero-image-fallback">
                  <GraduationCap
                    size={72}
                    strokeWidth={1.25}
                  />
                </div>
              )}
            </div>
          </section>
        </AnimIn>

        <div className="cp-learning-layout">
          <aside
            className={`cp-learning-sidebar ${
              sidebarOpen ? "open" : ""
            }`}
          >
            <header className="cp-learning-sidebar-head">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 10,
                }}
              >
                <div>
                  <h2>Course Curriculum</h2>
                  <p>
                    {flatTopics.length} Topics · {totalContents} Resources
                  </p>
                </div>

                <button
                  className="cp-icon-btn cp-learning-mobile-curriculum"
                  type="button"
                  aria-label="Close curriculum"
                  onClick={() =>
                    setSidebarOpen(false)
                  }
                >
                  <X size={16} />
                </button>
              </div>

              <label className="cp-learning-search">
                <Search size={14} />

                <input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value,
                    )
                  }
                  placeholder="Search Topics or content..."
                />
              </label>
            </header>

            <div className="cp-learning-sidebar-scroll">
              {!filteredCurriculum.length ? (
                <div
                  style={{
                    padding: 20,
                    color: "#71857b",
                    fontSize: 12,
                    textAlign: "center",
                  }}
                >
                  No matching Topics found.
                </div>
              ) : (
                filteredCurriculum.map(
                  (module, moduleIndex) => {
                    const moduleKey =
                      String(module.id);

                    const isOpen =
                      openModules.has(
                        moduleKey,
                      );

                    return (
                      <section
                        className="cp-learning-module"
                        key={module.id || moduleIndex}
                      >
                        <button
                          className="cp-learning-module-button"
                          type="button"
                          onClick={() =>
                            toggleModule(
                              module.id,
                            )
                          }
                        >
                          <span className="cp-learning-module-number">
                            {moduleIndex + 1}
                          </span>

                          <span className="cp-learning-module-copy">
                            <strong>
                              {module.name ||
                                `Module ${moduleIndex + 1}`}
                            </strong>

                            <small>
                              {module.topics.length} Topics · {formatDuration(module)}
                            </small>
                          </span>

                          <ChevronDown
                            size={15}
                            style={{
                              transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                              transition: "transform .18s ease",
                            }}
                          />
                        </button>

                        {isOpen ? (
                          <div className="cp-learning-module-topics">
                            {module.topics.map(
                              (topic, topicIndex) => {
                                const active =
                                  String(topic.id) ===
                                  String(
                                    selectedTopic?.id,
                                  );

                                const contentCount =
                                  getTopicContents(
                                    topic,
                                  ).length;

                                return (
                                  <button
                                    className={`cp-learning-topic-button ${
                                      active ? "active" : ""
                                    }`}
                                    type="button"
                                    key={topic.id || topicIndex}
                                    onClick={() =>
                                      selectTopic(topic)
                                    }
                                  >
                                    <span className="cp-learning-topic-index">
                                      {topicIndex + 1}
                                    </span>

                                    <span className="cp-learning-topic-copy">
                                      <strong>
                                        {topic.name ||
                                          `Topic ${topicIndex + 1}`}
                                      </strong>

                                      <small>
                                        {contentCount} Resources · {formatDuration(topic)}
                                      </small>
                                    </span>

                                    {active ? (
                                      <CheckCircle2
                                        size={14}
                                        color="#047857"
                                      />
                                    ) : (
                                      <ChevronRight size={14} />
                                    )}
                                  </button>
                                );
                              },
                            )}
                          </div>
                        ) : null}
                      </section>
                    );
                  },
                )
              )}
            </div>
          </aside>

          <section
            className="cp-learning-main"
            ref={contentTopRef}
          >
            {selectedTopic ? (
              <>
                <AnimIn>
                  <article className="cp-learning-topic-card">
                    <div className="cp-learning-topic-head">
                      <div>
                        <span className="cp-section-label">
                          <Layers3 size={13} />
                          Module {selectedTopic.moduleIndex + 1} · Topic {selectedTopic.topicIndex + 1}
                        </span>

                        <h2>
                          {selectedTopic.name ||
                            "Course Topic"}
                        </h2>

                        <p>
                          {selectedTopic.description ||
                            "Review the protected learning resources included in this Topic."}
                        </p>

                        <div
                          style={{
                            display: "flex",
                            gap: 7,
                            flexWrap: "wrap",
                            marginTop: 12,
                          }}
                        >
                          <span className="cp-class-tag">
                            {formatDuration(selectedTopic)}
                          </span>

                          <span className="cp-class-tag">
                            {selectedContents.length} Resources
                          </span>

                          {selectedTopic.is_required ? (
                            <span className="cp-class-tag">
                              Required Topic
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <div className="cp-learning-topic-nav">
                        <button
                          className="cp-btn cp-btn-light cp-small-link"
                          type="button"
                          disabled={
                            selectedTopicPosition <= 0
                          }
                          onClick={
                            goToPreviousTopic
                          }
                        >
                          <ChevronLeft size={15} />
                          Previous
                        </button>

                        <button
                          className="cp-btn cp-btn-solid cp-small-link"
                          type="button"
                          disabled={
                            selectedTopicPosition < 0 ||
                            selectedTopicPosition >=
                              flatTopics.length - 1
                          }
                          onClick={
                            goToNextTopic
                          }
                        >
                          Next Topic
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                </AnimIn>

                {selectedContents.length ? (
                  <div className="cp-learning-content-list">
                    {selectedContents.map(
                      (content, index) => (
                        <LearningContentCard
                          key={content.id || index}
                          content={content}
                          index={index}
                          preview={
                            previews[content.id]
                          }
                          previewLoading={
                            previewLoadingIds.has(
                              content.id,
                            )
                          }
                          onPreview={
                            previewContent
                          }
                          onClearPreview={
                            clearPreview
                          }
                          onDownload={
                            downloadContent
                          }
                          downloading={
                            downloadingIds.has(
                              content.id,
                            )
                          }
                        />
                      ),
                    )}
                  </div>
                ) : (
                  <EmptyBlock
                    title="No learning resources"
                    text="This Topic is part of the Course curriculum, but no active protected content has been added yet."
                  />
                )}

                <div
                  className="cp-learning-topic-card"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    className="cp-btn cp-btn-light"
                    type="button"
                    disabled={
                      selectedTopicPosition <= 0
                    }
                    onClick={
                      goToPreviousTopic
                    }
                  >
                    <ChevronLeft size={15} />
                    Previous Topic
                  </button>

                  <span
                    style={{
                      color: "#71857b",
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    Topic {selectedTopicPosition + 1} of {flatTopics.length}
                  </span>

                  <button
                    className="cp-btn cp-btn-solid"
                    type="button"
                    disabled={
                      selectedTopicPosition < 0 ||
                      selectedTopicPosition >=
                        flatTopics.length - 1
                    }
                    onClick={
                      goToNextTopic
                    }
                  >
                    Next Topic
                    <ChevronRight size={15} />
                  </button>
                </div>
              </>
            ) : (
              <EmptyBlock
                title="No Course curriculum"
                text="This Course does not currently contain active Modules and Topics."
              />
            )}

            {instructors.length ? (
              <AnimIn delay={0.08}>
                <section className="cp-learning-topic-card">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 13,
                    }}
                  >
                    <UserRound
                      size={18}
                      color="#235347"
                    />

                    <h2
                      style={{
                        margin: 0,
                        color: "#1b3f35",
                        fontSize: 17,
                      }}
                    >
                      Course Instructors
                    </h2>
                  </div>

                  <div className="cp-learning-instructors">
                    {instructors.map(
                      (mapping, index) => (
                        <InstructorCard
                          key={mapping.id || index}
                          mapping={mapping}
                        />
                      ),
                    )}
                  </div>
                </section>
              </AnimIn>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}

export default CourseLearningPage;
