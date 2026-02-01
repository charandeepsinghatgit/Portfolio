import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="mono">Built with React · Designed with purpose</p>
      <p>© {new Date().getFullYear()} Charandeep Singh</p>
    </footer>
  );
};

export default Footer;
