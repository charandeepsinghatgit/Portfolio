import React from 'react';
import { usePortfolioData } from './hooks/usePortfolioData';
import { useAdmin } from './hooks/useAdmin';
import Portfolio from './components/portfolio/Portfolio';
import Admin from './components/admin/Admin';

/**
 * App.js
 *
 * Route logic:
 *   /admin  → Admin panel
 *   /       → Public portfolio
 *
 * No router library needed. We simply check window.location.pathname.
 */

const App = () => {
  const isAdmin = window.location.pathname === '/admin';

  if (isAdmin) {
    return <AdminApp />;
  }

  return <PortfolioApp />;
};

/* ─── Public Portfolio ─── */

const PortfolioApp = () => {
  const { projects, skills, personalInfo, loading, error } = usePortfolioData();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
        Loading...
      </div>
    );
  }

  if (error) {
    // Graceful fallback: still render the page, just with empty data
    console.warn('Failed to fetch portfolio data:', error);
  }

  return (
    <Portfolio
      projects={projects}
      skills={skills}
      personalInfo={personalInfo}
    />
  );
};

/* ─── Admin Panel ─── */

const AdminApp = () => {
  const admin = useAdmin();
  return <Admin admin={admin} />;
};

export default App;
