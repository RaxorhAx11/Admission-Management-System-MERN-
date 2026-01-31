/**
 * Student Dashboard - Quick links and summary
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyApplications } from '../../api/api';
import { useEffect, useState } from 'react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    getMyApplications()
      .then((res) => setApplications(res.data))
      .catch(() => setApplications([]));
  }, []);

  const pending = applications.filter((a) => a.status === 'Pending').length;
  const approved = applications.filter((a) => a.status === 'Approved').length;
  const rejected = applications.filter((a) => a.status === 'Rejected').length;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>Welcome, {user?.name}</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Manage your admissions and applications
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{applications.length}</div>
          <div className="stat-label">Total Applications</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{approved}</div>
          <div className="stat-label">Approved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Quick Links</h2>
        <p style={{ marginBottom: '0.75rem', color: 'var(--color-text-muted)' }}>
          <Link to="/student/courses">View available courses</Link> and apply for admission.
        </p>
        <p style={{ marginBottom: '0.75rem', color: 'var(--color-text-muted)' }}>
          <Link to="/student/profile">Update your profile</Link> (phone, address, education).
        </p>
        <p style={{ color: 'var(--color-text-muted)' }}>
          <Link to="/student/applications">View your applications</Link> and status.
        </p>
      </div>
    </div>
  );
}
