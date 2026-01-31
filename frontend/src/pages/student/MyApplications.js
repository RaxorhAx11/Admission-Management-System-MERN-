/**
 * My Applications - List with status and admin remarks
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications, getUploadUrl } from '../../api/api';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyApplications()
      .then((res) => setApplications(res.data))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading animate-fade">Loading applications...</div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>My Applications</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Track your admission applications
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="card">
          <p style={{ color: 'var(--color-text-muted)' }}>
            You have not applied yet. <Link to="/student/courses">Browse courses</Link>.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
          {applications.map((app) => (
            <div key={app._id} className="application-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ marginBottom: '0.25rem', fontSize: '1.1rem' }}>{app.courseId?.courseName}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    Applied: {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                  <span className={`badge badge-${app.status.toLowerCase()}`} style={{ marginTop: '0.5rem' }}>{app.status}</span>
                </div>
                <Link to="/student/courses" className="btn btn-secondary">View Course</Link>
              </div>
              {app.remarks && (
                <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                  <strong style={{ fontSize: '0.9rem' }}>Admin remarks:</strong>{' '}
                  <span style={{ fontSize: '0.9rem' }}>{app.remarks}</span>
                </div>
              )}
              {app.documents?.length > 0 && (
                <div style={{ marginTop: '1rem' }}>
                  <strong style={{ fontSize: '0.9rem' }}>Documents:</strong>
                  <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
                    {app.documents.map((d, i) => (
                      <li key={i} style={{ marginBottom: '0.25rem' }}>
                        <a href={getUploadUrl(d)} target="_blank" rel="noopener noreferrer">{d.originalName}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
