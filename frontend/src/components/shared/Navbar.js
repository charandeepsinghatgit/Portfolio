import React from 'react';

const NAV_LINKS = ['home', 'projects', 'skills', 'contact'];

const Navbar = ({ activeSection, onNavigate }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo gradient-text">&lt;CS /&gt;</div>
        <ul className="navbar-links">
          {NAV_LINKS.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className={activeSection === section ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section);
                }}
              >
                {section}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
