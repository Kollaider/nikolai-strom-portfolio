import React from 'react';
import { PersonalInfo } from '../types';
import '../styles/AllComponents.css';

const Skills: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Technical Skills</h2>
          <p className="section-subtitle">Technologies and Tools I Work With</p>
        </div>
        
        <div className="skills-grid animate-on-scroll">
          {data.skills.map((skillGroup, index) => (
            <div key={index} className="skill-category">
              <div className="skill-header">
                <h3 className="skill-title">{skillGroup.category}</h3>
              </div>
              <div className="skill-items">
                {skillGroup.items.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-item">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary animate-on-scroll">
          <div className="summary-card">
            <h3>Core Expertise</h3>
            <div className="expertise-items">
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <span>Python Backend Development</span>
              </div>
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <span>API Design & Development</span>
              </div>
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <span>Cloud & DevOps</span>
              </div>
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-6h2v6zm0-8h-2V7h2v4z"/>
                  </svg>
                </div>
                <span>Database Optimization</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Skills;
