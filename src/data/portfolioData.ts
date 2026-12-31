export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  category: 'ERP & E-Commerce' | 'SaaS & Search' | 'EdTech' | 'Web Portals';
  accent: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: string;
  liveUrl?: string;
  liveDomain?: string;
  screenshots?: ProjectScreenshot[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: string;
  period: string;
  current?: boolean;
  bullets: string[];
  tech: string[];
  liveLinks?: { label: string; url: string }[];
}

export interface SkillGroup {
  category: string;
  iconName: 'code' | 'layout' | 'server' | 'database' | 'cloud' | 'shield' | 'chart';
  skills: string[];
}

export const PROFILE = {
  name: 'Jagadeesh Aditya Kollu',
  firstName: 'Jagadeesh Aditya',
  lastName: 'Kollu',
  role: 'Full Stack Developer',
  tagline: 'Architecting scalable multi-role web platforms from database to cloud deployment.',
  location: 'Hyderabad, India',
  email: 'kollujaditya@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jagadeesh-aditya-kollu-146824210',
  linkedinHandle: 'jagadeesh-aditya-kollu-146824210',
  github: 'https://github.com/Aditya-K21',
  githubHandle: 'Aditya-K21',
  resumeUrl: '/Jagadeesh_Aditya_Kollu_Resume.pdf',
  photoUrl: '/profile.png',
  availability: 'Open to Full-Time Roles · Immediate Joiner',
  summary:
    'Full Stack Developer with 2+ years of experience building and deploying production web applications across frontend, backend, relational & search databases, and CI/CD workflows. Experienced in delivering multi-role ERP systems, hiring portals, legal EdTech platforms, and e-commerce applications. Available immediately for permanent full-time roles.',
  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '5', label: 'Platforms Delivered' },
    { value: '7-Role', label: 'RBAC Architecture' },
    { value: 'E2E', label: 'Cloud & CI/CD Delivery' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend Engineering',
    iconName: 'layout',
    skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend & APIs',
    iconName: 'server',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'FastAPI', 'Flask', 'Laravel'],
  },
  {
    category: 'Databases & Search',
    iconName: 'database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Elasticsearch'],
  },
  {
    category: 'Security & Architecture',
    iconName: 'shield',
    skills: [
      'Role-Based Access Control (RBAC)',
      'JWT Auth & Multi-Role Sessions',
      'Payment Gateway Integration',
      'SQL Query Optimization',
    ],
  },
  {
    category: 'Cloud & DevOps',
    iconName: 'cloud',
    skills: ['DigitalOcean', 'GitHub Actions', 'CI/CD Pipelines', 'Git Workflows'],
  },
  {
    category: 'Languages & Analytics',
    iconName: 'chart',
    skills: ['Python', 'SQL', 'PHP', 'NumPy', 'Power BI'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'iscribbo',
    title: 'iSCRIBBO',
    subtitle: 'Online Store, Custom CMS & 7-Role ERP Platform',
    organization: 'iD Labs',
    period: 'Oct 2026 – Present',
    category: 'ERP & E-Commerce',
    accent: '#06b6d4',
    metrics: 'Solo E2E Build · 7 RBAC Dashboards',
    liveUrl: 'https://iscribbo.com',
    liveDomain: 'iscribbo.com',
    screenshots: [
      {
        src: '/projects/iscribbo-hero.jpg',
        caption: 'iscribbo.com — Storefront, SISPRO & Multi-Role Learning Platform',
      },
    ],
    summary:
      'End-to-end e-commerce storefront, content management system, and enterprise resource planning suite engineered and deployed solo.',
    highlights: [
      'Built and deployed the entire platform solo across React frontend, Node.js/TypeScript backend, PostgreSQL database, and DigitalOcean cloud hosting.',
      'Developed an online store featuring seamless checkout, payment gateway integration, and a custom CMS.',
      'Designed an integrated ERP module covering inventory tracking, dynamic pricing, client ticket resolution, and granular access control.',
      'Implemented strict Role-Based Access Control (RBAC) across 7 distinct user roles, each powered by a dedicated operational dashboard.',
      'Configured automated CI/CD pipelines with GitHub Actions for zero-friction production deployments to DigitalOcean.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'DigitalOcean', 'GitHub Actions'],
  },
  {
    id: 'rhirepro',
    title: 'RhirePro Hiring Platform',
    subtitle: 'Multi-Portal Recruitment & Fuzzy Search Engine',
    organization: 'Redihire Global Services',
    period: 'Jan 2026 – Sep 2026',
    category: 'SaaS & Search',
    accent: '#8b5cf6',
    metrics: '4 Role Portals · Elasticsearch + Resume Parsing',
    liveUrl: 'https://rhirepro.com',
    liveDomain: 'rhirepro.com',
    screenshots: [
      {
        src: '/projects/rhirepro-hero.png',
        caption: 'rhirepro.com — Recruitment Landing & Job Discovery',
      },
      {
        src: '/projects/rhirepro-services.png',
        caption: 'rhirepro.com — Talent Sourcing & AI Job Matching Suite',
      },
    ],
    summary:
      'Full-lifecycle recruitment ecosystem connecting job seekers, recruiters, and administrators with intelligent search and document parsing.',
    highlights: [
      'Architected role-based portals and dashboards for Job Seeker, Recruiter, Admin, and Super Admin workflows.',
      'Built the Job Seeker experience with multi-criteria filtered search, saved jobs, and automated job alerts.',
      'Engineered Recruiter and Admin suites for job posting management, candidate discovery, recruiter governance, and analytics reports.',
      'Integrated Elasticsearch fuzzy search for high-speed, typo-tolerant job and candidate matching.',
      'Built the document text-extraction pipeline for resume parsing, extracting structured content from PDF and Word resumes.',
    ],
    stack: ['React', 'TSX', 'Node.js', 'Supabase', 'JWT', 'Elasticsearch'],
  },
  {
    id: 'juris-times',
    title: 'Juris Times',
    subtitle: 'LegalTech Research, Study Portal & Online Examination Suite',
    organization: 'iD Labs',
    period: 'Oct 2026 – Present',
    category: 'EdTech',
    accent: '#3b82f6',
    metrics: 'BNS Legal Research · Online Exam Engine',
    liveUrl: 'https://idlabsbharat.com/products/juristimes',
    liveDomain: 'idlabsbharat.com/products/juristimes',
    screenshots: [
      {
        src: '/projects/juristimes-hero.png',
        caption: 'JurisTimes (iD Labs) — LegalTech Intelligence & Statutory Research Platform',
      },
      {
        src: '/projects/juristimes-capabilities.png',
        caption: 'JurisTimes — Platform Specializations & Legal Research Capabilities',
      },
    ],
    summary:
      'Dedicated legal learning and assessment platform built in collaboration with law-student research interns covering Indian penal law.',
    highlights: [
      'Engineered the full technical platform working alongside law-student interns researching the Bharatiya Nyaya Sanhita (BNS) and Indian penal laws.',
      'Implemented secure student authentication, session handling, and account access workflows.',
      'Built an interactive online examination module enabling students to take timed assessments alongside a structured study material library.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'r-learn',
    title: 'R-Learn',
    subtitle: 'Internal Developer Upskilling LMS & Live Code Sandbox',
    organization: 'Redihire Global Services',
    period: '2026',
    category: 'EdTech',
    accent: '#10b981',
    metrics: '14 Tech Tracks · 15 Coding Challenges · XP Leaderboards',
    liveUrl: 'https://r-learn-platform.netlify.app/signin',
    liveDomain: 'r-learn-platform.netlify.app',
    screenshots: [
      {
        src: '/projects/rlearn-signin.jpg',
        caption: 'r-learn-platform.netlify.app — Developer Upskilling Portal & Domain-Gated Sign-In',
      },
    ],
    summary:
      'Internal developer upskilling platform covering 14 technology tracks with hands-on coding challenges, gamified XP leaderboards, and live in-browser code execution.',
    highlights: [
      'Designed and built RediHire’s internal developer upskilling platform serving 10+ employees across 14 structured technology tracks.',
      'Integrated live in-browser code execution across 15 interactive coding challenges with XP progression, leaderboards, and mentorship workflows.',
      'Implemented company-domain restricted authentication (@redihire.com) to keep internal training resources gated to employees.',
    ],
    stack: ['React', 'Angular', 'Node.js', 'Express.js'],
  },
  {
    id: 'elite-properties',
    title: 'Elite Properties',
    subtitle: 'Real Estate Listings Portal & Self-Service Admin CMS',
    organization: 'iD Labs',
    period: 'Oct 2024 – Dec 2025',
    category: 'Web Portals',
    accent: '#f59e0b',
    metrics: 'Zero-Dev Content Updates · Custom Admin Panel',
    summary:
      'Property discovery and lead generation platform paired with an intuitive back-office CMS for non-technical listing managers.',
    highlights: [
      'Delivered a full real estate listings portal featuring user authentication, multi-filter property search, and buyer inquiry workflows.',
      'Built a custom admin control panel to add, edit, and manage property listings without requiring developer intervention.',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'id-labs-contract',
    role: 'Full Stack Developer (Project Contract)',
    company: 'iD Labs',
    location: 'Hyderabad, India',
    type: 'Full-time · Project Contract',
    period: 'October 2026 – Present',
    current: true,
    bullets: [
      'Re-engaged by former employer iD Labs on a dedicated project contract to architect, build, and launch production web platforms end to end, with immediate handover readiness for a permanent full-time role.',
      'Led solo end-to-end development and DigitalOcean production deployment of iSCRIBBO (iscribbo.com) across React, Node.js, TypeScript, and PostgreSQL.',
      'Implemented multi-role authentication, 7-role RBAC, payment gateway integration, and automated GitHub Actions CI/CD pipelines.',
      'Built the technical platform for Juris Times (student authentication, online examination engine, and BNS legal study modules) and contributed to RhirePro.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'DigitalOcean', 'GitHub Actions'],
    liveLinks: [
      { label: 'iscribbo.com', url: 'https://iscribbo.com' },
      { label: 'JurisTimes (iD Labs)', url: 'https://idlabsbharat.com/products/juristimes' },
      { label: 'rhirepro.com', url: 'https://rhirepro.com' },
    ],
  },
  {
    id: 'redihire',
    role: 'Software Engineer (Full Stack)',
    company: 'Redihire Global Services',
    location: 'Hyderabad, India',
    type: 'Full-time · On-site',
    period: 'January 2026 – September 2026',
    bullets: [
      'Developed full stack features using React, TSX, Node.js, and Supabase across internal tools and flagship product applications.',
      'Built Job Seeker, Recruiter, and Admin panels for RhirePro covering filtered job search, alerts, candidate management, and metric dashboards.',
      'Integrated Elasticsearch fuzzy search and built PDF/Word text extraction for automated resume parsing.',
      'Created R-Learn, an internal learning platform for 10+ employees featuring in-browser code execution.',
      'Designed REST APIs, optimized SQL queries, and shipped across 6+ agile sprints in a 5-developer engineering team.',
    ],
    tech: ['React', 'TSX', 'Node.js', 'Supabase', 'Elasticsearch', 'REST APIs', 'SQL'],
    liveLinks: [
      { label: 'rhirepro.com', url: 'https://rhirepro.com' },
      { label: 'R-Learn Live', url: 'https://r-learn-platform.netlify.app/signin' },
    ],
  },
  {
    id: 'id-labs-webdev',
    role: 'Web Developer',
    company: 'iD Labs',
    location: 'Hyderabad, India',
    type: 'Full-time · On-site',
    period: 'October 2024 – December 2025',
    bullets: [
      'Built and maintained client websites and responsive web applications using HTML5, CSS3, JavaScript, PHP, and MySQL.',
      'Delivered Elite Properties, a real estate listings portal complete with user authentication, property search, and inquiry forms.',
      'Engineered a self-service admin panel enabling client teams to add, edit, and publish property listings independently.',
    ],
    tech: ['JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
  },
];

export const EDUCATION = [
  {
    degree: 'CCBP 4.0 Intensive — Full Stack Developer',
    institution: 'NxtWave',
    meta: 'August 2022 – June 2023',
  },
  {
    degree: 'B.Tech in Computer Science',
    institution: 'Vasireddy Venkatadri International Technological University (VVIT)',
    meta: 'Graduated 2022',
  },
  {
    degree: 'Diploma in Electrical & Electronics Engineering',
    institution: 'Guntur Engineering College',
    meta: 'Completed 2019',
  },
  {
    degree: 'Secondary School Education (SSC)',
    institution: 'Saraswati Vidhyalayam',
    meta: 'Completed 2014',
  },
];

export const CERTIFICATIONS = ['Python', 'SQL', 'JavaScript', 'HTML & CSS'];

export const SPOKEN_LANGUAGES = ['English', 'Telugu', 'Hindi'];
