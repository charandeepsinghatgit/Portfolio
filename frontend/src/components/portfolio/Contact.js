import React from 'react';

const Contact = ({ personalInfo }) => {
  const email = personalInfo?.email || '';
  const github = personalInfo?.github || '';
  const location = personalInfo?.location || 'Toronto, ON';
  const availability = personalInfo?.availability || 'Available Immediately';

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-inner">
          <h2 className="gradient-text">Let's Build Something</h2>
          <p>Open to full-time opportunities and interesting projects</p>

          <div className="contact-buttons">
            {email && (
              <a href={`mailto:${email}`} className="contact-btn-primary">
                Get In Touch
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="contact-btn-secondary">
                View GitHub
              </a>
            )}
          </div>

          <div className="contact-meta">
            <span>{location}</span>
            <span className="separator">·</span>
            <span>{availability}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
