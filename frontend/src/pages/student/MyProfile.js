/**
 * My Profile - View and update student profile (phone, address, education)
 */
import React, { useEffect, useState } from 'react';
import { getMyProfile, updateMyProfile } from '../../api/api';

export default function MyProfile() {
  const [profile, setProfile] = useState({ phone: '', address: '', education: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getMyProfile()
      .then((res) => setProfile({
        phone: res.data.phone || '',
        address: res.data.address || '',
        education: res.data.education || '',
      }))
      .catch(() => setMessage('Failed to load profile.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setSaving(true);
    try {
      await updateMyProfile(profile);
      setMessage('Profile updated successfully.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading animate-fade">Loading profile...</div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <h1>My Profile</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Update your contact and education details
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="text"
              value={profile.phone}
              onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              value={profile.address}
              onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
              rows={3}
            />
          </div>
          <div className="form-group">
            <label htmlFor="education">Education</label>
            <input
              id="education"
              type="text"
              value={profile.education}
              onChange={(e) => setProfile((p) => ({ ...p, education: e.target.value }))}
            />
          </div>
          {message && <p className={message.includes('success') ? 'success-msg' : 'error-msg'} style={{ marginBottom: '1rem' }}>{message}</p>}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}
