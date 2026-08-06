// import React from "react";
// import { Navigate, Route, Routes } from "react-router-dom";
// import HomePage from "./pages/public/HomePage.jsx";
// import MasterclassesPage from "./pages/public/MasterclassesPage.jsx";
// import ClassDetailPage from "./pages/public/ClassDetailPage.jsx";
// import LoginPage from "./pages/public/LoginPage.jsx";
// import RegisterPage from "./pages/public/RegisterPage.jsx";
// import ChangePasswordPage from "./pages/public/ChangePasswordPage.jsx";
// import MyClassesPage from "./pages/public/MyClassesPage.jsx";
// import CareerPage from "./pages/public/CareerPage.jsx";
// import NotFoundPage from "./pages/public/NotFoundPage.jsx";

// export default function App() {
//   return (
//     <div className="app-shell">
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/masterclasses" element={<MasterclassesPage />} />
//         <Route path="/masterclasses/:id" element={<ClassDetailPage />} />
//         <Route path="/classes" element={<Navigate to="/masterclasses" replace />} />
//         <Route path="/classes/:id" element={<ClassDetailPage />} />

//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/student/login" element={<Navigate to="/login" replace />} />
//         <Route path="/student/register" element={<Navigate to="/register" replace />} />
//         <Route path="/student/reset-password" element={<ChangePasswordPage />} />
//         <Route path="/change-password" element={<Navigate to="/student/reset-password" replace />} />

//         <Route path="/student/my-classes" element={<MyClassesPage />} />
//         <Route path="/my-classes" element={<Navigate to="/student/my-classes" replace />} />
//         <Route path="/student/dashboard" element={<Navigate to="/" replace />} />

//         <Route path="/career" element={<CareerPage />} />
//         <Route path="/become-trainer" element={<Navigate to="/career" replace />} />
//         <Route path="/become-a-trainer" element={<Navigate to="/career" replace />} />

//         <Route path="*" element={<NotFoundPage />} />
//       </Routes>
//     </div>
//   );
// }


import React from "react";

import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import HomePage from "./pages/public/HomePage.jsx";
import CoursesPage from "./pages/public/CoursesPage.jsx";
import CourseDetailPage from "./pages/public/CourseDetailPage.jsx";
import MasterclassesPage from "./pages/public/MasterclassesPage.jsx";
import ClassDetailPage from "./pages/public/ClassDetailPage.jsx";

import LoginPage from "./pages/public/LoginPage.jsx";
import RegisterPage from "./pages/public/RegisterPage.jsx";
import ChangePasswordPage from "./pages/public/ChangePasswordPage.jsx";

import MyClassesPage from "./pages/public/MyClassesPage.jsx";
import MyCoursesPage from "./pages/public/MyCoursesPage.jsx";
import CourseEnrollmentDetailPage from "./pages/public/CourseEnrollmentDetailPage.jsx";
import CourseLearningPage from "./pages/public/CourseLearningPage.jsx";
import PaymentHistoryPage from "./pages/public/PaymentHistoryPage.jsx";

import CareerPage from "./pages/public/CareerPage.jsx";
import NotFoundPage from "./pages/public/NotFoundPage.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        {/* ==================================================
            PUBLIC HOME
        ================================================== */}

        <Route
          path="/"
          element={<HomePage />}
        />

        {/* ==================================================
            PUBLIC COURSES
        ================================================== */}

        <Route
          path="/courses"
          element={<CoursesPage />}
        />

        <Route
          path="/courses/:slugOrId"
          element={<CourseDetailPage />}
        />

        {/* Legacy Course URL aliases */}

        <Route
          path="/course"
          element={
            <Navigate
              to="/courses"
              replace
            />
          }
        />

        <Route
          path="/course/:slugOrId"
          element={
            <CourseDetailPage />
          }
        />

        {/* ==================================================
            PUBLIC LIVE MASTERCLASSES / SESSIONS
        ================================================== */}

        <Route
          path="/masterclasses"
          element={
            <MasterclassesPage />
          }
        />

        <Route
          path="/masterclasses/:id"
          element={
            <ClassDetailPage />
          }
        />

        {/* Legacy Session URL aliases */}

        <Route
          path="/classes"
          element={
            <Navigate
              to="/masterclasses"
              replace
            />
          }
        />

        <Route
          path="/classes/:id"
          element={
            <ClassDetailPage />
          }
        />

        {/* ==================================================
            STUDENT AUTHENTICATION
        ================================================== */}

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/student/login"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        <Route
          path="/student/register"
          element={
            <Navigate
              to="/register"
              replace
            />
          }
        />

        <Route
          path="/student/reset-password"
          element={
            <ChangePasswordPage />
          }
        />

        <Route
          path="/change-password"
          element={
            <Navigate
              to="/student/reset-password"
              replace
            />
          }
        />

        {/* ==================================================
            STUDENT LIVE CLASSES
        ================================================== */}

        <Route
          path="/student/my-classes"
          element={
            <MyClassesPage />
          }
        />

        <Route
          path="/my-classes"
          element={
            <Navigate
              to="/student/my-classes"
              replace
            />
          }
        />

        {/* ==================================================
            STUDENT COURSES
        ================================================== */}

        <Route
          path="/student/my-courses"
          element={
            <MyCoursesPage />
          }
        />

        <Route
          path="/student/my-courses/:enrollmentId/learning"
          element={
            <CourseLearningPage />
          }
        />

        <Route
          path="/student/my-courses/:enrollmentId"
          element={
            <CourseEnrollmentDetailPage />
          }
        />

        {/* Student Course URL aliases */}

        <Route
          path="/my-courses"
          element={
            <Navigate
              to="/student/my-courses"
              replace
            />
          }
        />

        <Route
          path="/my-courses/:enrollmentId"
          element={
            <CourseEnrollmentDetailPage />
          }
        />

        <Route
          path="/my-courses/:enrollmentId/learning"
          element={
            <CourseLearningPage />
          }
        />

        {/* ==================================================
            STUDENT PAYMENT HISTORY
        ================================================== */}

        <Route
          path="/student/payment-history"
          element={
            <PaymentHistoryPage />
          }
        />

        <Route
          path="/payment-history"
          element={
            <Navigate
              to="/student/payment-history"
              replace
            />
          }
        />

        {/* ==================================================
            STUDENT DASHBOARD
        ================================================== */}

        <Route
          path="/student/dashboard"
          element={
            <Navigate
              to="/student/my-courses"
              replace
            />
          }
        />

        {/* ==================================================
            TRAINER CAREER
        ================================================== */}

        <Route
          path="/career"
          element={<CareerPage />}
        />

        <Route
          path="/become-trainer"
          element={
            <Navigate
              to="/career"
              replace
            />
          }
        />

        <Route
          path="/become-a-trainer"
          element={
            <Navigate
              to="/career"
              replace
            />
          }
        />

        {/* ==================================================
            NOT FOUND
        ================================================== */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </div>
  );
}