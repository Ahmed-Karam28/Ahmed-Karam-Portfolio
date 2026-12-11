export const personalInfo = {
  name: "Ahmed Karam",
  brandName: "AHMED.SEC",
  role: "Cloud-Native Full-Stack Engineer",
  tagline: "System Active",
  subtitle: "Building Scalable Web Applications & Architecting The Infrastructure That Powers Them.",
  valueProposition: {
    forWho: "Organizations seeking Full-Stack & Cloud Engineers",
    delivering: "High-performance web applications, complex API integrations, and resilient cloud/Linux hosting infrastructure",
    result: "Scalable, high-uptime web platforms with seamless deployment pipelines"
  },
  location: "Cairo, EG",
  university: "Egyptian Chinese University (ECU)",
  gpa: "3.3/4.0",
  email: "ahmedemara.se@gmail.com",
  github: "https://github.com/Ahmed-Karam28",
  linkedin: "https://www.linkedin.com/in/ahmed-karam-emara",
  cvPath: "/Ahmed_Karam_CV.pdf",
  profileImage: "/generated/profile.webp",
};

export const aboutMeBio = {
  paragraph1: "I build highly interactive, accessible, and performant web applications. My development process is rooted in Software Engineering principles, utilizing tools like Next.js, React, Tailwind CSS, and GSAP. I have extensive experience engineering complex frontend features, resolving intricate RTL layout challenges, and implementing full Arabic/English internationalization (i18n).",
  paragraph2: "Today, my engineering focus is centered on Linux system administration, enterprise networking, and automated workflows. I have hands-on experience provisioning headless Linux (Ubuntu) server environments on Raspberry Pi for deterministic multi-tier architectures, as well as simulating complex multi-site enterprise network topologies featuring Layer 3 switching, inter-VLAN routing, OSPF, and port security. Combining root-cause log analysis, Bash scripting, and Git-based version control, I bring a software engineer's analytical mindset to infrastructure stability, network reliability, and continuous automation."
};

export const stats = [
  { label: "Cumulative GPA", value: 3.3, format: (v) => `${v.toFixed(1)}/4.0`, type: "gpa" },
  { label: "Major Projects", value: 7, format: (v) => `${Math.floor(v)}+`, type: "projects" },
  { label: "Success Rate", value: 100, format: (v) => `${Math.floor(v)}%`, type: "success" },
  { label: "Started @ ECU", value: 2023, format: (v) => `${Math.floor(v)}`, type: "year" },
];

export const education = {
  degree: "Bachelor of Software Engineering",
  institution: "Egyptian Chinese University (ECU)",
  period: "2023 - Present",
  gpa: "3.3/4.0",
  courses: ["Linux (Ubuntu/CLI)", "Enterprise Networks (OSPF/VLANs)", "Data Structures", "Algorithms", "SDLC"],
  focusAreas: [
    "Headless Linux Systems Administration",
    "Enterprise Network Architecture & Routing",
    "Software & API Test Automation"
  ]
};

export const scholarship = {
  title: "Software Development – Software Tester",
  provider: "Digital Egypt Pioneers Initiative (DEPI) • Ministry Scholarship",
  period: "Nov 2025 – Jun 2026",
  status: "Completed",
  duration: "7 months",
  description: "Comprehensive national scholarship training in software QA, test case execution, Postman API testing, and Selenium automation frameworks.",
  modules: [
    "Java Programming Fundamentals",
    "Fundamentals of Testing (ISTQB)",
    "SDLC & Defect Lifecycle (Jira)",
    "API Endpoint Testing (Postman)",
    "Test Automation (Selenium WebDriver)",
    "CI/CD Pipeline Foundations"
  ],
  tags: ["Agile/Scrum", "Test Automation", "Selenium", "Postman", "API Testing"]
};

export const bentoSkillDomains = [
  {
    id: "infrastructure-networking",
    number: "01",
    title: "Infrastructure & Enterprise Networking",
    subtitle: "Linux Administration & Layer 3 Routing",
    description: "Provisioning headless Linux server environments, managing daemon services, Layer 3 switching, inter-VLAN routing, and OSPF protocols.",
    tools: ["Linux (Ubuntu/CLI)", "Headless Systems", "Routing & Switching", "Inter-VLAN", "OSPF", "Port Security"]
  },
  {
    id: "scripting-automation",
    number: "02",
    title: "OS, Scripting & Automation",
    subtitle: "System Daemons & Automation Pipelines",
    description: "Automating system tasks, configuring systemd background daemons, root-cause log analysis, and Git version control.",
    tools: ["Bash Scripting", "Systemd Services", "Log Analysis", "Git & GitHub", "CI/CD Foundations"]
  },
  {
    id: "frontend-web-architecture",
    number: "03",
    title: "Frontend & Web Architecture",
    subtitle: "Interactive UIs & Performance",
    description: "Developing highly interactive, responsive, and localized user interfaces with a strong focus on performance optimization and complex DOM animations.",
    tools: ["React", "Next.js", "TypeScript / JavaScript", "Tailwind CSS", "GSAP"]
  },
  {
    id: "quality-operations",
    number: "04",
    title: "Testing, Quality & Operations",
    subtitle: "Test Automation & Agile Execution",
    description: "Building automated testing scripts, endpoint validation, defect lifecycle management, and Agile sprint execution.",
    tools: ["Selenium WebDriver", "Postman API", "Jira", "Agile / Scrum", "SDLC"]
  }
];

export const techStackRibbon = [
  "Linux (Ubuntu/CLI)", "Enterprise Networking", "OSPF", "VLANs", "Bash Scripting",
  "Python", "Java", "C++", "Git & GitHub", "Selenium WebDriver",
  "Postman API", "Jira", "ROS2", "Systemd"
];

export const projects = [
  {
    id: "releasegate",
    number: "01",
    category: "Release Control Plane",
    badge: "LIVE • 2026",
    color: "teal",
    title: "ReleaseGate - Feature Flag Release Control Plane",
    subtitle: "Governed Feature Flag Releases",
    headline: "Feature Flag Release Governance",
    description: "A self-hosted release control plane for feature flags: production changes need a second approver, rollout is deterministic per user, and a circuit breaker rolls a failing release back without a deploy.",
    longDescription: "ReleaseGate treats every production flag change as a governed release rather than a merge: a second engineer approves it, a sticky hash keeps each user's bucket stable as the rollout percentage moves, and a circuit breaker watches the error rate and rolls the flag back on its own. Every state change lands in a SHA-256 hash-chained audit log that the database refuses to update or delete.",
    metrics: [
      { label: "Stack", value: "React + FastAPI" },
      { label: "Team", value: "3 engineers" },
      { label: "Status", value: "Live" }
    ],
    implementation: [
      "Owned the backlog as Product Owner and built the evaluation engine, live sandbox and dashboard in a three-person team",
      "Bucketed every user with a SHA-256 sticky hash per environment, so raising a rollout percentage never drops someone who was already enabled",
      "Enforced four-eyes approval in the API: the author of a production change gets a 403 on their own release, and the diff is recorded before anyone signs it",
      "Tripped the circuit breaker at a 5% error rate over 20 or more samples in a rolling 60 seconds, rolling the flag back and writing exactly one audit entry",
      "Chained every audit entry to the previous hash and rejected UPDATE and DELETE with database triggers, so a tampered row breaks every hash after it"
    ],
    tags: ["React 19", "TypeScript", "FastAPI", "SQLAlchemy 2", "SQLite", "Docker Compose", "GitHub Actions"],
    liveLink: "https://releasegate-frontend.vercel.app",
    githubLink: null,
    image: "/generated/releasegate-flags.webp",
    images: [
      { src: "/generated/releasegate-flags.webp", caption: "Feature flags across dev, staging and production" },
      { src: "/generated/releasegate-approvals.webp", caption: "Four-eyes approval queue with production diffs" }
    ]
  },
  {
    id: "moodfood",
    number: "02",
    category: "Restaurant Discovery Platform",
    badge: "FULL-STACK • 2025",
    color: "amber",
    title: "MoodFood — Restaurant Discovery Platform",
    subtitle: "Saudi Restaurant Discovery Platform",
    headline: "Restaurant Discovery Platform",
    description: "Comprehensive restaurant discovery platform for Saudi Arabia, helping users explore restaurants, ratings, menus, food and beverage offerings, locations, and detailed venue information.",
    longDescription: "Comprehensive restaurant discovery platform for Saudi Arabia, helping users explore restaurants, ratings, menus, food and beverage offerings, locations, and detailed venue information.",
    metrics: [
      { label: "Stack", value: "Next.js + Express" },
      { label: "Database", value: "MySQL / Sequelize" },
      { label: "Type", value: "Full Stack" }
    ],
    implementation: [
      "Engineered RESTful API architecture with Node.js, Express, TypeScript, and Sequelize ORM",
      "Built a modern interactive restaurant discovery experience with Next.js and Tailwind CSS",
      "Implemented restaurant, menu, product, and location data management",
      "Designed multi-role authentication and permission management for platform administration"
    ],
    tags: ["Next.js", "TypeScript", "Node.js", "Express", "Sequelize", "MySQL", "Tailwind CSS", "REST API"],
    liveLink: "https://moodfoodksa.com/",
    githubLink: null,
    image: "/generated/moodfoodhero1.webp",
    images: [
      { src: "/generated/moodfoodhero1.webp", caption: "Restaurant Discovery & Exploration" },
      { src: "/generated/moodfoodadmin1.webp", caption: "Admin Dashboard - Analytics & Overview" },
      { src: "/generated/moodfoodadmin2.webp", caption: "Admin Dashboard - Restaurant & Menu Management" }
    ]
  },
  {
    id: "nasj",
    number: "03",
    category: "E-commerce",
    badge: "E-COMMERCE • 2025",
    color: "emerald",
    title: "NASJ - Luxury E-commerce Platform",
    subtitle: "Highly Performant B2C Web Store",
    headline: "Highly Performant B2C Web Store",
    description: "Architected and deployed a highly performant B2C web store. Built frontend interfaces for product/category management and integrated Next.js API routes with Dockerized environments to handle reliable SMTP email notifications and build-time variables.",
    longDescription: "Architected and deployed a highly performant B2C web store. Built frontend interfaces for product/category management and integrated Next.js API routes with Dockerized environments to handle reliable SMTP email notifications and build-time variables.",
    metrics: [
      { label: "Stack", value: "Next.js" },
      { label: "Infra", value: "Docker" },
      { label: "Type", value: "E-commerce" }
    ],
    implementation: [
      "Architected and deployed a highly performant B2C web store",
      "Built frontend interfaces for product/category management",
      "Integrated Next.js API routes for seamless data handling",
      "Configured Dockerized environments for reliable SMTP notifications"
    ],
    tags: ["Next.js", "Docker", "API Routes"],
    liveLink: null,
    githubLink: null,
    image: "/generated/nasj1.webp",
    images: [
      { src: "/generated/nasj1.webp", caption: "NASJ Storefront" },
      { src: "/generated/nasj2.webp", caption: "Product Discovery" },
      { src: "/generated/nasj3_admin.webp", caption: "Admin Dashboard Overview" },
      { src: "/generated/nasj4_admin.webp", caption: "Category Management" }
    ]
  },
  {
    id: "hekayah",
    number: "04",
    category: "Full-Stack Application",
    badge: "FULL-STACK • 2025",
    color: "amber",
    title: "Hekayah - AI-Assisted Manga Platform",
    subtitle: "AI-Powered Comic Creation Platform",
    headline: "AI-Powered Comic Creation Platform",
    description: "Developed frontend features and automated testing suites for an AI-powered comic creation platform. Engineered complete Arabic localization (i18n), resolved complex RTL layout shifts in project creation modals, and built end-to-end QA automation.",
    longDescription: "Developed frontend features and automated testing suites for an AI-powered comic creation platform. Engineered complete Arabic localization (i18n), resolved complex RTL layout shifts in project creation modals, and built end-to-end QA automation.",
    metrics: [
      { label: "Stack", value: "React + Next.js" },
      { label: "QA", value: "Automation" },
      { label: "Type", value: "Full Stack" }
    ],
    implementation: [
      "Developed frontend features for AI-powered comic creation platform",
      "Engineered complete Arabic localization (i18n)",
      "Resolved complex RTL layout shifts in project creation modals",
      "Built end-to-end QA automation testing suites"
    ],
    tags: ["React", "Next.js", "Tailwind CSS", "QA Automation"],
    liveLink: null,
    githubLink: null,
    image: "/generated/hekayah.webp",
    images: [
      { src: "/generated/hekayah.webp", caption: "Hekayah Platform Interface" }
    ]
  },
  {
    id: "easyrent",
    number: "05",
    category: "Web Application",
    badge: "LIVE • 2025",
    color: "green",
    title: "EasyRent - Property Rental Platform",
    subtitle: "AI-Powered Property Rental Platform",
    headline: "AI-Powered Property Rental Platform",
    description: "AI-powered property rental platform for finding apartments, villas, and chalets in Egypt. Features virtual tours, smart property matching algorithm, verified listings, instant booking with digital contracts, and seamless search experience.",
    longDescription: "Modern real estate platform connecting renters with verified properties through AI matching, virtual tours, and instant digital contracts for apartments, villas, and chalets across Egypt.",
    metrics: [
      { label: "Stack", value: "React" },
      { label: "Type", value: "Full Stack" },
      { label: "Status", value: "Live" }
    ],
    implementation: [
      "Built AI-powered property matching algorithm for personalized recommendations",
      "Implemented virtual tour system with interactive property exploration",
      "Created instant booking flow with digital contract generation",
      "Integrated property verification system with ground team validation"
    ],
    tags: ["React", "AI Matching", "Virtual Tours", "Digital Contracts"],
    liveLink: "https://easyrenteg.vercel.app/",
    githubLink: null,
    previousGithubLink: "https://github.com/Ahmed-Karam28/easy-rent", // Existing source URL returns 404; retained for owner review.
    image: "/generated/easyrent.webp",
    images: [
      { src: "/generated/easyrent.webp", caption: "EasyRent Platform Interface" }
    ]
  },
  {
    id: "dental-clinic",
    number: "06",
    category: "Healthcare",
    badge: "LIVE • 2025",
    color: "blue",
    title: "Modern Dental Practice Platform",
    subtitle: "Dental Clinic Management System",
    headline: "Dental Clinic Management System",
    description: "A comprehensive clinic management system featuring real-time booking wizard, Firebase backend, bilingual interface with professional RTL support, and integrated multi-channel notifications (Email, WhatsApp, Telegram).",
    longDescription: "Full-stack healthcare platform with real-time booking, bilingual support (EN/AR with RTL), and multi-channel notifications for seamless patient management.",
    metrics: [
      { label: "Stack", value: "React 19" },
      { label: "Languages", value: "EN + AR" },
      { label: "Status", value: "Live" }
    ],
    implementation: [
      "Built 4-step booking wizard with real-time validation & working hours enforcement",
      "Implemented multi-channel notifications (EmailJS, WhatsApp, Telegram, Firestore)",
      "Created professional bilingual UI with RTL support for Arabic",
      "Developed admin dashboard with Firebase Auth & real-time sync"
    ],
    tags: ["React 19", "Firebase", "Tailwind CSS", "i18n/RTL", "Vite"],
    liveLink: "https://drmoustafa.vercel.app/",
    githubLink: null,
    previousGithubLink: "https://github.com/Ahmed-Karam28/dental-clinic", // Existing source URL returns 404; retained for owner review.
    image: "/generated/clinic1.webp",
    images: [
      { src: "/generated/clinic1.webp", caption: "Dental Practice Landing & Overview" },
      { src: "/generated/clinic2.webp", caption: "Booking Wizard & Scheduling" }
    ]
  },
  {
    id: "mariam-portfolio",
    number: "07",
    category: "Architecture Portfolio Website",
    badge: "CLIENT • 2025",
    color: "amber",
    title: "Architecture Portfolio Website",
    subtitle: "Professional Architecture Firm Portfolio",
    headline: "Architecture Firm Portfolio Website",
    description: "Professional architecture portfolio website showcasing hospitality, residential, and mixed-use projects across Egypt, with dynamic project pages, responsive layouts, SEO optimization, and smooth interactive experiences.",
    longDescription: "Professional architecture portfolio website showcasing hospitality, residential, and mixed-use projects across Egypt, with dynamic project pages, responsive layouts, SEO optimization, and smooth interactive experiences.",
    metrics: [
      { label: "Framework", value: "Next.js 14" },
      { label: "Type", value: "Client Work" },
      { label: "Status", value: "Production" }
    ],
    implementation: [
      "Built dynamic project routing with slug-based architecture project pages",
      "Implemented smooth scroll-driven interactions and motion with Framer Motion",
      "Developed SEO-optimized pages with Open Graph and social sharing metadata",
      "Created a responsive mobile-first experience across desktop, tablet, and mobile"
    ],
    tags: ["Next.js 14", "TypeScript", "Framer Motion", "CSS Modules", "SEO"],
    liveLink: "https://mariam-portofolio.vercel.app/",
    githubLink: null,
    image: "/generated/archeticture-portofolio.webp",
    images: [
      { src: "/generated/archeticture-portofolio.webp", caption: "Architecture Portfolio Showcase" }
    ]
  },
  {
    id: "headless-linux-wheelchair",
    number: "08",
    category: "Linux & Systems",
    badge: "LINUX ADMIN • ROS 2",
    color: "emerald",
    title: "Headless Linux & ROS 2 Wheelchair Robotics Server",
    subtitle: "Headless Linux Server Setup, Daemon Services & ROS 2 Middleware",
    headline: "Headless Linux Server Architecture & ROS 2 Wheelchair Robotics",
    description: "Configured and deployed a headless Linux server environment on Raspberry Pi to orchestrate autonomous wheelchair robotics. Configured systemd background daemons, ROS 2 pub/sub services, network interfaces, low-latency telemetry, and remote SSH administration.",
    longDescription: "Server administration and robotics middleware project. Transformed a Raspberry Pi into a dedicated headless Linux server running ROS 2 (Robot Operating System), orchestrating background system daemons, hardware abstraction layers, motor actuation nodes, and remote network control.",
    metrics: [
      { label: "OS / Kernel", value: "Headless Linux" },
      { label: "Middleware", value: "ROS 2 Services" },
      { label: "Hardware", value: "Raspberry Pi" }
    ],
    implementation: [
      "Provisioned & secured headless Linux server environment on Raspberry Pi with custom networking & SSH administration",
      "Configured systemd background daemons for automated ROS 2 node startup, health checks, and process isolation",
      "Architected ROS 2 publisher/subscriber nodes for real-time sensor telemetry and low-latency motor control",
      "Managed Linux kernel resource allocation, serial hardware interfaces, and multi-threaded sensor pipelines"
    ],
    tags: ["Linux Administration", "Headless Server", "ROS 2", "Raspberry Pi", "Systemd Services", "SSH", "C++", "Python"],
    liveLink: null,
    githubLink: null,
    image: null,
    images: []
  },
  {
    id: "bluetooth-control",
    number: "09",
    category: "Hardware",
    badge: "v1.0.2 • 2024",
    color: "cyan",
    title: "Bluetooth Control Unit",
    subtitle: "Smart Autonomous Vehicle System",
    headline: "Smart Autonomous Vehicle System",
    description: "A wireless robotic system architected with Arduino Uno. Utilizes HC-05 modules for command transmission from mobile interfaces to L298N motor drivers.",
    longDescription: "End-to-end embedded systems project integrating multiple sensors, motor drivers, and wireless communication protocols.",
    metrics: [
      { label: "Response Time", value: "<50ms" },
      { label: "Range", value: "~10m" },
      { label: "Success Rate", value: "98%" }
    ],
    implementation: [
      "Architected bidirectional Bluetooth protocol using HC-05 modules",
      "Implemented PWM motor control with L298N driver integration",
      "Developed Android companion app for real-time command transmission",
      "Optimized signal processing to achieve <50ms latency"
    ],
    tags: ["C++", "Hardware", "Bluetooth", "Robotics"],
    liveLink: null,
    githubLink: null,
    previousGithubLink: "https://github.com/Ahmed-Karam28/bluetooth-control-unit", // Existing source URL returns 404; retained for owner review.
    image: "/generated/bluetooth-control.webp",
    images: [
      { src: "/generated/bluetooth-control.webp", caption: "Smart Robotic Car & Mobile Telemetry Controller" }
    ]
  },
];

export const experienceTimeline = [
  {
    period: "2023 – Present",
    title: "B.Sc. Software Engineering",
    org: "Egyptian Chinese University (ECU)",
    color: "cyan",
    desc: "GPA 3.3/4.0 · Data Structures · OOP · Algorithms · Networks · Embedded Systems",
    tags: ["Computer Science", "GPA 3.3/4.0"],
    active: true
  },
  {
    period: scholarship.period,
    status: scholarship.status,
    title: "DEPI Scholar — Software Testing Track",
    org: "Ministry of Communications & IT, Egypt",
    color: "green",
    desc: "7-month national scholarship · ISTQB Fundamentals · Selenium · Agile · Capstone project",
    tags: ["ISTQB", "Selenium", "Agile"],
    active: false
  },
  {
    period: "2025 – 2026",
    title: "Freelance Web Developer",
    org: "Independent · Client Projects",
    color: "violet",
    desc: "3 production apps shipped · EasyRent, Dental Clinic, Architecture Portfolio · React · Next.js · Firebase",
    tags: ["React", "Next.js", "Firebase"],
    active: false
  },
  {
    period: "2022",
    title: "Google IT Support & Networking",
    org: "Google / Coursera",
    color: "indigo",
    desc: "3 certificates · Technical Support · TCP/IP Networking · Operating Systems",
    tags: ["TCP/IP", "Linux", "IT Support"],
    active: false
  }
];

export const certifications = [
  {
    title: "DEPI · Software Tester",
    issuer: "Digital Egypt Pioneers Program / MCIT",
    date: "July 2026",
    file: "/certifications/Ahmed Karam Sabri Emara.pdf",
    credentialId: null,
    verifyUrl: null,
  },
  {
    title: "Cybersecurity Foundations",
    issuer: "LinkedIn Learning",
    date: "2025",
    color: "blue",
    tags: ["Network Security", "Threat Analysis", "OWASP"],
    file: "/certifications/CertificateOfCompletion_Cybersecurity Foundations (2).pdf",
    credentialId: null,
    verifyUrl: null,
    screenshot: "/certifications/photo (2).png"
  },
  {
    title: "Operating Systems and You: Becoming a Power User",
    issuer: "Google / Coursera",
    date: "2022",
    color: "purple",
    tags: ["Linux", "Windows OS", "CLI", "File Systems"],
    file: "/certifications/Coursera VN6LBGJ74LQS.pdf",
    credentialId: "VN6LBGJ74LQS",
    verifyUrl: "https://coursera.org/verify/VN6LBGJ74LQS",
    screenshot: "/certifications/Screenshot 2026-02-18 081755.png"
  },
  {
    title: "Technical Support Fundamentals",
    issuer: "Google / Coursera",
    date: "2022",
    color: "cyan",
    tags: ["IT Support", "Troubleshooting", "Customer Service"],
    file: "/certifications/Coursera BY9PGQKZMGW6.pdf",
    credentialId: "BY9PGQKZMGW6",
    verifyUrl: "https://coursera.org/verify/BY9PGQKZMGW6",
    screenshot: "/certifications/Screenshot 2026-02-18 081711.png"
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google / Coursera",
    date: "2022",
    color: "cyan",
    tags: ["TCP/IP", "DNS/DHCP", "Network Protocols", "OSI Model"],
    file: "/certifications/Coursera 68JFV9UCUP44.pdf",
    credentialId: "68JFV9UCUP44",
    verifyUrl: "https://coursera.org/verify/68JFV9UCUP44",
    screenshot: "/certifications/Screenshot 2026-02-18 081732.png"
  },
  {
    title: "EF SET English Certificate",
    issuer: "EF Standard English Test",
    date: "2024",
    color: "green",
    tags: ["C2 Proficient", "Reading", "Listening"],
    file: "/certifications/EF SET Certificate.pdf",
    credentialId: null,
    verifyUrl: "https://cert.efset.org/vCXPDk",
    screenshot: null
  }
];
