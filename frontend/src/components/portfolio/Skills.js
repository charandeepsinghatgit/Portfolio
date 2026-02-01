import React from 'react';
import { Layout, Server, Database, Code2 } from 'lucide-react';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Code2,
};

const SkillCategory = ({ category, skills }) => {
  const Icon = CATEGORY_ICONS[category] || Code2;

  return (
    <div className="skill-category">
      <div className="skill-category-title">
        <Icon size={18} />
        <span>{category}</span>
      </div>
      <div>
        {skills.map((skill, index) => (
          <div key={index} className="skill-badge">
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = ({ skills }) => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="gradient-text">Technical Skills</h2>
          <p>Technologies I work with</p>
        </div>

        <div className="skills-grid">
          {skills.length > 0 ? (
            skills.map((item) => (
              <SkillCategory
                key={item.category}
                category={item.category}
                skills={item.skills}
              />
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)', gridColumn: '1 / -1', textAlign: 'center' }}>
              No skills listed yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
