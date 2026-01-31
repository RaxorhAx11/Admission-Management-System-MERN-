/**
 * Admin Applications - View all applications, link to detail for approve/reject
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllApplications } from '../../api/api';

export default function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllApplications()
      .then((res) => setApplications(res.data))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading animate-fade">Loading applications...</div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>Application Management</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Review and manage all applications
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="card">
          <p style={{ color: 'var(--color-text-muted)' }}>No applications yet.</p>
        </div>
      ) : (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.studentId?.name} ({app.studentId?.email})</td>
                  <td>{app.courseId?.courseName}</td>
                  <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                  <td><span className={`badge badge-${app.status.toLowerCase()}`}>{app.status}</span></td>
                  <td><Link to={`/admin/applications/${app._id}`} className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', textDecoration: 'none' }}>View / Update</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
