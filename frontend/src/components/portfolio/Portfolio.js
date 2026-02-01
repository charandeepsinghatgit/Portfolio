import React, { useState, useEffect, useRef } from 'react';
import '../../styles/portfolio.css';

import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import Hero from '../portfolio/Hero';
import Projects from '../portfolio/Projects';
import Skills from '../portfolio/Skills';
import Contact from '../portfolio/Contact';

const SECTIONS = ['home', 'projects', 'skills', 'contact'];

const Portfolio = ({ projects, skills, personalInfo }) => {
  const [activeSection, setActiveSection] = useState('home');
  const observerRef = useRef(null);

  // Scroll-spy: updates activeSection as sections scroll into view
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  const navigateTo = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />
      <Hero personalInfo={personalInfo} />
      <Projects projects={projects} />
      <Skills skills={skills} />
      <Contact personalInfo={personalInfo} />
      <Footer />
    </div>
  );
};

export default Portfolio;
