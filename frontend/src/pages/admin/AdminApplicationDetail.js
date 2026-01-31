/**
 * Admin Application Detail - View student, course, documents; approve/reject; add remarks
 */
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getApplicationById, updateApplicationStatus, getUploadUrl } from '../../api/api';

export default function AdminApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [remarks, setRemarks] = useState('');
  const [message, setMessage] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    getApplicationById(id)
      .then((res) => {
        setApplication(res.data);
        setRemarks(res.data.remarks || '');
      })
      .catch(() => setApplication(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatus = async (status) => {
    setMessage('');
    setUpdating(true);
    try {
      const res = await updateApplicationStatus(id, status, remarks);
      setApplication(res.data);
      setMessage(`Application ${status.toLowerCase()}.`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="loading animate-fade">Loading...</div>;
  if (!application) return <p className="error-msg animate-fade">Application not found.</p>;

  const student = application.studentId;
  const course = application.courseId;

  return (
    <div className="animate-fade">
      <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin/applications')} style={{ marginBottom: '1.5rem' }}>
        ← Back to list
      </button>

      <div className="page-header">
        <h1>Application Detail</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Review and update application status
        </p>
      </div>

      {message && <p className={message.includes('failed') ? 'error-msg' : 'success-msg'} style={{ marginBottom: '1rem' }}>{message}</p>}

      <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
        <div className="card">
          <h2 className="card-title">Student</h2>
          <p><strong>Name:</strong> {student?.name}</p>
          <p><strong>Email:</strong> {student?.email}</p>
        </div>

        <div className="card">
          <h2 className="card-title">Course</h2>
          <p><strong>{course?.courseName}</strong></p>
          <p style={{ color: 'var(--color-text-muted)' }}>Duration: {course?.duration} | Fees: ₹{course?.fees}</p>
          <p style={{ color: 'var(--color-text-muted)' }}>Eligibility: {course?.eligibility}</p>
        </div>

        {(application.fatherGuardianName || application.parentContactNumber || application.lastQualification || application.passingYear || application.percentageOrCgpa || application.category) && (
          <div className="card">
            <h2 className="card-title">Application Details</h2>
            {application.fatherGuardianName && <p><strong>Father's / Guardian's Name:</strong> {application.fatherGuardianName}</p>}
            {application.parentContactNumber && <p><strong>Parent Contact:</strong> {application.parentContactNumber}</p>}
            {application.lastQualification && <p><strong>Last Qualification:</strong> {application.lastQualification}</p>}
            {application.passingYear && <p><strong>Passing Year:</strong> {application.passingYear}</p>}
            {application.percentageOrCgpa && <p><strong>Percentage / CGPA:</strong> {application.percentageOrCgpa}</p>}
            {application.category && <p><strong>Category:</strong> {application.category}</p>}
          </div>
        )}

        <div className="card">
          <h2 className="card-title">Status & Remarks</h2>
          <p>Status: <span className={`badge badge-${application.status.toLowerCase()}`}>{application.status}</span></p>
          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label htmlFor="remarks">Remarks (visible to student)</label>
            <textarea id="remarks" value={remarks} onChange={(e) => setRemarks(e.target.value)} rows={3} />
          </div>
          {application.status === 'Pending' && (
            <div style={{ marginTop: '1rem' }}>
              <button type="button" className="btn btn-success" disabled={updating} onClick={() => handleStatus('Approved')} style={{ marginRight: '0.5rem' }}>
                Approve
              </button>
              <button type="button" className="btn btn-danger" disabled={updating} onClick={() => handleStatus('Rejected')}>
                Reject
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title">Uploaded Documents</h2>
          {application.documents?.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {application.documents.map((d, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: i < application.documents.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                  <span style={{ flex: 1, fontSize: '0.9rem' }}>{d.originalName}</span>
                  <a href={getUploadUrl(d)} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', textDecoration: 'none' }}>
                    View
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>No documents uploaded.</p>
          )}
        </div>
      </div>
    </div>
  );
}
