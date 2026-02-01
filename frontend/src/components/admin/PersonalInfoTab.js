import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';

const FIELDS = [
  { key: 'name', label: 'Full Name', type: 'text' },
  { key: 'title', label: 'Job Title', type: 'text' },
  { key: 'bio', label: 'Bio', type: 'textarea' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Phone', type: 'tel' },
  { key: 'location', label: 'Location', type: 'text' },
  { key: 'availability', label: 'Availability', type: 'text' },
  { key: 'github', label: 'GitHub URL', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn URL', type: 'url' },
  { key: 'resumeUrl', label: 'Resume URL', type: 'url' },
];

// Group fields into rows for a cleaner layout
const FIELD_ROWS = [
  ['name', 'title'],
  ['bio'],
  ['email', 'phone'],
  ['location', 'availability'],
  ['github', 'linkedin'],
  ['resumeUrl'],
];

const PersonalInfoTab = ({ personalInfo, onFetch, onUpdate }) => {
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    onFetch();
  }, [onFetch]);

  useEffect(() => {
    if (personalInfo) {
      setForm(personalInfo);
    }
  }, [personalInfo]);

  const change = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Strip MongoDB internal fields before sending
      const { _id, __v, createdAt, updatedAt, ...payload } = form;
      await onUpdate(payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update');
    }
  };

  const renderInput = (field) => {
    const def = FIELDS.find((f) => f.key === field);
    if (!def) return null;

    return (
      <div className="form-group" key={def.key}>
        <label>{def.label}</label>
        {def.type === 'textarea' ? (
          <textarea
            className="form-textarea"
            value={form[def.key] || ''}
            onChange={change(def.key)}
          />
        ) : (
          <input
            type={def.type}
            className="form-input"
            value={form[def.key] || ''}
            onChange={change(def.key)}
          />
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="admin-section-header">
        <h2>Personal Info</h2>
        {saved && (
          <span style={{ color: '#4ade80', fontSize: '0.85rem' }}>Saved successfully</span>
        )}
      </div>

      <div className="admin-card">
        <form onSubmit={handleSubmit}>
          {FIELD_ROWS.map((row, i) => (
            row.length === 1 ? (
              renderInput(row[0])
            ) : (
              <div className="form-row" key={i}>
                {row.map(renderInput)}
              </div>
            )
          ))}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PersonalInfoTab;
