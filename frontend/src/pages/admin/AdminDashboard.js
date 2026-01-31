/**
 * Admin Dashboard - Stats: total students, applications, pending/approved/rejected
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAdminStats } from '../../api/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats()
      .then((res) => setStats(res.data))
      .catch(() => setStats({ totalStudents: 0, totalApplications: 0, pending: 0, approved: 0, rejected: 0 }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading animate-fade">Loading dashboard...</div>;
  if (!stats) return <p className="error-msg animate-fade">Failed to load stats.</p>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Overview of admission statistics
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalStudents}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalApplications}</div>
          <div className="stat-label">Total Applications</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.approved}</div>
          <div className="stat-label">Approved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Quick Actions</h2>
        <p style={{ marginBottom: '0.75rem', color: 'var(--color-text-muted)' }}>
          <Link to="/admin/courses">Manage courses</Link> – Add, edit, delete courses.
        </p>
        <p style={{ color: 'var(--color-text-muted)' }}>
          <Link to="/admin/applications">Manage applications</Link> – Approve, reject, add remarks.
        </p>
      </div>
    </div>
  );
}
