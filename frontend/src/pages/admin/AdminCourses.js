/**
 * Admin Courses - Add, edit, delete courses
 */
import React, { useEffect, useState } from 'react';
import { getCourses, addCourse, updateCourse, deleteCourse } from '../../api/api';

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ courseName: '', duration: '', fees: '', eligibility: '', seats: '' });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  const loadCourses = () => {
    getCourses()
      .then((res) => setCourses(res.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      if (editingId) {
        await updateCourse(editingId, form);
        setMessage('Course updated.');
        setEditingId(null);
      } else {
        await addCourse(form);
        setMessage('Course added.');
        setShowForm(false);
      }
      setForm({ courseName: '', duration: '', fees: '', eligibility: '', seats: '' });
      loadCourses();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed.');
    }
  };

  const handleEdit = (c) => {
    setEditingId(c._id);
    setForm({
      courseName: c.courseName,
      duration: c.duration,
      fees: c.fees,
      eligibility: c.eligibility,
      seats: c.seats,
    });
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await deleteCourse(id);
      setMessage('Course deleted.');
      loadCourses();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Delete failed.');
    }
  };

  if (loading) return <div className="loading animate-fade">Loading courses...</div>;

  return (
    <div className="animate-fade">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>Course Management</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Add, edit, or remove courses
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setForm({ courseName: '', duration: '', fees: '', eligibility: '', seats: '' });
          }}
        >
          Add Course
        </button>
      </div>

      {message && <p className={message.includes('failed') ? 'error-msg' : 'success-msg'} style={{ marginBottom: '1rem' }}>{message}</p>}

      {(showForm || editingId) && (
        <div className="card">
          <h2 className="card-title">{editingId ? 'Edit Course' : 'Add Course'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="courseName">Course Name</label>
                <input
                  id="courseName"
                  value={form.courseName}
                  onChange={(e) => setForm((f) => ({ ...f, courseName: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="duration">Duration</label>
                <input
                  id="duration"
                  value={form.duration}
                  onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fees">Fees (₹)</label>
                <input
                  id="fees"
                  type="number"
                  min="0"
                  value={form.fees}
                  onChange={(e) => setForm((f) => ({ ...f, fees: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="seats">Seats</label>
                <input
                  id="seats"
                  type="number"
                  min="0"
                  value={form.seats}
                  onChange={(e) => setForm((f) => ({ ...f, seats: e.target.value }))}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="eligibility">Eligibility</label>
              <input
                id="eligibility"
                value={form.eligibility}
                onChange={(e) => setForm((f) => ({ ...f, eligibility: e.target.value }))}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn btn-secondary" style={{ marginLeft: '0.5rem' }} onClick={() => { setShowForm(false); setEditingId(null); }}>
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="card-title">All Courses</h2>
        {courses.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)' }}>No courses yet. Add one above.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Course</th>
                <th>Duration</th>
                <th>Fees</th>
                <th>Seats</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c._id}>
                  <td>{c.courseName}</td>
                  <td>{c.duration}</td>
                  <td>₹{c.fees}</td>
                  <td>{c.seats}</td>
                  <td>
                    <button type="button" className="btn btn-secondary" style={{ marginRight: '0.5rem', padding: '0.35rem 0.75rem' }} onClick={() => handleEdit(c)}>
                      Edit
                    </button>
                    <button type="button" className="btn btn-danger" style={{ padding: '0.35rem 0.75rem' }} onClick={() => handleDelete(c._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
