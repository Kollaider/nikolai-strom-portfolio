import { PersonalInfo } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Nikolai Strom",
  title: "Software Engineer",
  summary: "Experienced Software Engineer specializing in Python backend development with 5 years of experience building scalable, reliable, and high-performance systems. Skilled in designing RESTful APIs, implementing asynchronous architectures, integrating third-party services, and deploying containerized applications. Proficient in supporting frontend development and collaborating with cross-functional teams to deliver full-stack solutions. Strong focus on code quality, clean architecture, performance optimization, and maintainable system design. Passionate about modern Python development practices, continuous learning, and delivering robust software solutions.",
  contact: {
    email: "nikolai.strom87@gmail.com",
    phone: "+375 29 129-22-99",
    location: "Minsk, Belarus",
    telegram: "@Strom3000",
    github: "Kollaider",
    linkedin: "Nikolai Strom"
  },
  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript"]
    },
    {
      category: "Frameworks",
      items: ["FastAPI", "Django", "Flask", "Next.js"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"]
    },
    {
      category: "ORMs",
      items: ["SQLAlchemy", "Django ORM"]
    },
    {
      category: "CI/CD",
      items: ["GitHub Actions", "Jenkins", "Rancher", "TeamCity"]
    },
    {
      category: "Cloud & DevOps",
      items: ["Docker", "Docker Compose", "Kubernetes", "AWS", "GCP", "Azure", "MinIO"]
    },
    {
      category: "Async & Messaging",
      items: ["Taskiq", "Celery", "Redis", "RabbitMQ", "Kafka"]
    },
    {
      category: "Testing",
      items: ["Pytest", "Unittest", "Flake8"]
    },
    {
      category: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "React", "Next.js"]
    },
    {
      category: "Tools & Methodologies",
      items: ["Git", "Agile", "Scrum", "OOP", "SOLID", "REST API"]
    }
  ],
  experience: [
    {
      company: "Symfa",
      position: "Fullstack Developer",
      period: "Apr 2025 – Present",
      location: "Minsk, Belarus",
      description: "Global Symfa Sales Automation (GSSA) - Internal system designed to automate the entire sales cycle from lead generation to project estimation and proposal creation.",
      responsibilities: [
        "Designed and implemented backend architecture using FastAPI, PostgreSQL, SQLAlchemy",
        "Integrated multiple third-party APIs (OpenAI, HubSpot, Apollo, RapidAPI, SendGrid, Clearout, GetSales)",
        "Configured Taskiq + Redis for asynchronous background tasks and notifications",
        "Implemented secure file storage with MinIO",
        "Supported frontend development in Next.js / TypeScript, adding UI-level features",
        "Conducted code reviews and improved CI/CD pipelines",
        "Participated in sprint planning, system design sessions, and architecture discussions"
      ],
      teamSize: "7 (2 Backend, 2 Frontend, 1 PM, 1 BA, 1 QA)"
    },
    {
      company: "X-Labs",
      position: "Python Developer",
      period: "Jun 2024 – Apr 2025",
      location: "Minsk, Belarus",
      description: "Multiple projects including JigglMarket (Music NFT Marketplace), Neurodesign (AI Image Generation), and Drift (Sports Data Analysis).",
      responsibilities: [
        "Developed and maintained modular backend architecture with Django and Django REST Framework",
        "Implemented core marketplace logic, including NFT trading, commission calculation, and payment flow",
        "Designed and optimized PostgreSQL schema with efficient query usage",
        "Integrated Redis caching and Celery for asynchronous background tasks",
        "Built WebSocket-based real-time chat using Django Channels",
        "Implemented authentication and security mechanisms (JWT, OAuth2)",
        "Deployed and maintained Docker-based environments",
        "Integrated Google Cloud Storage for user-uploaded media and audio files",
        "Added API documentation via DRF Spectacular and Swagger UI",
        "Participated in architectural planning and DevOps setup"
      ],
      achievements: [
        "Delivered 50+ RESTful API endpoints across 8 independent business modules",
        "Improved API response time by 35% through caching and database query optimization",
        "Implemented scalable asynchronous architecture that handled real-time features and heavy workloads",
        "Built 26 data models and delivered 22 API routers",
        "Supported 32 types of AI workflows",
        "Developed 6 microservices with independent databases, communicating via Kafka and ZeroMQ"
      ],
      teamSize: "6 (2 Backend, 2 Frontend, 1 QA, 1 PM)"
    },
    {
      company: "CJSC Modern Financial Technologies",
      position: "Python Developer",
      period: "Sep 2023 – Jun 2024",
      location: "Minsk, Belarus",
      description: "National Financial Platform for Installment and Consumer Loans - A platform that provides services for installment purchases and consumer loans across Belarus.",
      responsibilities: [
        "Designed and maintained RESTful APIs for financial products, partner integrations, and internal analytics dashboards",
        "Implemented authentication and role-based access control (JWT, OAuth2)",
        "Developed data processing pipelines for loan applications, payment schedules, and transaction histories",
        "Integrated Redis caching to improve performance and reduce response times during peak traffic",
        "Deployed and maintained backend services in Docker containers, automated via TeamCity CI/CD",
        "Collaborated closely with QA and BA teams to ensure business logic accuracy and compliance with regulations",
        "Wrote unit and integration tests using Pytest, achieving over 85% test coverage",
        "Participated in code reviews, improved coding standards, and optimized database queries"
      ],
      achievements: [
        "Reduced API response latency by 25% through query optimization and caching",
        "Stabilized backend services, ensuring 99.9% uptime during production operations"
      ],
      techStack: "Python, Django, DRF, PostgreSQL, Redis, Docker, TeamCity, Nginx",
      teamSize: "~20 people (7 Backend, 4 QA, 2 BA, 1 PM, 1 DevOps, 5 Frontend)"
    },
    {
      company: "Wimix LLC",
      position: "Python Developer",
      period: "Jul 2021 – Sep 2023",
      location: "Minsk, Belarus",
      description: "EdTech / Business Automation - Worked on SwipeLMS (Learning Management System) and Zegoal (Multi-Tenant CRM & Task Automation Platform).",
      responsibilities: [
        "Designed and implemented RESTful APIs for user management, course creation, and progress tracking",
        "Developed an admin panel for managing courses, lessons, and reports",
        "Integrated Redis caching and RabbitMQ message queues for asynchronous background tasks",
        "Optimized SQL queries and implemented data indexing to improve response times under heavy load",
        "Configured Docker containers for development and production environments",
        "Implemented authentication and role-based access system",
        "Wrote unit and integration tests (Pytest) to ensure reliability of critical components",
        "Collaborated closely with frontend and mobile teams to synchronize API design",
        "Developed core backend services, including task scheduling, status tracking, and customer management modules",
        "Designed data models and relationships for complex business workflows",
        "Implemented webhooks and RESTful integrations with third-party services",
        "Improved background processing logic using RabbitMQ and Redis"
      ],
      achievements: [
        "Reduced average response time by 30% through query optimization and caching",
        "Helped stabilize asynchronous reporting under peak load using message brokers",
        "Improved system stability under high load (up to 10K active users)",
        "Increased reliability of background tasks by redesigning broker message flows",
        "Reduced average deployment time by 40% through CI/CD pipeline optimization"
      ],
      techStack: "Python, Django, DRF, PostgreSQL, Redis, RabbitMQ, Docker, Rancher, AWS, Yandex.Cloud",
      teamSize: "4–8 developers (QA, PM, PO included)"
    },
    {
      company: "TeachMeSkills / Stormnet / IT Overone",
      position: "Programming Teacher",
      period: "Feb 2022 – Jun 2024 (part-time)",
      location: "Minsk, Belarus",
      description: "Part-time teaching role conducting lectures and workshops on Python, Django, and web development fundamentals.",
      responsibilities: [
        "Conducted lectures and workshops on Python, Django, and web development fundamentals",
        "Developed training programs and assignments for students",
        "Mentored junior developers, preparing them for commercial projects",
        "Reviewed student code, explaining best practices in OOP, SOLID principles, and clean code"
      ]
    }
  ],
  education: [
    {
      institution: "Military Academy of the Republic of Belarus",
      degree: "Radio Systems Engineer",
      period: "Jul 2005 – Jul 2010"
    },
    {
      institution: "EPAM Systems, Minsk",
      degree: "Junior Python Developer Internship",
      period: "Dec 2020 – Mar 2021",
      description: "Passed the EPAM UpSkill Lab program, focusing on Python backend fundamentals, teamwork, and project delivery."
    }
  ],
  projects: [
    {
      name: "Global Symfa Sales Automation (GSSA)",
      description: "Internal system designed to automate the entire sales cycle from lead generation to project estimation and proposal creation. Integrates multiple data sources and services to streamline the sales process.",
      technologies: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "TypeScript", "Redis", "Taskiq", "MinIO", "OpenAI", "HubSpot"]
    },
    {
      name: "JigglMarket - Music NFT Marketplace",
      description: "Full-featured web platform combining music streaming service, NFT marketplace, and social network for artists, producers, and labels. Features real-time chat and streaming functionality.",
      technologies: ["Django", "Django REST Framework", "PostgreSQL", "Redis", "Celery", "Django Channels", "Google Cloud Storage", "Docker"]
    },
    {
      name: "Neurodesign - AI Image Generation Platform",
      description: "Scalable platform for AI-powered image generation with advanced REST API, project management system, and integrations with ComfyUI and modern AI models like Flux and ControlNet.",
      technologies: ["FastAPI", "SQLAlchemy", "Alembic", "Kafka", "Redis", "Google Cloud Storage", "Docker", "Sentry", "ComfyUI", "Flux"]
    },
    {
      name: "Drift - Sports Data Analysis",
      description: "Microservice-based platform for processing and analyzing sports data, particularly football match telemetry. Computes player metrics and provides real-time analytics.",
      technologies: ["FastAPI", "FastStream", "Django", "Django REST Framework", "Kafka", "ZeroMQ", "WebSockets", "Socket.IO", "Redis", "InfluxDB"]
    }
  ],
  languages: [
    "Russian — Native",
    "English — B1+ (actively improving)",
    "German — A1"
  ],
  hobbies: [
    "Squash",
    "Puzzles",
    "Foreign languages",
    "Reading"
  ]
};
