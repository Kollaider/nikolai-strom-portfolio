import { PersonalInfo } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Nikolai Strom",
  title: "Software Engineer",
  summary:
    "Experienced Software Engineer with 5+ years of Python backend work, recently focused on async FastAPI services spanning B2B sales automation, TrustLayer-based compliance portals, document ingestion and OCR pipelines, and internal AI tooling (LangChain, vector search). Strong in REST APIs, background workers and queues, third-party integrations, and containerized delivery; supports Next.js frontends when the team needs it. Cares about clean architecture, solid typing and review culture, and maintainable system design.",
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
      items: ["Python-heavy", "JavaScript", "TypeScript"]
    },
    {
      category: "Frameworks",
      items: ["FastAPI", "Django", "Flask", "Next.js"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB (Motor async)", "Redis", "Qdrant"]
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
      items: [
        "Docker",
        "Docker Compose",
        "Kubernetes",
        "AWS",
        "GCP",
        "Azure",
        "MinIO",
        "Sentry (error tracking)"
      ]
    },
    {
      category: "Async & Messaging",
      items: ["Taskiq", "Celery", "Redis", "RabbitMQ (aio-pika consumers)", "Kafka"]
    },
    {
      category: "AI & documents",
      items: [
        "OpenAI API",
        "LangChain",
        "Google Document AI",
        "PyTorch",
        "Hugging Face Transformers",
        "PyMuPDF"
      ]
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
      items: ["Git", "uv (workspaces)", "Agile", "Scrum", "OOP", "SOLID", "REST API"]
    }
  ],
  experience: [
    {
      company: "Symfa",
      position: "Python Backend Developer (with Next.js support)",
      period: "Apr 2025 – Present",
      location: "Minsk, Belarus",
      description:
        "Delivered and evolved Python-first services across sales automation, a TrustLayer-backed client portal, document OCR processing, internal AI assistants, and browser-driven capture tools—using async FastAPI, PostgreSQL, Redis, RabbitMQ, Docker, and uv-based monorepos where applicable.",
      responsibilities: [
        "[GSSA] Built and extended the FastAPI backend with SQLAlchemy 2 (async) and asyncpg against PostgreSQL; used Alembic for schema migrations",
        "[GSSA] Ran background work through Taskiq with taskiq-redis, plus Redis caching; stored artifacts in MinIO and used Motor for MongoDB where the product model required it",
        "[GSSA] Integrated external APIs (OpenAI, HubSpot, Apollo, RapidAPI, SendGrid, Clearout, GetSales) via httpx and resilient patterns (retries, structured errors)",
        "[GSSA] Added API ergonomics with fastapi-pagination, fastapi-filter, JWT-style auth primitives, and slowapi rate limiting; monitored production issues with Sentry",
        "[GSSA] Contributed to the lead-scoring package (pandas, scikit-learn, OpenAI; optional DVC-backed data workflows per repo layout)",
        "[GSSA] Supported Next.js / TypeScript frontends with API contracts and occasional UI-level work; improved Docker Compose-based local and shared environments",
        "[GSSA] Participated in code review, sprint planning, and architecture discussions",
        "[GNP] Implemented and maintained sync and API flows using FastAPI, SQLAlchemy, Alembic, and PostgreSQL (including incremental sync and relationship handling as described in the service design)",
        "[GNP] Used httpx-style integration patterns toward TrustLayer; configured SendGrid for transactional email and aioboto3 for S3-compatible object storage",
        "[GNP] Applied tenacity for robust retries, Redis where caching or coordination was needed, and openpyxl for spreadsheet-oriented exports or imports",
        "[GNP] Aligned backend contracts with Next.js + Ant Design frontends and SSO login flows",
        "[OCR service] Designed job lifecycle APIs (create job, upload PDF, poll status, fetch result) and wired them to async workers using aio-pika",
        "[OCR service] Configured Google Document AI and OpenAI client usage per service boundaries; relied on Pydantic settings for environment-driven configuration",
        "[OCR service] Ran the processor as a containerized service alongside the wider GNP stack (Docker Compose)",
        "[GNP OCR pipeline] Packaged and ran extraction pipelines with PyTorch, Hugging Face Transformers, PyMuPDF, and OpenAI APIs",
        "[GNP OCR pipeline] Compared candidate OCR/VLM stacks locally to inform product choices for document-heavy workflows",
        "[HQ Powered AI] Built API and data layers with FastAPI, SQLAlchemy, Alembic, Pydantic Settings, and asyncpg or relational drivers as required",
        "[HQ Powered AI] Integrated Qdrant and LangChain (langchain-openai, community tools) for retrieval and agent workflows",
        "[HQ Powered AI] Containerized dependencies with Docker Compose and used uv for dependency management in the project layout",
        "[AI Note Taker] Implemented async HTTP and browser automation flows with httpx, patchright, and AgentQL",
        "[AI Note Taker] Persisted results through SQLAlchemy models and asyncpg; exposed or consumed WebSockets for live updates when required by the design"
      ],
      teamSize: "7 (2 Backend, 2 Frontend, 1 PM, 1 BA, 1 QA)"
    },
    {
      company: "X-Labs",
      position: "Python Developer",
      period: "Jun 2024 – Apr 2025",
      location: "Minsk, Belarus",
      description:
        "JigglMarket (music NFT marketplace), Neurodesign (AI image generation), and Drift (sports data analysis)—Django/FastAPI backends, real-time features, and microservice-style delivery.",
      responsibilities: [
        "[JigglMarket] Developed modular backend architecture with Django and Django REST Framework",
        "[JigglMarket] Implemented core marketplace logic, including NFT trading, commission calculation, and payment flows",
        "[JigglMarket] Designed and optimized PostgreSQL schema with efficient query usage (select_related, prefetch_related)",
        "[JigglMarket] Integrated Redis caching and Celery for asynchronous tasks (e.g., statistics, notifications)",
        "[JigglMarket] Built WebSocket-based real-time chat using Django Channels",
        "[JigglMarket] Implemented authentication and security mechanisms (JWT, OAuth2 via Django Allauth)",
        "[JigglMarket] Deployed Docker-based environments (Docker Compose + Alpine)",
        "[JigglMarket] Integrated Google Cloud Storage for user-uploaded media and audio files",
        "[JigglMarket] Added API documentation via DRF Spectacular and Swagger UI",
        "[JigglMarket] Participated in architectural planning and DevOps setup (CI/CD, monitoring, logging)",
        "[Neurodesign] Architected microservice-based backend (API Gateway, Consumer Service, Workflow Handlers, Admin Panel)",
        "[Neurodesign] Created REST API (22+ routers) with CRUD, authentication, and AI service integrations",
        "[Neurodesign] Implemented workflow system for 32 AI image generation types",
        "[Neurodesign] Set up asynchronous task processing with Kafka and Redis, including retry mechanisms",
        "[Neurodesign] Integrated ComfyUI and Flux for image generation, using ControlNet and IP-Adapter",
        "[Neurodesign] Designed SQLAlchemy models (26 entities) and migrations using Alembic",
        "[Neurodesign] Integrated Google Cloud Storage for asset storage, optimization, and preview creation",
        "[Neurodesign] Implemented JWT authentication, OAuth2, rate limiting, and secure data storage",
        "[Neurodesign] Integrated Sentry for error monitoring and structured logging",
        "[Neurodesign] Containerized the application with Docker and orchestrated services with Docker Compose",
        "[Neurodesign] Optimized performance, caching, and implemented health checks",
        "[Drift] Designed 6 microservices (Auth, Analytics, Data Router, Config, Email, Metrics)",
        "[Drift] Developed Analytics Service for real-time match data and metric calculation (speed, distance, shots)",
        "[Drift] Published analytics to Kafka and cached results in Redis",
        "[Drift] Created Auth Service with JWT, role-based access, and SQLAdmin panel",
        "[Drift] Developed Data Router Service using ZeroMQ and WebSockets for real-time data routing",
        "[Drift] Implemented Drift Config Service with Django + DRF for configuration management and GCS file storage",
        "[Drift] Set up Email Service with Kafka and FastStream for asynchronous notifications",
        "[Drift] Developed Metrics Service for real-time monitoring via Socket.IO and Redis",
        "[Drift] Coordinated inter-service communication using Kafka topics and Redis pub/sub",
        "[Drift] Containerized components with Docker and orchestrated with Docker Compose",
        "[Drift] Integrated Sentry for error monitoring and InfluxDB for time-series metrics"
      ],
      achievements: [
        "JigglMarket: delivered 50+ RESTful API endpoints across 8 business modules; improved API response time by 35%; contributed full lifecycle to production",
        "Neurodesign: built 26 data models and 22 API routers; supported 32 AI workflow types; high-performance async architecture with monitoring",
        "Drift: 6 microservices with independent databases (Kafka, ZeroMQ); real-time sports analytics and WebSocket APIs; CI/CD and deployment automation"
      ],
      teamSize: "6 (2 Backend, 2 Frontend, 1 QA, 1 PM)"
    },
    {
      company: 'CJSC "Modern Financial Technologies"',
      position: "Python Developer",
      period: "Sep 2023 – Jun 2024",
      location: "Minsk, Belarus",
      description:
        "FinTech / installment and consumer credit — National Financial Platform for Installment and Consumer Loans: loan applications, partner integration, credit risk evaluation, and customer account management.",
      responsibilities: [
        "Designed and maintained RESTful APIs for financial products, partner integrations, and analytics dashboards",
        "Implemented authentication and role-based access control (JWT, OAuth2) for internal and external systems",
        "Developed data processing pipelines for loan applications, payment schedules, and transaction histories",
        "Integrated Redis caching to improve performance during peak traffic",
        "Deployed and maintained backend services in Docker containers, automated via TeamCity CI/CD",
        "Collaborated with QA and BA teams to ensure business logic accuracy and regulatory compliance",
        "Wrote unit and integration tests using Pytest, achieving over 85% test coverage",
        "Participated in code reviews, improved coding standards, and optimized database queries"
      ],
      achievements: [
        "Reduced API response latency by 25% through query optimization and caching",
        "Stabilized backend services, ensuring 99.9% uptime during production"
      ],
      techStack: "Python, Django, DRF, PostgreSQL, Redis, Docker, TeamCity, Nginx",
      teamSize: "~20 (7 Backend, 4 QA, 2 BA, 1 PM, 1 DevOps, 5 Frontend)"
    },
    {
      company: "Wimix LLC",
      position: "Python Backend Developer — SwipeLMS",
      period: "Aug 2022 – Sep 2023",
      location: "Minsk, Belarus",
      description:
        "EdTech — SwipeLMS: internal LMS for companies to create, assign, and track employee training programs, with admin features and mobile app integration.",
      responsibilities: [
        "Designed RESTful APIs for user management, course creation, and progress tracking",
        "Developed an admin panel for managing courses, lessons, and reports",
        "Integrated Redis caching and RabbitMQ for asynchronous tasks (e.g., report generation, notifications)",
        "Optimized SQL queries and implemented data indexing for performance under heavy load",
        "Configured Docker containers for development and production; participated in Rancher and Drone CI deployment setup",
        "Implemented authentication and role-based access (Admin/Manager/Employee)",
        "Wrote unit and integration tests (Pytest) for critical components",
        "Collaborated with frontend and mobile teams to synchronize API design"
      ],
      achievements: [
        "Reduced average response time by 30% through query optimization and caching",
        "Stabilized asynchronous reporting under peak load using message brokers",
        "Contributed to deployment automation and CI/CD pipeline setup"
      ],
      techStack: "Python, Django, DRF, PostgreSQL, Redis, RabbitMQ, Docker, Rancher, AWS, Yandex.Cloud",
      teamSize: "4–8 developers (QA, PM, PO included)"
    },
    {
      company: "Wimix LLC",
      position: "Python Backend Developer — Zegoal",
      period: "Jan 2022 – Aug 2023",
      location: "Minsk, Belarus",
      description:
        "Business automation — Zegoal: multi-tenant CRM and task automation platform for service companies (projects, clients, internal operations).",
      responsibilities: [
        "Developed backend services for task scheduling, status tracking, and customer management",
        "Designed data models for complex business workflows",
        "Implemented webhooks and RESTful integrations with third-party services",
        "Improved background processing using RabbitMQ and Redis for real-time updates",
        "Refactored legacy code for performance and maintainability",
        "Integrated AWS cloud services for data storage and backup",
        "Participated in Agile sprint planning, estimation, and code reviews",
        "Mentored junior developers and improved internal development standards"
      ],
      achievements: [
        "Improved system stability under high load (up to 10K active users)",
        "Increased reliability of background tasks by redesigning broker message flows",
        "Reduced deployment time by 40% through CI/CD pipeline optimization"
      ],
      techStack: "Python, Django, DRF, PostgreSQL, Redis, RabbitMQ, Docker, Rancher, AWS, Yandex.Cloud",
      teamSize: "4–8 developers (QA, PM, PO included)"
    },
    {
      company: "TeachMeSkills / Stormnet / IT Overone",
      position: "Programming Teacher",
      period: "Feb 2022 – Jun 2024 (Part-time)",
      location: "Minsk, Belarus",
      description:
        "Part-time teaching: lectures and workshops on Python, Django, and web development fundamentals.",
      responsibilities: [
        "Conducted lectures and workshops on Python, Django, and web development fundamentals",
        "Developed training programs and assignments to teach core programming principles",
        "Mentored junior developers, preparing them for commercial projects",
        "Reviewed student code, emphasizing OOP, SOLID principles, and clean code"
      ]
    },
    {
      company: 'OJSC "AGAT - Control Systems"',
      position: "Lead Engineer",
      period: "Feb 2015 – Oct 2021",
      location: "Minsk, Belarus",
      description:
        "Lead engineering role. Detailed scope, technologies, and outcomes from this period are available on request.",
      responsibilities: ["Further details about this role are available on request."]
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
      description:
        "Completed the EPAM UpSkill Lab program, focusing on Python backend fundamentals, teamwork, and project delivery."
    }
  ],
  projects: [
    {
      name: "Global Symfa Sales Automation (GSSA)",
      description:
        "Internal sales-cycle automation from lead generation through estimation and proposals—enrichment and outreach integrations, pipeline quality, and a uv workspace monorepo with a dedicated lead-scoring library.",
      technologies: [
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy 2",
        "asyncpg",
        "Alembic",
        "Next.js",
        "TypeScript",
        "Redis",
        "Taskiq",
        "MinIO",
        "Motor",
        "OpenAI",
        "HubSpot"
      ]
    },
    {
      name: "GNP — Client Portal & TrustLayer",
      description:
        "Client and admin portal around TrustLayer: FastAPI sync of parties, documents, and compliance entities into PostgreSQL; separate Next.js apps (admin, client, central SSO) on Ant Design.",
      technologies: [
        "FastAPI",
        "SQLAlchemy",
        "Alembic",
        "PostgreSQL",
        "TrustLayer",
        "SendGrid",
        "Next.js",
        "Redis"
      ]
    },
    {
      name: "HQ Powered AI",
      description:
        "FastAPI stack with PostgreSQL, Qdrant vector search, optional MS SQL access, LangChain-style agents (including NL-to-SQL), and Streamlit for demos or internal use.",
      technologies: ["FastAPI", "SQLAlchemy", "Qdrant", "LangChain", "Docker Compose", "uv"]
    },
    {
      name: "JigglMarket - Music NFT Marketplace",
      description:
        "Web platform combining music streaming, NFT marketplace, and social features for artists and labels—real-time chat and streaming.",
      technologies: [
        "Django",
        "Django REST Framework",
        "PostgreSQL",
        "Redis",
        "Celery",
        "Django Channels",
        "Google Cloud Storage",
        "Docker"
      ]
    },
    {
      name: "Neurodesign - AI Image Generation Platform",
      description:
        "AI image generation platform with advanced REST API, workflows (Text2Image, Inpainting, Image2Image, background removal), ComfyUI, Flux, and ControlNet.",
      technologies: [
        "FastAPI",
        "SQLAlchemy",
        "Alembic",
        "Kafka",
        "Redis",
        "Google Cloud Storage",
        "Docker",
        "Sentry",
        "ComfyUI",
        "Flux"
      ]
    },
    {
      name: "Drift - Sports Data Analysis",
      description:
        "Microservices for football match telemetry—player metrics, Kafka/ZeroMQ routing, real-time analytics and monitoring APIs.",
      technologies: [
        "FastAPI",
        "FastStream",
        "Django",
        "Django REST Framework",
        "Kafka",
        "ZeroMQ",
        "WebSockets",
        "Socket.IO",
        "Redis",
        "InfluxDB"
      ]
    }
  ],
  languages: [
    "Russian — Native",
    "English — B1+ (actively improving)",
    "German — A1"
  ],
  hobbies: ["Squash", "Puzzles", "Foreign languages", "Reading"]
};
