import React from 'react';
import { Outlet } from 'react-router-dom';
import TeacherNavbar from './TeacherNavbar';

const TeacherLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <TeacherNavbar />
      <div className="flex-grow-1" style={{ backgroundColor: 'var(--bg-dark)' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default TeacherLayout;
