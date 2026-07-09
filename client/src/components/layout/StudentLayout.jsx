import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNavbar from './TopNavbar';

const StudentLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <TopNavbar />
      <div className="flex-grow-1" style={{ backgroundColor: 'var(--bg-dark)' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default StudentLayout;
