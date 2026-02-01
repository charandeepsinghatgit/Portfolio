import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-card-header">
        <h3>{project.title}</h3>
        <div className="project-links">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live demo">
              <ExternalLink size={18} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository">
              <Github size={18} />
            </a>
          )}
        </div>
      </div>

      <p>{project.description}</p>

      {project.impact && (
        <p className="project-impact">{project.impact}</p>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <ul className="project-highlights">
          {project.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      )}

      {project.tech && project.tech.length > 0 && (
        <div className="project-tags">
          {project.tech.map((tech, index) => (
            <span key={index} className="project-tag">{tech}</span>
          ))}
        </div>
      )}
    </div>
  );
};

const Projects = ({ projects }) => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="gradient-text">Featured Projects</h2>
          <p>Building solutions that matter</p>
        </div>

        <div className="projects-list">
          {projects.length > 0 ? (
            projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
              No projects yet. Check back soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
