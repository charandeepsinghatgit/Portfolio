import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';

const EMPTY_PROJECT = {
  title: '',
  description: '',
  impact: '',
  tech: [],
  liveUrl: '',
  githubUrl: '',
  highlights: [],
  order: 0,
  featured: true,
};

const ProjectsTab = ({ projects, onFetch, onCreate, onUpdate, onDelete }) => {
  const [modal, setModal] = useState(null); // null | 'add' | 'edit'
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    onFetch();
  }, [onFetch]);

  const openAdd = () => {
    setSelected(EMPTY_PROJECT);
    setModal('add');
  };

  const openEdit = (project) => {
    setSelected(project);
    setModal('edit');
  };

  const closeModal = () => {
    setModal(null);
    setSelected(null);
  };

  const handleSave = async (data) => {
    try {
      if (modal === 'add') {
        await onCreate(data);
      } else {
        await onUpdate(selected._id, data);
      }
      closeModal();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save project');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return;
    try {
      await onDelete(id);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete project');
    }
  };

  return (
    <div>
      <div className="admin-section-header">
        <h2>Projects</h2>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Project
        </button>
      </div>

      {projects.length === 0 && (
        <p style={{ color: 'var(--text-muted)', padding: '40px 0', textAlign: 'center' }}>
          No projects yet. Click "Add Project" to get started.
        </p>
      )}

      {projects.map((project) => (
        <div key={project._id} className="admin-card">
          <div className="admin-card-header">
            <h3>{project.title}</h3>
            <div className="admin-card-actions">
              <button className="btn btn-ghost" onClick={() => openEdit(project)}>
                <Edit2 size={15} /> Edit
              </button>
              <button className="btn btn-danger" onClick={() => handleDelete(project._id)}>
                <Trash2 size={15} />
              </button>
            </div>
          </div>
          <p>{project.description}</p>
          <div className="tag-list">
            {project.tech.map((t, i) => (
              <span key={i} className="tag">{t}</span>
            ))}
          </div>
        </div>
      ))}

      {/* Modal */}
      {modal && selected && (
        <ProjectModal
          title={modal === 'add' ? 'Add Project' : 'Edit Project'}
          project={selected}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

/* ─── Modal Form ─── */

const ProjectModal = ({ title, project, onSave, onClose }) => {
  const [form, setForm] = useState({
    ...project,
    tech: Array.isArray(project.tech) ? project.tech.join(', ') : '',
    highlights: Array.isArray(project.highlights) ? project.highlights.join('\n') : '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      tech: form.tech.split(',').map((s) => s.trim()).filter(Boolean),
      highlights: form.highlights.split('\n').map((s) => s.trim()).filter(Boolean),
      order: parseInt(form.order, 10) || 0,
    });
  };

  const change = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{title}</h3>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title *</label>
              <input type="text" className="form-input" value={form.title} onChange={change('title')} required />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea className="form-textarea" value={form.description} onChange={change('description')} required />
            </div>

            <div className="form-group">
              <label>Impact / Result *</label>
              <input type="text" className="form-input" value={form.impact} onChange={change('impact')} required />
            </div>

            <div className="form-group">
              <label>Technologies (comma-separated)</label>
              <input type="text" className="form-input" value={form.tech} onChange={change('tech')} placeholder="React, Node.js, MongoDB" />
            </div>

            <div className="form-group">
              <label>Key Highlights (one per line)</label>
              <textarea className="form-textarea" value={form.highlights} onChange={change('highlights')} placeholder={"Feature one\nFeature two\nFeature three"} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Live URL</label>
                <input type="text" className="form-input" value={form.liveUrl} onChange={change('liveUrl')} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label>GitHub URL *</label>
                <input type="text" className="form-input" value={form.githubUrl} onChange={change('githubUrl')} placeholder="https://github.com/..." required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Display Order</label>
                <input type="number" className="form-input" value={form.order} onChange={change('order')} />
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '4px' }}>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Featured on portfolio
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Save size={16} /> Save Project
              </button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProjectsTab;
