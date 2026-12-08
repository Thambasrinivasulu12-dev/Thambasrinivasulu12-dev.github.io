/**
 * Portfolio Data Configuration (Single Source of Truth)
 * ------------------------------------------------------
 * Update your personal details, resume path, social links,
 * internships, and certifications here without editing HTML.
 */

window.PORTFOLIO_DATA = {
  profile: {
    fullName: "Thamba Srinivasulu",
    initials: "TS",
    availabilityText: "Open to Entry-Level Opportunities (2026 Batch)",
    subtitle: "ECE Graduate | Python Developer | Software Developer | Tech Enthusiast.",
    heroSummary:
      "2026 B.Tech Electronics and Communication Engineering graduate from Siddharth Institute of Engineering and Technology, building reliable Python & Django applications and ready to contribute to Software Development and IT Support teams.",
    typingRoles: [
      "Python Developer.",
      "Software Developer.",
      "IT Support Engineer.",
      "B.Tech ECE Graduate."
    ],
    profileImage: "assets/images/profile-avatar.svg",
    resumeUrl: "assets/resume/thamba_srinivasulu_resume-.pdf",
    email: "thambasrinivasulu12@gmail.com",
    emailHref: "mailto:thambasrinivasulu12@gmail.com",
    githubUrl: "https://github.com/Thambasrinivasulu12-dev",
    githubLabel: "github.com/Thambasrinivasulu12-dev",
    linkedinUrl: "https://www.linkedin.com/in/srinivasulu-thamba",
    linkedinLabel: "linkedin.com/in/srinivasulu-thamba",
    // Optional: Add a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx")
    // to send contact form submissions without opening the visitor's email client.
    formEndpoint: ""
  },

  aboutHighlights: [
    {
      label: "Degree & Batch",
      value: "B.Tech ECE (2026)",
      detail: "Siddharth Institute of Engineering and Technology"
    },
    {
      label: "Target Roles",
      value: "Entry-Level / Fresher",
      detail: "Python Developer, Software Developer & IT Support"
    },
    {
      label: "Primary Stack",
      value: "Python • Django • SQL",
      detail: "Full-stack MVT web apps, database modeling & reporting"
    },
    {
      label: "Core Strengths",
      value: "Analytical & Adaptable",
      detail: "Structured debugging, clean code, and fast upskilling"
    }
  ],

  skills: [
    {
      name: "Python",
      category: "backend",
      level: 88,
      levelLabel: "Strong Foundation",
      description: "Object-oriented programming, data structures, scripting, file handling, and backend logic.",
      icon: "python"
    },
    {
      name: "Django",
      category: "backend",
      level: 84,
      levelLabel: "Project Proven",
      description: "MVT architecture, ORM queries, authentication, RBAC, dynamic formsets, and atomic transactions.",
      icon: "django"
    },
    {
      name: "SQL",
      category: "backend",
      level: 82,
      levelLabel: "Proficient",
      description: "Relational schema design, joins, aggregations, constraints, and SQLite database management.",
      icon: "sql"
    },
    {
      name: "HTML",
      category: "frontend",
      level: 90,
      levelLabel: "Proficient",
      description: "Semantic HTML5 markup, accessible forms, SEO structure, and Django template inheritance.",
      icon: "html"
    },
    {
      name: "CSS",
      category: "frontend",
      level: 85,
      levelLabel: "Proficient",
      description: "Responsive layouts with Flexbox & Grid, modern styling, transitions, and Bootstrap integration.",
      icon: "css"
    },
    {
      name: "Excel",
      category: "tools",
      level: 80,
      levelLabel: "Working Proficiency",
      description: "Data organization, formulas, lookup functions, pivot summaries, and CSV reporting workflows.",
      icon: "excel"
    },
    {
      name: "Git and GitHub",
      category: "tools",
      level: 83,
      levelLabel: "Version Control",
      description: "Branching, committing, merging, repository documentation, and collaborative code management.",
      icon: "git"
    }
  ],

  projects: [
    {
      id: "stockpulse-ims",
      title: "StockPulse IMS — Inventory Management System",
      category: "Python & Django Full-Stack App",
      shortDescription:
        "A responsive inventory management system built with Python, Django, and SQLite featuring role-based access control, purchase & sales workflows, low-stock alerts, Chart.js analytics, and CSV exports.",
      fullDescription:
        "StockPulse IMS helps small businesses track products, categories, suppliers, and real-time stock movements cleanly. Built using Django's MVT pattern and a dedicated transactional service layer with row locking to guarantee stock counts and audit logs stay synchronized.",
      image: "assets/images/project-stockpulse.svg",
      imageAlt: "StockPulse IMS Inventory Management System dashboard preview",
      technologies: ["Python", "Django", "SQLite / SQL", "HTML & CSS", "Bootstrap 5", "Chart.js"],
      features: [
        "Role-Based Access Control (Admin & Staff) with custom User model and server-side permissions",
        "Interactive KPI dashboard with Chart.js visualizations and live low-stock alert counters",
        "Multi-item Purchase & Sales orders using dynamic formsets and atomic database transactions",
        "Complete Product, Category, and Supplier CRUD with search, filtering, and pagination",
        "Filterable Stock, Purchase, Sales, and Low-Stock reports with one-click CSV export"
      ],
      githubUrl: "https://github.com/Thambasrinivasulu12-dev/Inventory-management-system..git"
    },
    {
      id: "jobconnect-portal",
      title: "JobConnect — Online Job Application Portal",
      category: "Python & Django Web Platform",
      shortDescription:
        "A complete job application portal built with Python, Django, SQLite, and JavaScript enabling candidate profiles, resume uploads, multi-filter job search, application status tracking, and admin management.",
      fullDescription:
        "JobConnect streamlines the end-to-end hiring workflow for candidates and recruiters. Candidates manage profiles and PDF/DOCX resumes with live completion tracking, while recruiters review applications and update hiring pipeline stages from a dedicated dashboard.",
      image: "assets/images/project-jobconnect.svg",
      imageAlt: "JobConnect Online Job Application Portal interface preview",
      technologies: ["Python", "Django", "SQLite / SQL", "JavaScript", "HTML & CSS", "Bootstrap 5"],
      features: [
        "Secure authentication with PBKDF2 password hashing and CSRF-protected sessions",
        "Candidate profile builder with live completion progress and PDF/DOCX resume upload validation",
        "Multi-filter job search across keywords, skills, location, company, and job type",
        "Database-enforced duplicate application prevention and live status tracking",
        "Staff-only Admin Dashboard to publish vacancies and review candidate applications"
      ],
      githubUrl: "https://github.com/Thambasrinivasulu12-dev/jobconnect-django-portal.git"
    }
  ],

  education: [
    {
      degree: "B.Tech in Electronics and Communication Engineering (ECE)",
      institution: "Siddharth Institute of Engineering and Technology",
      year: "Graduation Year: 2026",
      badge: "Undergraduate Degree",
      details: [
        "Built a strong analytical foundation in engineering problem-solving, digital systems, and logical troubleshooting.",
        "Focused self-directed practice on Python programming, Django web development, relational databases (SQL), and version control with Git & GitHub."
      ]
    }
  ],

  /**
   * EXPERIENCE & CERTIFICATIONS
   * Intentionally kept free of fabricated entries.
   * When you complete an internship, training program, or certification,
   * add objects to `internships` or `certifications` using the examples below.
   *
   * Example internship item:
   * {
   *   role: "Python Developer Intern",
   *   organization: "Company Name",
   *   duration: "May 2025 - Jul 2025",
   *   description: "Worked on REST APIs, database queries, and automated scripts."
   * }
   *
   * Example certification item:
   * {
   *   title: "Python for Everybody Specialization",
   *   issuer: "Coursera / Platform Name",
   *   date: "2026",
   *   credentialUrl: "https://..."
   * }
   */
  internships: [],
  certifications: []
}
