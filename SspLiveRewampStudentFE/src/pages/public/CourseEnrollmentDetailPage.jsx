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

const COURSE_ENROLLMENT_ROUTES = {
  home: "/",
  courses: "/courses",
  masterclasses: "/masterclasses",
  login: "/login",
  register: "/register",
  career: "/career",
  "change-password": "/student/reset-password",
  "my-classes": "/student/my-classes",
  "my-courses": "/student/my-courses",
};

function CourseEnrollmentDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  const enrollmentId =
    params.enrollmentId ||
    params.id ||
    "";

  const setPage = (
    nextPage,
    options = {},
  ) => {
    const {
      replace = false,
      state,
    } = options;

    const nextRoute =
      COURSE_ENROLLMENT_ROUTES[
        nextPage
      ] ||
      routeForPage[
        nextPage
      ] ||
      "/";

    navigate(nextRoute, {
      replace,
      state,
    });
  };

  return (
    <Theme4
      page="course-enrollment-detail"
      setPage={setPage}
      detailId={enrollmentId}
      location={location}
    />
  );
}

export default CourseEnrollmentDetailPage;

export {
  CourseEnrollmentDetailPage,
};