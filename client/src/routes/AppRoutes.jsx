import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

import Login from '../modules/auth/pages/Login';
import Register from '../modules/auth/pages/Register';
import VerifyOTP from '../modules/auth/pages/VerifyOTP';
import ForgotPassword from '../modules/auth/pages/ForgotPassword';
import ResetPassword from '../modules/auth/pages/ResetPassword';
import StudentDashboard from '../modules/student/pages/Dashboard';
import GameEngine from '../modules/games/pages/GameEngine';
import Forum from '../modules/forum/pages/Forum';
import AboutMe from '../components/common/AboutMe';
import StudentLayout from '../components/layout/StudentLayout';
import PrivateRoute from './PrivateRoute';
import TeacherLayout from '../components/layout/TeacherLayout';
import TeacherDashboard from '../modules/teachers/pages/TeacherDashboard';

const AppRoutes = () => {
  useTheme(); // Initialize theme globally

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<StudentLayout />}>
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/community" element={<Forum />} />
        <Route path="/games/activity/:activityId" element={<GameEngine />} />
        <Route path="/student/about" element={<AboutMe />} />
      </Route>
      
      <Route element={<TeacherLayout />}>
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/teacher/community" element={<Forum />} />
        <Route path="/teacher/about" element={<AboutMe />} />
      </Route>
      <Route path="/admin" element={<div><h1>Admin Dashboard Placeholder</h1></div>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;
