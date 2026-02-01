import React, { useState } from 'react';
import { LogOut, Lock } from 'lucide-react';
import '../../styles/admin.css';

import Login from '../admin/Login';
import ProjectsTab from '../admin/ProjectsTab';
import SkillsTab from '../admin/SkillsTab';
import PersonalInfoTab from '../admin/PersonalInfoTab';
import PasswordModal from '../admin/PasswordModal';

const TABS = ['projects', 'skills', 'personal'];

const Admin = ({ admin }) => {
  const [activeTab, setActiveTab] = useState('projects');
  const [showPassword, setShowPassword] = useState(false);

  // Loading state — must be checked before isAuthenticated,
  // otherwise it renders Login before the auth check resolves.
  if (admin.loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  // Not authenticated → show login
  if (!admin.isAuthenticated) {
    return <Login onLogin={admin.login} />;
  }

  return (
    <div className="admin-layout">
      {/* Header */}
      <header className="admin-header">
        <h1>Portfolio Admin</h1>
        <div className="admin-header-actions">
          <button onClick={() => setShowPassword(true)}>
            <Lock size={15} /> Change Password
          </button>
          <button className="logout" onClick={admin.logout}>
            <LogOut size={15} /> Logout
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="admin-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`admin-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'personal' ? 'Personal Info' : tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <main className="admin-content">
        {activeTab === 'projects' && (
          <ProjectsTab
            projects={admin.projects}
            onFetch={admin.fetchProjects}
            onCreate={admin.createProject}
            onUpdate={admin.updateProject}
            onDelete={admin.deleteProject}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsTab
            skills={admin.skills}
            onFetch={admin.fetchSkills}
            onUpdate={admin.updateSkills}
          />
        )}

        {activeTab === 'personal' && (
          <PersonalInfoTab
            personalInfo={admin.personalInfo}
            onFetch={admin.fetchPersonalInfo}
            onUpdate={admin.updatePersonalInfo}
          />
        )}
      </main>

      {/* Password Modal */}
      {showPassword && (
        <PasswordModal onClose={() => setShowPassword(false)} />
      )}
    </div>
  );
};

export default Admin;
