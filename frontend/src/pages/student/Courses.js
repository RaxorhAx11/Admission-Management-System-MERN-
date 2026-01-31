/**
 * Courses list - View available courses and apply
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../../api/api';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCourses()
      .then((res) => setCourses(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load courses.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading animate-fade">Loading courses...</div>;
  if (error) return <p className="error-msg animate-fade">{error}</p>;
  if (courses.length === 0) return <p className="animate-fade" style={{ color: 'var(--color-text-muted)' }}>No courses available yet.</p>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>Available Courses</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Browse and apply for admission
        </p>
      </div>
      <div className="course-grid">
        {courses.map((c) => (
          <div key={c._id} className="course-card">
            <h3>{c.courseName}</h3>
            <div className="course-meta">
              Duration: {c.duration} &bull; Fees: ₹{c.fees} &bull; Seats: {c.seats}
            </div>
            <div className="course-eligibility">Eligibility: {c.eligibility}</div>
            <Link to={`/student/apply/${c._id}`} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              Apply
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
