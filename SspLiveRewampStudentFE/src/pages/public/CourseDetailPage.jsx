import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  routeForPage,
} from "./home/sessionUtils.js";

import {
  Theme4,
} from "./home/Theme4.jsx";

const COURSE_ROUTES = {
  home: "/",
  courses: "/courses",
  masterclasses: "/masterclasses",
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

export default function CourseDetailPage() {
  const navigate =
    useNavigate();

  const location =
    useLocation();

  const params =
    useParams();

  const detailId =
    params.slugOrId ||
    params.id ||
    "";

  const setPage = (
    nextPage,
  ) => {
    const nextRoute =
      COURSE_ROUTES[
        nextPage
      ] ||
      routeForPage[
        nextPage
      ] ||
      "/";

    navigate(nextRoute);
  };

  return (
    <Theme4
      page="course-detail"
      setPage={setPage}
      detailId={detailId}
      location={location}
    />
  );
}

export {
  CourseDetailPage,
};