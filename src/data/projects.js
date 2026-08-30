// ============================================================
// EDIT THIS FILE to add, remove, or update projects.
// The UI (cards + modal) renders automatically from this array —
// you never need to touch component code to update a project.
//
// Field guide:
//   image      -> path under /public (e.g. "/projects/campuscare.jpg"),
//                 or null to show the "add screenshot" placeholder.
//   github     -> full https URL, or null to hide the GitHub button.
//   liveDemo   -> full https URL, or null to hide the Live Demo button.
//   achievement-> short string shown as a badge, or null for none.
// ============================================================

export const projects = [
  {
    id: "campuscare",
    title: "CampusCare Maintenance Management System",
    category: "Full-Stack / Mobile Application",
    description:
      "A full-stack mobile maintenance management system designed to support maintenance issue reporting and management through a structured ticket-based workflow.",
    technologies: ["React Native", "Node.js", "Express", "PostgreSQL", "Supabase"],
    objective:
      "To provide a structured, ticket-based system for reporting, assigning, and tracking maintenance issues.",
    contribution: [
      "Built the full-stack mobile application",
      "Implemented role-based authentication",
      "Designed RESTful APIs",
      "Built issue reporting and assignment management",
      "Implemented status tracking and comments",
      "Integrated PostgreSQL/Supabase",
      "Added photo upload support",
      "Structured a modular backend architecture",
    ],
    image: null,
    github: "https://github.com/salmawalidd/CampusCare_project.git",
    liveDemo: null,
    achievement: null,
  },
  {
    id: "real-estate-crm",
    title: "Real Estate CRM",
    category: "Full-Stack Web Application",
    description:
      "A full-stack real estate CRM application built to centralize customer, property, reservation, and project management through a RESTful architecture.",
    technologies: ["React", "Laravel", "PHP", "REST APIs", "Laravel Sanctum", "SQL", "Git", "GitHub"],
    objective:
      "To provide a secure, role-based platform for managing customers, properties, reservations, projects, and handovers in one centralized system.",
    contribution: [
      "Built reusable React components and application routing",
      "Implemented role-based navigation and access control",
      "Developed CRUD operations with validation",
      "Implemented authentication and error handling",
      "Designed database migrations, seeders, and Eloquent ORM models",
      "Integrated frontend and backend through REST APIs",
      "Collaborated using Git/GitHub",
    ],
    image: null,
    github: "https://github.com/salmawalidd/crm.git",
    liveDemo: null,
    achievement: null,
  },
  {
    id: "employee-management-db",
    title: "Employee Management System Database",
    category: "Database / Business Systems",
    description:
      "A relational database project designed to support employee lifecycle management and structured employee data processing.",
    technologies: ["SQL", "MySQL"],
    objective: "To structure and manage employee data with data integrity and automated business logic.",
    contribution: [
      "Designed the relational database schema",
      "Built stored procedures and transactions",
      "Implemented triggers and validation rules",
      "Enforced data integrity",
      "Developed weighted KPI evaluation logic",
    ],
    image: null,
    github: "https://github.com/salmawalidd/hrms.git",
    liveDemo: null,
    achievement: null,
  },
  {
    id: "aws-cloud-architecture",
    title: "AWS Cloud Architecture Project",
    category: "Cloud / Infrastructure",
    description: "Deployment of a web application on AWS with load balancing, auto scaling, and performance monitoring.",
    technologies: ["AWS", "EC2", "S3", "Load Balancer", "CloudWatch", "Auto Scaling"],
    objective: "To deploy and manage a scalable, monitored web application environment on AWS.",
    contribution: [
      "Deployed the web application using EC2",
      "Configured static asset storage using S3",
      "Set up load balancing",
      "Configured auto scaling",
      "Implemented performance monitoring using CloudWatch",
    ],
    image: null,
    github: "https://github.com/salmawalidd/Cloud_Computing-.git",
    liveDemo: null,
    achievement: null,
  },
  {
    id: "savebite",
    title: "SaveBite",
    category: "Business Simulation / Business Project",
    description:
      "SaveBite is a business concept designed to reduce food waste by connecting businesses with surplus food to consumers through affordable offers. The platform creates value for both sides by helping businesses minimize unsold food while giving consumers access to lower-cost meals.",
    technologies: ["Business Strategy", "Market Research", "Business Modeling", "Pitching", "Teamwork"],
    objective:
      "To develop a sustainable business solution that addresses food waste while creating economic value for businesses and affordable opportunities for consumers.",
    contribution: [
      "Business model development & strategy",
      "Market research and problem identification",
      "Presentation and pitching",
      "Team collaboration and business analysis",
    ],
    image: null,
    github: null,
    liveDemo: null,
    achievement: "🥉 3rd Place — SharkTech Event",
    achievementNote:
      "Presented SaveBite to a panel of industry professionals as part of the Business Simulation Course.",
  },
];
