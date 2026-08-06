import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  routeForPage,
} from "./sessionUtils.js";

import {
  Theme4,
} from "./Theme4.jsx";

const PAGE_ROUTES = {
  home: "/",

  courses: "/courses",

  masterclasses:
    "/masterclasses",

  login: "/login",

  register: "/register",

  career: "/career",

  "change-password":
    "/student/reset-password",

  "my-classes":
    "/student/my-classes",

  "my-courses":
    "/student/my-courses",
};

const resolveDetailId = (
  params,
) =>
  params.slugOrId ||
  params.enrollmentId ||
  params.masterclassId ||
  params.courseId ||
  params.id ||
  "";

export default function CrystalPageShell({
  page = "home",
}) {
  const navigate =
    useNavigate();

  const params =
    useParams();

  const location =
    useLocation();

  const detailId =
    resolveDetailId(params);

  const setPage = (
    nextPage,
    options = {},
  ) => {
    const {
      replace = false,
      state,
    } = options;

    const nextRoute =
      PAGE_ROUTES[
        nextPage
      ] ||
      routeForPage[
        nextPage
      ] ||
      "/";

    navigate(
      nextRoute,
      {
        replace,
        state,
      },
    );
  };

  return (
    <Theme4
      page={page}
      setPage={setPage}
      detailId={detailId}
      location={location}
    />
  );
}

export {
  CrystalPageShell,
};