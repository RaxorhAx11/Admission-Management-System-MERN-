import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar-top">
        <div className="navbar-inner">
          <div className="nav-links">
            <NavLink to="/student/dashboard">Dashboard</NavLink>
            <NavLink to="/student/courses">Courses</NavLink>
            <NavLink to="/student/profile">Profile</NavLink>
            <NavLink to="/student/applications">My Applications</NavLink>
          </div>
          <div className="nav-right">
            <span>{user?.name}</span>
            <button type="button" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>
      <main style={{ padding: 'var(--spacing-xl) 0' }}>
        <div className="container">
          <Outlet />
        </div>
      </main>
    </>
  );
}
