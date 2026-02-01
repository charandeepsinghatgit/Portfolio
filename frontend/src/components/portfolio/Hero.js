import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Hero = ({ personalInfo }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so the animation triggers after mount
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const name = personalInfo?.name || 'Charandeep Singh';
  const title = personalInfo?.title || 'Full-Stack Developer';
  const bio = personalInfo?.bio || '';
  const github = personalInfo?.github || '';
  const linkedin = personalInfo?.linkedin || '';
  const email = personalInfo?.email || '';

  return (
    <section id="home" className="hero">
      <div className="hero-grid" />
      <div className="hero-gradient" />

      <div className="hero-content">
        <h1 className={`gradient-text ${visible ? 'animate-in delay-1' : ''}`}>
          {name}
        </h1>

        <p className={`hero-role ${visible ? 'animate-in delay-2' : ''}`}>
          {title}
        </p>

        <p className={`hero-bio ${visible ? 'animate-in delay-3' : ''}`}>
          {bio}
        </p>

        <div className={`hero-links ${visible ? 'animate-in delay-4' : ''}`}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={22} />
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={22} />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} aria-label="Email">
              <Mail size={22} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
