import React from 'react';
import { PersonalInfo } from '../types';
import '../styles/AllComponents.css';

const Education: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Education</h2>
          <p className="section-subtitle">Academic Background & Learning</p>
        </div>
        
        <div className="education-grid animate-on-scroll">
          {data.education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                </svg>
              </div>
              <div className="education-content">
                <h3 className="education-degree">{edu.degree}</h3>
                <h4 className="education-institution">{edu.institution}</h4>
                <p className="education-period">{edu.period}</p>
                {edu.description && (
                  <p className="education-description">{edu.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="education-highlights animate-on-scroll">
          <div className="highlight-section">
            <h3>Languages</h3>
            <div className="languages-grid">
              {data.languages.map((language, index) => (
                <div key={index} className="language-item">
                  <div className="language-flag">
                    {language.includes('Russian') && '🇷🇺'}
                    {language.includes('English') && '🇺🇸'}
                    {language.includes('German') && '🇩🇪'}
                  </div>
                  <div className="language-info">
                    <span className="language-name">{language.split(' — ')[0]}</span>
                    <span className="language-level">{language.split(' — ')[1]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="highlight-section">
            <h3>Hobbies & Interests</h3>
            <div className="hobbies-grid">
              {data.hobbies.map((hobby, index) => (
                <div key={index} className="hobby-item">
                  <div className="hobby-icon">
                    {hobby === 'Squash' && '🏸'}
                    {hobby === 'Puzzles' && '🧩'}
                    {hobby === 'Foreign languages' && '🌍'}
                    {hobby === 'Reading' && '📚'}
                  </div>
                  <span>{hobby}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Education;
