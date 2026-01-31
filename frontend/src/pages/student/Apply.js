/**
 * Apply for admission - Select course, upload documents (image/PDF)
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, applyForCourse } from '../../api/api';

const INITIAL_FORM = {
  fatherGuardianName: '',
  parentContactNumber: '',
  lastQualification: '',
  passingYear: '',
  percentageOrCgpa: '',
  category: '',
};

export default function Apply() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getCourseById(courseId)
      .then((res) => setCourse(res.data))
      .catch(() => setError('Course not found.'))
      .finally(() => setLoading(false));
  }, [courseId]);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter((f) => {
      const ok = /\.(jpg|jpeg|png|gif|webp|pdf)$/i.test(f.name);
      return ok;
    });
    setFiles((prev) => [...prev, ...valid].slice(0, 5));
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await applyForCourse(courseId, formData, files);
      navigate('/student/applications');
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading animate-fade">Loading...</div>;
  if (error && !course) return <p className="error-msg animate-fade">{error}</p>;
  if (!course) return null;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>Apply for: {course.courseName}</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Duration: {course.duration} &bull; Fees: ₹{course.fees} &bull; Eligibility: {course.eligibility}
        </p>
      </div>

      <div className="card">
        <div className="steps">
          <div className="step active">Course</div>
          <div className="step active">Details</div>
          <div className="step active">Documents</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <div className="form-section-title">Parent / Guardian</div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fatherGuardianName">Father's / Guardian's Name</label>
                <input
                  id="fatherGuardianName"
                  type="text"
                  name="fatherGuardianName"
                  value={formData.fatherGuardianName}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="parentContactNumber">Parent Contact Number</label>
                <input
                  id="parentContactNumber"
                  type="tel"
                  name="parentContactNumber"
                  value={formData.parentContactNumber}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">Education</div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="lastQualification">Last Qualification</label>
                <input
                  id="lastQualification"
                  type="text"
                  name="lastQualification"
                  value={formData.lastQualification}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="passingYear">Passing Year</label>
                <input
                  id="passingYear"
                  type="text"
                  name="passingYear"
                  value={formData.passingYear}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="percentageOrCgpa">Percentage / CGPA</label>
                <input
                  id="percentageOrCgpa"
                  type="text"
                  name="percentageOrCgpa"
                  value={formData.percentageOrCgpa}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">Documents</div>
            <div className="form-group">
              <label htmlFor="documents">Upload documents (image or PDF, max 5, 5MB each)</label>
              <input
                id="documents"
                type="file"
                accept=".jpg,.jpeg,.png,.gif,.webp,.pdf"
                multiple
                onChange={handleFileChange}
              />
              {files.length > 0 && (
                <ul style={{ marginTop: '0.75rem', listStyle: 'none', padding: 0 }}>
                  {files.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.9rem', flex: 1 }}>{f.name}</span>
                      <button type="button" className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem' }} onClick={() => removeFile(i)}>
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '1rem' }}>{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
}
