import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
import { authAPI } from '../../services/api';

const PasswordModal = ({ onClose }) => {
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const change = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.newPassword !== form.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    try {
      const res = await authAPI.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      if (res.data.success) {
        setSaved(true);
        setTimeout(() => onClose(), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '440px' }}>
        <div className="modal-header">
          <h3>Change Password</h3>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <div className="modal-body">
          {saved ? (
            <p style={{ color: '#4ade80', textAlign: 'center', padding: '24px 0' }}>
              Password changed successfully
            </p>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && (
                <p style={{ color: '#f87171', fontSize: '0.85rem', marginBottom: '16px' }}>{error}</p>
              )}

              <div className="form-group">
                <label>Current Password</label>
                <input type="password" className="form-input" value={form.currentPassword} onChange={change('currentPassword')} required />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input type="password" className="form-input" value={form.newPassword} onChange={change('newPassword')} minLength={6} required />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input type="password" className="form-input" value={form.confirmPassword} onChange={change('confirmPassword')} minLength={6} required />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <Save size={16} /> Change Password
                </button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PasswordModal;
