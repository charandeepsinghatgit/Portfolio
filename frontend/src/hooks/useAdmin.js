import { useState, useEffect, useCallback } from 'react';
import { authAPI, projectsAPI, skillsAPI, personalInfoAPI } from '../services/api';

/**
 * Custom hook for admin panel state and logic
 */
export const useAdmin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [personalInfo, setPersonalInfo] = useState(null);

  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await authAPI.getStatus();
      setIsAuthenticated(res.data.isAuthenticated);
    } catch (err) {
      console.error('Auth check failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    if (res.data.success) {
      setIsAuthenticated(true);
    }
    return res.data;
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    }
    setIsAuthenticated(false);
  };

  // Projects
  const fetchProjects = useCallback(async () => {
    const res = await projectsAPI.getAllAdmin();
    setProjects(res.data.data || []);
  }, []);

  const createProject = async (data) => {
    await projectsAPI.create(data);
    await fetchProjects();
  };

  const updateProject = async (id, data) => {
    await projectsAPI.update(id, data);
    await fetchProjects();
  };

  const deleteProject = async (id) => {
    await projectsAPI.delete(id);
    await fetchProjects();
  };

  // Skills
  const fetchSkills = useCallback(async () => {
    const res = await skillsAPI.getAll();
    setSkills(res.data.data || []);
  }, []);

  const updateSkills = async (category, data) => {
    await skillsAPI.update(category, data);
    await fetchSkills();
  };

  // Personal Info
  const fetchPersonalInfo = useCallback(async () => {
    const res = await personalInfoAPI.get();
    setPersonalInfo(res.data.data || null);
  }, []);

  const updatePersonalInfo = async (data) => {
    await personalInfoAPI.update(data);
    await fetchPersonalInfo();
  };

  return {
    // State
    isAuthenticated,
    loading,
    projects,
    skills,
    personalInfo,

    // Auth actions
    login,
    logout,

    // Data fetchers
    fetchProjects,
    fetchSkills,
    fetchPersonalInfo,

    // CRUD actions
    createProject,
    updateProject,
    deleteProject,
    updateSkills,
    updatePersonalInfo,
  };
};
