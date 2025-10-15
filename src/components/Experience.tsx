import React, { useState } from 'react';
import { PersonalInfo } from '../types';
import '../styles/AllComponents.css';

const Experience: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  const [expandedExperience, setExpandedExperience] = useState<number | null>(null);

  const toggleExpanded = (index: number) => {
    setExpandedExperience(expandedExperience === index ? null : index);
  };

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Work Experience</h2>
          <p className="section-subtitle">My Professional Journey</p>
        </div>
        
        <div className="experience-timeline animate-on-scroll">
          {data.experience.map((exp, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}>
              <div className="timeline-content">
                <div className="experience-card">
                  <div className="experience-header">
                    <div className="experience-title">
                      <h3>{exp.position}</h3>
                      <h4>{exp.company}</h4>
                    </div>
                    <div className="experience-meta">
                      <span className="experience-period">{exp.period}</span>
                      <span className="experience-location">📍 {exp.location}</span>
                      {exp.teamSize && (
                        <span className="experience-team">👥 {exp.teamSize}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="experience-description">
                    <p>{exp.description}</p>
                  </div>

                  {exp.techStack && (
                    <div className="tech-stack">
                      <h5>Tech Stack:</h5>
                      <div className="tech-tags">
                        {(typeof exp.techStack === 'string' 
                          ? exp.techStack.split(', ') 
                          : (exp.techStack as string[]) || []
                        ).map((tech: string, techIndex: number) => (
                          <span key={techIndex} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="experience-details">
                    <button 
                      className="toggle-button"
                      onClick={() => toggleExpanded(index)}
                    >
                      {expandedExperience === index ? 'Show Less' : 'Show Details'}
                      <svg 
                        className={`toggle-icon ${expandedExperience === index ? 'rotated' : ''}`}
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                      >
                        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                      </svg>
                    </button>

                    {expandedExperience === index && (
                      <div className="expanded-content">
                        <div className="responsibilities">
                          <h5>Key Responsibilities:</h5>
                          <ul>
                            {exp.responsibilities.map((responsibility, respIndex) => (
                              <li key={respIndex}>{responsibility}</li>
                            ))}
                          </ul>
                        </div>

                        {exp.achievements && exp.achievements.length > 0 && (
                          <div className="achievements">
                            <h5>Key Achievements:</h5>
                            <ul>
                              {exp.achievements.map((achievement, achIndex) => (
                                <li key={achIndex}>{achievement}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Experience;
