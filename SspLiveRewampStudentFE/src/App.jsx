import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/public/HomePage.jsx";
import MasterclassesPage from "./pages/public/MasterclassesPage.jsx";
import ClassDetailPage from "./pages/public/ClassDetailPage.jsx";
import LoginPage from "./pages/public/LoginPage.jsx";
import RegisterPage from "./pages/public/RegisterPage.jsx";
import ChangePasswordPage from "./pages/public/ChangePasswordPage.jsx";
import MyClassesPage from "./pages/public/MyClassesPage.jsx";
import CareerPage from "./pages/public/CareerPage.jsx";
import NotFoundPage from "./pages/public/NotFoundPage.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/masterclasses" element={<MasterclassesPage />} />
        <Route path="/masterclasses/:id" element={<ClassDetailPage />} />
        <Route path="/classes" element={<Navigate to="/masterclasses" replace />} />
        <Route path="/classes/:id" element={<ClassDetailPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student/login" element={<Navigate to="/login" replace />} />
        <Route path="/student/register" element={<Navigate to="/register" replace />} />
        <Route path="/student/reset-password" element={<ChangePasswordPage />} />
        <Route path="/change-password" element={<Navigate to="/student/reset-password" replace />} />

        <Route path="/student/my-classes" element={<MyClassesPage />} />
        <Route path="/my-classes" element={<Navigate to="/student/my-classes" replace />} />
        <Route path="/student/dashboard" element={<Navigate to="/" replace />} />

        <Route path="/career" element={<CareerPage />} />
        <Route path="/become-trainer" element={<Navigate to="/career" replace />} />
        <Route path="/become-a-trainer" element={<Navigate to="/career" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}
