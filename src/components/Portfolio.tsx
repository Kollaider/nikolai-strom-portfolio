import React, { useState } from 'react';
import { PersonalInfo } from '../types';
import '../styles/AllComponents.css';

const Portfolio: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projectDetails = [
    {
      ...data.projects[0],
      features: [
        "Sales cycle automation from lead generation to proposal creation",
        "Integration with multiple third-party APIs (OpenAI, HubSpot, Apollo)",
        "Asynchronous background tasks with Taskiq + Redis",
        "Secure file storage with MinIO",
        "Real-time notifications and analytics"
      ],
      challenges: "Integrating multiple external services while maintaining performance and reliability",
      impact: "Streamlined sales process and reduced manual workload for sales teams"
    },
    {
      ...data.projects[1],
      features: [
        "Music streaming service with NFT marketplace",
        "Real-time chat using Django Channels",
        "NFT trading and commission calculation",
        "WebSocket-based real-time features",
        "Google Cloud Storage integration"
      ],
      challenges: "Building scalable real-time features and handling complex NFT trading logic",
      impact: "Created a comprehensive platform for music artists to monetize their work"
    },
    {
      ...data.projects[2],
      features: [
        "AI-powered image generation platform",
        "32 different generation types and workflows",
        "Integration with ComfyUI and Flux models",
        "Microservice architecture with Kafka messaging",
        "Real-time workflow processing"
      ],
      challenges: "Managing complex AI workflows and ensuring scalable microservice communication",
      impact: "Enabled creative professionals to generate high-quality images using advanced AI"
    },
    {
      ...data.projects[3],
      features: [
        "Sports data analysis microservice system",
        "Real-time match telemetry processing",
        "6 independent microservices architecture",
        "WebSocket API for live metrics",
        "Kafka-based inter-service communication"
      ],
      challenges: "Processing high-frequency sports data and providing real-time analytics",
      impact: "Enhanced sports team performance analysis and player metrics tracking"
    }
  ];

  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Portfolio</h2>
          <p className="section-subtitle">Key Projects & Achievements</p>
        </div>
        
        <div className="portfolio-grid animate-on-scroll">
          {projectDetails.map((project, index) => (
            <div key={index} className="portfolio-card">
              <div className="project-header">
                <h3 className="project-name">{project.name}</h3>
                <div className="project-category">
                  {index === 0 && "Sales Automation"}
                  {index === 1 && "NFT Marketplace"}
                  {index === 2 && "AI Platform"}
                  {index === 3 && "Sports Analytics"}
                </div>
              </div>
              
              <div className="project-description">
                <p>{project.description}</p>
              </div>

              <div className="project-technologies">
                <h4>Technologies Used:</h4>
                <div className="tech-stack">
                  {project.technologies.slice(0, 6).map((tech, techIndex) => (
                    <span key={techIndex} className="tech-badge">{tech}</span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="tech-more">+{project.technologies.length - 6} more</span>
                  )}
                </div>
              </div>

              <div className="project-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(selectedProject === index ? null : index)}
                >
                  {selectedProject === index ? 'Hide Details' : 'View Details'}
                </button>
                {project.github && (
                  <a 
                    href={`https://github.com/${data.contact.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    View on GitHub
                  </a>
                )}
              </div>

              {selectedProject === index && (
                <div className="project-details">
                  <div className="details-section">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="details-section">
                    <h4>Technical Challenges:</h4>
                    <p>{project.challenges}</p>
                  </div>

                  <div className="details-section">
                    <h4>Impact:</h4>
                    <p>{project.impact}</p>
                  </div>

                  <div className="details-section">
                    <h4>Full Tech Stack:</h4>
                    <div className="full-tech-stack">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-item">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="portfolio-stats animate-on-scroll">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">API Endpoints</div>
              <div className="stat-description">Built across various projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">6</div>
              <div className="stat-label">Microservices</div>
              <div className="stat-description">Architected and deployed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">35%</div>
              <div className="stat-label">Performance Improvement</div>
              <div className="stat-description">Average optimization achieved</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
              <div className="stat-description">Production system reliability</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Portfolio;
