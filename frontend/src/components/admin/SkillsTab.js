import React, { useState, useEffect } from 'react';
import { Edit2, Save, X } from 'lucide-react';

const SkillsTab = ({ skills, onFetch, onUpdate }) => {
  const [editing, setEditing] = useState(null); // category string or null
  const [input, setInput] = useState('');

  useEffect(() => {
    onFetch();
  }, [onFetch]);

  const openEdit = (category, currentSkills) => {
    setEditing(category);
    setInput(currentSkills.join(', '));
  };

  const closeEdit = () => {
    setEditing(null);
    setInput('');
  };

  const handleSave = async (category) => {
    const skillsList = input.split(',').map((s) => s.trim()).filter(Boolean);
    try {
      await onUpdate(category, { skills: skillsList });
      closeEdit();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update skills');
    }
  };

  return (
    <div>
      <div className="admin-section-header">
        <h2>Skills</h2>
      </div>

      <div className="admin-skills-grid">
        {skills.map((item) => (
          <div key={item.category} className="admin-card">
            <div className="admin-card-header">
              <h3 style={{ textTransform: 'capitalize' }}>{item.category}</h3>
              {editing !== item.category && (
                <button className="btn btn-ghost" onClick={() => openEdit(item.category, item.skills)}>
                  <Edit2 size={14} /> Edit
                </button>
              )}
            </div>

            {editing === item.category ? (
              <div>
                <textarea
                  className="form-textarea"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter skills separated by commas"
                />
                <div className="form-actions" style={{ marginTop: '12px' }}>
                  <button className="btn btn-primary" onClick={() => handleSave(item.category)}>
                    <Save size={14} /> Save
                  </button>
                  <button className="btn btn-secondary" onClick={closeEdit}>
                    <X size={14} /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {item.skills.map((skill, i) => (
                  <div key={i} className="skill-item">{skill}</div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsTab;
