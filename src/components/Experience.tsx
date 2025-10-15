import React, { useState } from 'react';
import { PersonalInfo } from '../types';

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
                        {exp.techStack.split(', ').map((tech, techIndex) => (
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

      <style jsx>{`
        .experience-section {
          background: #f8fafc;
          position: relative;
        }

        .experience-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
        }

        .section-subtitle {
          color: #64748b;
          font-size: 1.1rem;
          margin-top: 0.5rem;
        }

        .experience-timeline {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
        }

        .experience-timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          transform: translateX(-50%);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          width: 100%;
        }

        .timeline-left {
          padding-right: 50%;
        }

        .timeline-right {
          padding-left: 50%;
        }

        .timeline-content {
          position: relative;
          z-index: 2;
        }

        .experience-card {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          position: relative;
        }

        .experience-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 12px 12px 0 0;
        }

        .experience-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .experience-header {
          margin-bottom: 1.5rem;
        }

        .experience-title h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.25rem 0;
        }

        .experience-title h4 {
          font-size: 1.1rem;
          font-weight: 500;
          color: #3b82f6;
          margin: 0;
        }

        .experience-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 0.75rem;
          font-size: 0.9rem;
          color: #64748b;
        }

        .experience-meta span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .experience-description {
          margin-bottom: 1.5rem;
        }

        .experience-description p {
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        .tech-stack {
          margin-bottom: 1.5rem;
        }

        .tech-stack h5 {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.75rem 0;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-tag {
          background: #f1f5f9;
          color: #475569;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.85rem;
          font-weight: 500;
          border: 1px solid #e2e8f0;
        }

        .toggle-button {
          background: none;
          border: none;
          color: #3b82f6;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }

        .toggle-button:hover {
          color: #1d4ed8;
        }

        .toggle-icon {
          transition: transform 0.3s ease;
        }

        .toggle-icon.rotated {
          transform: rotate(180deg);
        }

        .expanded-content {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e2e8f0;
        }

        .responsibilities,
        .achievements {
          margin-bottom: 1.5rem;
        }

        .responsibilities h5,
        .achievements h5 {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.75rem 0;
        }

        .responsibilities ul,
        .achievements ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .responsibilities li,
        .achievements li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.5rem;
          color: #475569;
          line-height: 1.6;
        }

        .responsibilities li::before,
        .achievements li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: #3b82f6;
          font-weight: bold;
        }

        .timeline-marker {
          position: absolute;
          left: 50%;
          top: 2rem;
          transform: translateX(-50%);
          z-index: 3;
        }

        .marker-dot {
          width: 16px;
          height: 16px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
        }

        .marker-line {
          position: absolute;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 3rem;
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
        }

        @media (max-width: 768px) {
          .experience-timeline::before {
            left: 2rem;
          }

          .timeline-left,
          .timeline-right {
            padding-left: 4rem;
            padding-right: 0;
          }

          .timeline-marker {
            left: 2rem;
          }

          .experience-card {
            padding: 1.5rem;
          }

          .experience-title h3 {
            font-size: 1.25rem;
          }

          .experience-meta {
            flex-direction: column;
            gap: 0.5rem;
          }
        }

        @media (max-width: 480px) {
          .timeline-left,
          .timeline-right {
            padding-left: 3rem;
          }

          .timeline-marker {
            left: 1.5rem;
          }

          .marker-dot {
            width: 12px;
            height: 12px;
          }

          .experience-card {
            padding: 1rem;
          }

          .tech-tags {
            gap: 0.25rem;
          }

          .tech-tag {
            font-size: 0.8rem;
            padding: 0.2rem 0.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
