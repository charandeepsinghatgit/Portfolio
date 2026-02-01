import { useState, useEffect } from 'react';
import { projectsAPI, skillsAPI, personalInfoAPI } from '../services/api';

/**
 * Custom hook for fetching portfolio data
 */
export const usePortfolioData = () => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [personalInfo, setPersonalInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [projectsRes, skillsRes, infoRes] = await Promise.all([
          projectsAPI.getAll(),
          skillsAPI.getAll(),
          personalInfoAPI.get(),
        ]);

        setProjects(projectsRes.data.data || []);
        setSkills(skillsRes.data.data || []);
        setPersonalInfo(infoRes.data.data || null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching portfolio data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { projects, skills, personalInfo, loading, error };
};
