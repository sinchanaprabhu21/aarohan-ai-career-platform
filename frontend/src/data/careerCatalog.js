/**
 * Real domain catalog for Aarohan AI.
 * All match scores, readiness indicators, roadmaps, and assessments derive
 * deterministically from the student's actual profile, quiz answers, and progress.
 */

export const EDUCATION_LEVELS = [
  'High School / Pre-University',
  'Diploma / Associate Degree',
  "Bachelor's (Undergraduate)",
  "Master's (Postgraduate)",
  'Bootcamp / Self-Taught',
]

export const LEARNING_STYLES = [
  { id: 'hands-on', label: 'Hands-on Projects & Labs' },
  { id: 'structured', label: 'Structured Courses & Docs' },
  { id: 'video', label: 'Visual & Video Walkthroughs' },
  { id: 'blended', label: 'Blended (Theory + Building)' },
]

export const LEARNING_PACES = [
  { id: 'relaxed', label: 'Steady (5–7 hrs/week)', hours: 6 },
  { id: 'balanced', label: 'Balanced (10–14 hrs/week)', hours: 12 },
  { id: 'intensive', label: 'Intensive (18–25 hrs/week)', hours: 20 },
]

export const SKILL_CATALOG = [
  { id: 'html-css', name: 'HTML & CSS', category: 'Frontend' },
  { id: 'javascript', name: 'JavaScript (ES6+)', category: 'Programming' },
  { id: 'typescript', name: 'TypeScript', category: 'Programming' },
  { id: 'react', name: 'React & State Management', category: 'Frontend' },
  { id: 'python', name: 'Python', category: 'Programming' },
  { id: 'dsa', name: 'Data Structures & Algorithms', category: 'CS Core' },
  { id: 'sql', name: 'SQL & Relational Databases', category: 'Data & Backend' },
  { id: 'nodejs', name: 'Node.js & REST APIs', category: 'Backend' },
  { id: 'git', name: 'Git & Version Control', category: 'Engineering' },
  { id: 'statistics', name: 'Probability & Statistics', category: 'Data & AI' },
  { id: 'machine-learning', name: 'Machine Learning', category: 'Data & AI' },
  { id: 'deep-learning', name: 'Deep Learning & Neural Nets', category: 'Data & AI' },
  { id: 'data-viz', name: 'Data Visualization & EDA', category: 'Data & AI' },
  { id: 'linux', name: 'Linux & Shell Scripting', category: 'Cloud & Security' },
  { id: 'docker', name: 'Docker & Containers', category: 'Cloud & Security' },
  { id: 'cloud-aws', name: 'Cloud Platforms (AWS/GCP/Azure)', category: 'Cloud & Security' },
  { id: 'ci-cd', name: 'CI/CD Pipelines', category: 'Cloud & Security' },
  { id: 'networking', name: 'Computer Networks', category: 'Cloud & Security' },
  { id: 'cyber-fundamentals', name: 'Security & Threat Analysis', category: 'Cloud & Security' },
  { id: 'ui-ux', name: 'UI/UX & Accessibility', category: 'Frontend' },
  { id: 'system-design', name: 'System Design & Architecture', category: 'Engineering' },
  { id: 'llm-engineering', name: 'LLM & Prompt Engineering', category: 'Data & AI' },
]

export const INTEREST_TOPICS = [
  'Web Applications',
  'Artificial Intelligence',
  'Data Analytics',
  'Cloud Infrastructure',
  'Cybersecurity',
  'UI/UX Design',
  'Distributed Systems',
  'Developer Tooling',
  'Automation & DevOps',
  'Product Engineering',
]

export const SKILL_LEVEL_LABELS = {
  0: 'Unassessed',
  1: 'Beginner',
  2: 'Foundational',
  3: 'Intermediate',
  4: 'Advanced',
  5: 'Expert',
}

export const CAREER_PATHS = [
  {
    id: 'fullstack-engineer',
    title: 'Full-Stack Software Engineer',
    category: 'Software Engineering',
    tagline: 'Design and ship end-to-end web products across frontend, APIs, and databases.',
    description:
      'Full-Stack Engineers build complete interactive user interfaces, scalable backend services, and reliable data layers. Ideal for builders who enjoy owning features from database schema to polished UI.',
    interestTags: ['Web Applications', 'Product Engineering', 'Distributed Systems'],
    requiredSkills: [
      { skillId: 'javascript', targetLevel: 4, weight: 1.2 },
      { skillId: 'react', targetLevel: 4, weight: 1.2 },
      { skillId: 'html-css', targetLevel: 4, weight: 1.0 },
      { skillId: 'nodejs', targetLevel: 4, weight: 1.2 },
      { skillId: 'sql', targetLevel: 3, weight: 1.0 },
      { skillId: 'git', targetLevel: 4, weight: 0.9 },
      { skillId: 'dsa', targetLevel: 3, weight: 1.0 },
      { skillId: 'system-design', targetLevel: 3, weight: 0.9 },
    ],
    roadmapStages: [
      {
        id: 'fs-stage-1',
        title: 'Stage 1: Modern Web Foundations',
        description: 'Solidify core JavaScript, semantic HTML/CSS, and collaborative Git workflows.',
        weeklyGoals: [
          'Build responsive layouts with CSS Grid & Flexbox without framework crutches',
          'Master async/await, closures, array transforms, and fetch error handling',
          'Practice branching, rebasing, and PR reviews with Git',
        ],
        milestones: [
          { id: 'fs-m1', title: 'Complete semantic & accessible multi-page UI', skillId: 'html-css' },
          { id: 'fs-m2', title: 'Implement async state & API client in vanilla JS', skillId: 'javascript' },
          { id: 'fs-m3', title: 'Ship a clean Git commit & branch workflow', skillId: 'git' },
        ],
        projects: [
          {
            id: 'fs-p1',
            title: 'Interactive Task & Sprint Planner',
            difficulty: 'Beginner',
            skills: ['html-css', 'javascript', 'git'],
            deliverable: 'Keyboard-accessible Kanban board with localStorage persistence and drag/filter controls.',
          },
        ],
      },
      {
        id: 'fs-stage-2',
        title: 'Stage 2: Component Architecture & Backend APIs',
        description: 'Architect modular React apps backed by RESTful Node.js services and SQL storage.',
        weeklyGoals: [
          'Structure reusable React hooks and predictable component state',
          'Design REST endpoints with input validation, auth middleware, and error codes',
          'Write normalized SQL schemas, joins, and indexed queries',
        ],
        milestones: [
          { id: 'fs-m4', title: 'Build modular React app with custom hooks', skillId: 'react' },
          { id: 'fs-m5', title: 'Create authenticated Node.js REST API', skillId: 'nodejs' },
          { id: 'fs-m6', title: 'Design relational schema & migrations in SQL', skillId: 'sql' },
        ],
        projects: [
          {
            id: 'fs-p2',
            title: 'Student Mentorship & Booking Portal',
            difficulty: 'Intermediate',
            skills: ['react', 'nodejs', 'sql'],
            deliverable: 'Full-stack portal with role-based auth, session booking, and relational persistence.',
          },
        ],
      },
      {
        id: 'fs-stage-3',
        title: 'Stage 3: Problem Solving & Production Readiness',
        description: 'Strengthen algorithmic fluency and scalable architecture patterns.',
        weeklyGoals: [
          'Solve 4–5 medium DSA problems per week focusing on trees, graphs, and DP',
          'Document caching, pagination, rate limiting, and deployment architecture',
        ],
        milestones: [
          { id: 'fs-m7', title: 'Complete core DSA patterns & complexity analysis', skillId: 'dsa' },
          { id: 'fs-m8', title: 'Design end-to-end architecture with caching & monitoring', skillId: 'system-design' },
        ],
        projects: [
          {
            id: 'fs-p3',
            title: 'Real-Time Collaborative Notes Workspace',
            difficulty: 'Advanced',
            skills: ['react', 'nodejs', 'system-design'],
            deliverable: 'Production-ready collaborative workspace with optimistic updates and audit logs.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI & Machine Learning Engineer',
    category: 'Artificial Intelligence',
    tagline: 'Build, evaluate, and deploy predictive models and LLM-powered intelligent systems.',
    description:
      'AI/ML Engineers bridge mathematical modeling and production software. They prepare datasets, train classical and deep learning models, evaluate generalization, and serve models reliably.',
    interestTags: ['Artificial Intelligence', 'Data Analytics', 'Product Engineering'],
    requiredSkills: [
      { skillId: 'python', targetLevel: 4, weight: 1.3 },
      { skillId: 'statistics', targetLevel: 4, weight: 1.2 },
      { skillId: 'machine-learning', targetLevel: 4, weight: 1.3 },
      { skillId: 'deep-learning', targetLevel: 3, weight: 1.1 },
      { skillId: 'llm-engineering', targetLevel: 3, weight: 1.0 },
      { skillId: 'sql', targetLevel: 3, weight: 0.9 },
      { skillId: 'dsa', targetLevel: 3, weight: 0.9 },
      { skillId: 'docker', targetLevel: 3, weight: 0.8 },
    ],
    roadmapStages: [
      {
        id: 'ai-stage-1',
        title: 'Stage 1: Python & Mathematical Core',
        description: 'Build strong Python fluency alongside probability, linear algebra, and statistics.',
        weeklyGoals: [
          'Write vectorized NumPy & Pandas pipelines for real tabular datasets',
          'Review probability distributions, Bayes theorem, and hypothesis testing',
          'Query and join analytical datasets using SQL',
        ],
        milestones: [
          { id: 'ai-m1', title: 'Master Python data manipulation & clean OOP modules', skillId: 'python' },
          { id: 'ai-m2', title: 'Apply statistical inference & A/B testing calculations', skillId: 'statistics' },
          { id: 'ai-m3', title: 'Extract feature tables using window functions in SQL', skillId: 'sql' },
        ],
        projects: [
          {
            id: 'ai-p1',
            title: 'Student Placement & Skill Correlation Pipeline',
            difficulty: 'Beginner',
            skills: ['python', 'statistics', 'sql'],
            deliverable: 'Reproducible Python notebook & SQL script analyzing real skill-outcome correlations.',
          },
        ],
      },
      {
        id: 'ai-stage-2',
        title: 'Stage 2: Classical ML & Deep Learning',
        description: 'Train, cross-validate, and diagnose supervised, unsupervised, and neural models.',
        weeklyGoals: [
          'Implement feature engineering, k-fold validation, and leakage prevention',
          'Compare tree ensembles vs neural networks with precision/recall & ROC-AUC',
          'Build PyTorch training loops with regularisation and checkpointing',
        ],
        milestones: [
          { id: 'ai-m4', title: 'Train & evaluate end-to-end scikit-learn pipelines', skillId: 'machine-learning' },
          { id: 'ai-m5', title: 'Implement neural classifier / sequence model in PyTorch', skillId: 'deep-learning' },
        ],
        projects: [
          {
            id: 'ai-p2',
            title: 'Resume-to-Role Skill Matcher Classifier',
            difficulty: 'Intermediate',
            skills: ['python', 'machine-learning', 'deep-learning'],
            deliverable: 'Trained NLP embedding + classification model with confusion matrix & error analysis.',
          },
        ],
      },
      {
        id: 'ai-stage-3',
        title: 'Stage 3: LLM Systems & Model Serving',
        description: 'Design retrieval-augmented generation, structured outputs, and containerized inference.',
        weeklyGoals: [
          'Implement RAG chunking, semantic retrieval, and evaluation harnesses',
          'Containerize FastAPI inference service with Docker and health checks',
        ],
        milestones: [
          { id: 'ai-m6', title: 'Build evaluated RAG & structured output workflow', skillId: 'llm-engineering' },
          { id: 'ai-m7', title: 'Package model inference API in Docker container', skillId: 'docker' },
        ],
        projects: [
          {
            id: 'ai-p3',
            title: 'Grounded Technical Study Companion (RAG)',
            difficulty: 'Advanced',
            skills: ['llm-engineering', 'python', 'docker'],
            deliverable: 'Containerized RAG assistant with citation verification and latency/accuracy benchmarks.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist & Analytics Specialist',
    category: 'Data & Analytics',
    tagline: 'Transform raw data into clear decisions, experiments, and predictive insights.',
    description:
      'Data Scientists uncover patterns across messy datasets, run rigorous experiments, craft compelling visual stories, and build forecasting or propensity models that guide product decisions.',
    interestTags: ['Data Analytics', 'Artificial Intelligence', 'Product Engineering'],
    requiredSkills: [
      { skillId: 'python', targetLevel: 4, weight: 1.2 },
      { skillId: 'sql', targetLevel: 4, weight: 1.3 },
      { skillId: 'statistics', targetLevel: 4, weight: 1.3 },
      { skillId: 'data-viz', targetLevel: 4, weight: 1.2 },
      { skillId: 'machine-learning', targetLevel: 3, weight: 1.1 },
      { skillId: 'git', targetLevel: 3, weight: 0.8 },
    ],
    roadmapStages: [
      {
        id: 'ds-stage-1',
        title: 'Stage 1: Analytical SQL & Exploratory Analysis',
        description: 'Extract clean metrics from relational warehouses and summarize distributions accurately.',
        weeklyGoals: [
          'Write complex CTEs, cohort retention queries, and window functions',
          'Clean missing values, outliers, and skewed distributions in Python',
        ],
        milestones: [
          { id: 'ds-m1', title: 'Master analytical SQL queries & cohort funnels', skillId: 'sql' },
          { id: 'ds-m2', title: 'Build clean EDA workflows in Python', skillId: 'python' },
        ],
        projects: [
          {
            id: 'ds-p1',
            title: 'EdTech Course Completion & Drop-off Analysis',
            difficulty: 'Beginner',
            skills: ['sql', 'python', 'data-viz'],
            deliverable: 'Executive EDA report pinpointing weekly drop-off drivers with clear visualizations.',
          },
        ],
      },
      {
        id: 'ds-stage-2',
        title: 'Stage 2: Statistical Experimentation & Storytelling',
        description: 'Design trustworthy A/B experiments and communicate findings cleanly.',
        weeklyGoals: [
          'Calculate sample sizes, statistical power, and confidence intervals',
          'Design accessible multi-chart dashboards without misleading axes',
        ],
        milestones: [
          { id: 'ds-m3', title: 'Run end-to-end A/B test & power analysis', skillId: 'statistics' },
          { id: 'ds-m4', title: 'Craft interactive decision-ready visual narrative', skillId: 'data-viz' },
        ],
        projects: [
          {
            id: 'ds-p2',
            title: 'Product Onboarding Experimentation Simulator',
            difficulty: 'Intermediate',
            skills: ['statistics', 'data-viz', 'python'],
            deliverable: 'Experiment report evaluating conversion uplift, p-values, and segment effects.',
          },
        ],
      },
      {
        id: 'ds-stage-3',
        title: 'Stage 3: Predictive Modeling & Reproducibility',
        description: 'Build interpretable forecasting and churn models tracked with version control.',
        weeklyGoals: [
          'Train interpretable regression/gradient-boosted models with SHAP explanations',
          'Publish reproducible analysis repositories with clean documentation',
        ],
        milestones: [
          { id: 'ds-m5', title: 'Deploy interpretable predictive churn model', skillId: 'machine-learning' },
          { id: 'ds-m6', title: 'Version code & data notebooks cleanly with Git', skillId: 'git' },
        ],
        projects: [
          {
            id: 'ds-p3',
            title: 'Learner Retention Forecast & Intervention Model',
            difficulty: 'Advanced',
            skills: ['machine-learning', 'statistics', 'git'],
            deliverable: 'Explainable ML model predicting at-risk learners with actionable feature drivers.',
          },
        ],
      },
    ],
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    category: 'Cloud & Infrastructure',
    tagline: 'Automate deployments, harden cloud infrastructure, and keep systems observable and reliable.',
    description:
      'Cloud & DevOps Engineers build the automated backbone behind modern software: container orchestration, CI/CD pipelines, infrastructure-as-code, networking, and production reliability.',
    interestTags: ['Cloud Infrastructure', 'Automation & DevOps', 'Distributed Systems'],
    requiredSkills: [
      { skillId: 'linux', targetLevel: 4, weight: 1.3 },
      { skillId: 'docker', targetLevel: 4, weight: 1.3 },
      { skillId: 'cloud-aws', targetLevel: 4, weight: 1.2 },
      { skillId: 'ci-cd', targetLevel: 4, weight: 1.2 },
      { skillId: 'networking', targetLevel: 3, weight: 1.0 },
      { skillId: 'git', targetLevel: 4, weight: 1.0 },
      { skillId: 'python', targetLevel: 3, weight: 0.9 },
      { skillId: 'system-design', targetLevel: 3, weight: 0.9 },
    ],
    roadmapStages: [
      {
        id: 'cd-stage-1',
        title: 'Stage 1: Linux, Networking & Git Automation',
        description: 'Get comfortable operating headless Linux systems, DNS/HTTP networking, and shell scripting.',
        weeklyGoals: [
          'Inspect processes, permissions, systemd services, and firewall rules in Linux',
          'Trace DNS, TLS handshakes, reverse proxies, and HTTP headers',
        ],
        milestones: [
          { id: 'cd-m1', title: 'Automate server setup & log rotation in Bash/Linux', skillId: 'linux' },
          { id: 'cd-m2', title: 'Configure reverse proxy & TLS routing cleanly', skillId: 'networking' },
        ],
        projects: [
          {
            id: 'cd-p1',
            title: 'Automated Linux Health & Log Monitor',
            difficulty: 'Beginner',
            skills: ['linux', 'python', 'git'],
            deliverable: 'CLI tool & systemd unit monitoring CPU, disk, and HTTP endpoint uptime.',
          },
        ],
      },
      {
        id: 'cd-stage-2',
        title: 'Stage 2: Containers & CI/CD Pipelines',
        description: 'Package multi-service apps cleanly and automate testing and container builds.',
        weeklyGoals: [
          'Write multi-stage Dockerfiles with non-root users and minimal images',
          'Build GitHub Actions workflows for lint, test, security scan, and image push',
        ],
        milestones: [
          { id: 'cd-m3', title: 'Build multi-container app stack with Docker Compose', skillId: 'docker' },
          { id: 'cd-m4', title: 'Ship automated CI/CD build & deploy pipeline', skillId: 'ci-cd' },
        ],
        projects: [
          {
            id: 'cd-p2',
            title: 'Zero-Downtime Containerized App Pipeline',
            difficulty: 'Intermediate',
            skills: ['docker', 'ci-cd', 'git'],
            deliverable: 'Automated CI/CD pipeline building, scanning, and deploying a containerized service.',
          },
        ],
      },
      {
        id: 'cd-stage-3',
        title: 'Stage 3: Cloud Architecture & High Availability',
        description: 'Design resilient, cost-aware cloud topologies with IAM least privilege.',
        weeklyGoals: [
          'Provision VPC subnets, IAM roles, load balancers, and managed databases',
          'Design failure-tolerant architectures with autoscaling and alerts',
        ],
        milestones: [
          { id: 'cd-m5', title: 'Deploy multi-tier workload on cloud infrastructure', skillId: 'cloud-aws' },
          { id: 'cd-m6', title: 'Document disaster recovery & scaling architecture', skillId: 'system-design' },
        ],
        projects: [
          {
            id: 'cd-p3',
            title: 'Highly Available Cloud Microservice Blueprint',
            difficulty: 'Advanced',
            skills: ['cloud-aws', 'docker', 'system-design'],
            deliverable: 'Infrastructure blueprint with least-privilege IAM, autoscaling, and observability.',
          },
        ],
      },
    ],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst & AppSec Engineer',
    category: 'Security',
    tagline: 'Defend applications, networks, and cloud workloads through proactive threat analysis.',
    description:
      'Cybersecurity Analysts identify vulnerabilities before attackers do, investigate security events, audit web applications against OWASP risks, and enforce least-privilege controls.',
    interestTags: ['Cybersecurity', 'Cloud Infrastructure', 'Automation & DevOps'],
    requiredSkills: [
      { skillId: 'cyber-fundamentals', targetLevel: 4, weight: 1.4 },
      { skillId: 'networking', targetLevel: 4, weight: 1.3 },
      { skillId: 'linux', targetLevel: 4, weight: 1.2 },
      { skillId: 'python', targetLevel: 3, weight: 1.0 },
      { skillId: 'javascript', targetLevel: 3, weight: 0.9 },
      { skillId: 'sql', targetLevel: 3, weight: 0.9 },
      { skillId: 'cloud-aws', targetLevel: 3, weight: 0.9 },
    ],
    roadmapStages: [
      {
        id: 'sec-stage-1',
        title: 'Stage 1: Networking, OS Internals & Threat Models',
        description: 'Understand packets, ports, Linux permissions, and core CIA triad principles.',
        weeklyGoals: [
          'Analyze TCP/IP traffic captures and identify anomalous connections',
          'Audit Linux user privileges, SSH hardening, and process isolation',
        ],
        milestones: [
          { id: 'sec-m1', title: 'Analyze packet captures & port exposure cleanly', skillId: 'networking' },
          { id: 'sec-m2', title: 'Harden a Linux host against common misconfigurations', skillId: 'linux' },
        ],
        projects: [
          {
            id: 'sec-p1',
            title: 'Network Port & Header Hygiene Auditor',
            difficulty: 'Beginner',
            skills: ['networking', 'python', 'linux'],
            deliverable: 'Authorized local audit script inspecting TLS headers, open ports, and permissions.',
          },
        ],
      },
      {
        id: 'sec-stage-2',
        title: 'Stage 2: Application Security & Vulnerability Analysis',
        description: 'Identify and remediate OWASP Top 10 flaws including injection, XSS, and broken auth.',
        weeklyGoals: [
          'Audit SQL query parameterization and input sanitization patterns',
          'Trace authentication flows, JWT validation, and CSRF/XSS defenses',
        ],
        milestones: [
          { id: 'sec-m3', title: 'Remediate OWASP Top 10 flaws in sample web app', skillId: 'cyber-fundamentals' },
          { id: 'sec-m4', title: 'Verify parameterized queries & least-privilege DB roles', skillId: 'sql' },
        ],
        projects: [
          {
            id: 'sec-p2',
            title: 'Vulnerable Web App Hardening Case Study',
            difficulty: 'Intermediate',
            skills: ['cyber-fundamentals', 'javascript', 'sql'],
            deliverable: 'Security audit report + patched codebase eliminating XSS, SQLi, and auth bypasses.',
          },
        ],
      },
      {
        id: 'sec-stage-3',
        title: 'Stage 3: Cloud Security & Automated Defense',
        description: 'Secure cloud IAM policies, audit logs, and automated security checks.',
        weeklyGoals: [
          'Review IAM policies for overly broad permissions and public bucket exposure',
          'Write Python scripts to parse authentication logs for brute-force patterns',
        ],
        milestones: [
          { id: 'sec-m5', title: 'Audit cloud IAM & storage perimeter controls', skillId: 'cloud-aws' },
          { id: 'sec-m6', title: 'Build automated log anomaly parser in Python', skillId: 'python' },
        ],
        projects: [
          {
            id: 'sec-p3',
            title: 'Cloud IAM & Log Anomaly Triage Toolkit',
            difficulty: 'Advanced',
            skills: ['cyber-fundamentals', 'cloud-aws', 'python'],
            deliverable: 'CLI security analyzer flagging risky IAM policies and suspicious auth spikes.',
          },
        ],
      },
    ],
  },
  {
    id: 'frontend-ui-engineer',
    title: 'Frontend & Design Systems Engineer',
    category: 'Software Engineering',
    tagline: 'Craft accessible, high-craft web interfaces, design systems, and fluid interactions.',
    description:
      'Frontend Engineers specialize in user-facing architecture: accessible components, responsive layouts, TypeScript safety, state orchestration, and smooth motion performance.',
    interestTags: ['Web Applications', 'UI/UX Design', 'Product Engineering'],
    requiredSkills: [
      { skillId: 'html-css', targetLevel: 5, weight: 1.3 },
      { skillId: 'javascript', targetLevel: 4, weight: 1.2 },
      { skillId: 'typescript', targetLevel: 4, weight: 1.1 },
      { skillId: 'react', targetLevel: 4, weight: 1.3 },
      { skillId: 'ui-ux', targetLevel: 4, weight: 1.2 },
      { skillId: 'git', targetLevel: 3, weight: 0.9 },
    ],
    roadmapStages: [
      {
        id: 'fe-stage-1',
        title: 'Stage 1: Craft, Accessibility & Responsive CSS',
        description: 'Master layout systems, design tokens, keyboard navigation, and WCAG contrast.',
        weeklyGoals: [
          'Build fluid layouts using CSS custom properties, clamp(), and container queries',
          'Test keyboard focus order and ARIA semantics across interactive widgets',
        ],
        milestones: [
          { id: 'fe-m1', title: 'Create reusable token-driven CSS design system', skillId: 'html-css' },
          { id: 'fe-m2', title: 'Verify WCAG AA contrast & full keyboard navigation', skillId: 'ui-ux' },
        ],
        projects: [
          {
            id: 'fe-p1',
            title: 'Accessible Component Token Showcase',
            difficulty: 'Beginner',
            skills: ['html-css', 'ui-ux'],
            deliverable: 'Themeable UI kit with accessible modals, tabs, and responsive grids.',
          },
        ],
      },
      {
        id: 'fe-stage-2',
        title: 'Stage 2: React Architecture & Type Safety',
        description: 'Combine TypeScript contracts with clean React state management and data fetching.',
        weeklyGoals: [
          'Eliminate prop drilling using clean composition and custom hooks',
          'Model strict TypeScript interfaces for API payloads and component props',
        ],
        milestones: [
          { id: 'fe-m3', title: 'Build typed interactive dashboard components', skillId: 'typescript' },
          { id: 'fe-m4', title: 'Optimize re-renders & async loading/error states', skillId: 'react' },
        ],
        projects: [
          {
            id: 'fe-p2',
            title: 'Interactive Data Explorer & Filter Studio',
            difficulty: 'Intermediate',
            skills: ['react', 'typescript', 'javascript'],
            deliverable: 'Fast, typed data explorer with URL-synced filters, empty states, and charts.',
          },
        ],
      },
    ],
  },
]

export const ASSESSMENT_QUESTIONS = [
  {
    id: 'q1',
    skillId: 'javascript',
    domain: 'Programming & Web',
    prompt: 'In JavaScript, what happens when you await a rejected Promise inside an async function without a try/catch block?',
    options: [
      { id: 'a', label: 'It silently returns undefined and continues execution.' },
      { id: 'b', label: 'The async function itself returns a rejected Promise with that error.' },
      { id: 'c', label: 'It automatically retries the Promise once before failing.' },
      { id: 'd', label: 'It converts the rejection into a synchronous return value.' },
    ],
    correctOption: 'b',
    explanation: 'Uncaught rejections inside an async function cause the returned Promise to reject with the thrown reason.',
  },
  {
    id: 'q2',
    skillId: 'react',
    domain: 'Frontend Engineering',
    prompt: 'Why should React list items use a stable unique ID as the `key` prop instead of the array index when items can be reordered or deleted?',
    options: [
      { id: 'a', label: 'Array indices cause syntax errors in JSX strict mode.' },
      { id: 'b', label: 'Stable keys let React match existing component instances and preserve state accurately.' },
      { id: 'c', label: 'Using an ID key automatically memoizes the parent component.' },
      { id: 'd', label: 'Browser DOM nodes reject numeric keys during rendering.' },
    ],
    correctOption: 'b',
    explanation: 'Reconciliation relies on keys to track item identity across renders; index keys misalign state when items move.',
  },
  {
    id: 'q3',
    skillId: 'dsa',
    domain: 'CS Core',
    prompt: 'Which data structure gives O(1) average-time lookup by key while maintaining no guaranteed sorted order?',
    options: [
      { id: 'a', label: 'Binary Search Tree' },
      { id: 'b', label: 'Hash Table / Hash Map' },
      { id: 'c', label: 'Min-Heap' },
      { id: 'd', label: 'Doubly Linked List' },
    ],
    correctOption: 'b',
    explanation: 'Hash tables compute bucket indices via a hash function for O(1) expected lookup, insert, and delete.',
  },
  {
    id: 'q4',
    skillId: 'sql',
    domain: 'Data & Databases',
    prompt: 'What is the key difference between `WHERE` and `HAVING` in an analytical SQL query?',
    options: [
      { id: 'a', label: '`WHERE` filters individual rows before grouping; `HAVING` filters grouped aggregates after `GROUP BY`.' },
      { id: 'b', label: '`HAVING` only works on numeric columns, while `WHERE` works on text.' },
      { id: 'c', label: '`WHERE` runs after `ORDER BY`, while `HAVING` runs before `SELECT`.' },
      { id: 'd', label: 'They are exact synonyms in ANSI SQL.' },
    ],
    correctOption: 'a',
    explanation: '`WHERE` prunes rows prior to aggregation; `HAVING` filters groups created by `GROUP BY`.',
  },
  {
    id: 'q5',
    skillId: 'statistics',
    domain: 'Data & AI',
    prompt: 'When a dataset contains extreme high-value outliers (such as executive salaries), which measure best represents a typical value?',
    options: [
      { id: 'a', label: 'Arithmetic Mean' },
      { id: 'b', label: 'Median' },
      { id: 'c', label: 'Range' },
      { id: 'd', label: 'Variance' },
    ],
    correctOption: 'b',
    explanation: 'The median is robust to extreme outliers, whereas the mean is pulled strongly toward skewed tails.',
  },
  {
    id: 'q6',
    skillId: 'machine-learning',
    domain: 'Data & AI',
    prompt: 'Why should feature scaling (e.g., StandardScaler) be fit only on the training split and not the combined train+test dataset?',
    options: [
      { id: 'a', label: 'Fitting on the test set causes data leakage and yields overly optimistic evaluation metrics.' },
      { id: 'b', label: 'Test datasets cannot contain floating-point numbers.' },
      { id: 'c', label: 'Scaling the test set reverses gradient descent weights.' },
      { id: 'd', label: 'It reduces CPU memory usage during inference only.' },
    ],
    correctOption: 'a',
    explanation: 'Computing mean/variance on test data leaks test distribution information into training preprocessing.',
  },
  {
    id: 'q7',
    skillId: 'docker',
    domain: 'Cloud & DevOps',
    prompt: 'What is the main advantage of using a multi-stage Dockerfile for production applications?',
    options: [
      { id: 'a', label: 'It lets a single container run two separate Linux kernels.' },
      { id: 'b', label: 'It separates build dependencies from the final runtime image, shrinking size and attack surface.' },
      { id: 'c', label: 'It automatically provisions a cloud load balancer.' },
      { id: 'd', label: 'It bypasses the need for environment variables.' },
    ],
    correctOption: 'b',
    explanation: 'Multi-stage builds copy only compiled artifacts into a lean runtime image without compilers or dev tools.',
  },
  {
    id: 'q8',
    skillId: 'cyber-fundamentals',
    domain: 'Security',
    prompt: 'Which defense is the primary protection against SQL Injection vulnerabilities in backend services?',
    options: [
      { id: 'a', label: 'Hiding database table names on the frontend.' },
      { id: 'b', label: 'Using parameterized queries (prepared statements) instead of string concatenation.' },
      { id: 'c', label: 'Compressing HTTP responses with gzip.' },
      { id: 'd', label: 'Switching from HTTP GET to HTTP POST.' },
    ],
    correctOption: 'b',
    explanation: 'Parameterized queries ensure user-supplied values are treated strictly as data, never executable SQL.',
  },
  {
    id: 'q9',
    skillId: 'git',
    domain: 'Engineering',
    prompt: 'Which Git command creates a new commit that safely undoes the changes of an earlier shared commit without rewriting branch history?',
    options: [
      { id: 'a', label: 'git reset --hard' },
      { id: 'b', label: 'git revert' },
      { id: 'c', label: 'git rebase -i' },
      { id: 'd', label: 'git clean -fd' },
    ],
    correctOption: 'b',
    explanation: '`git revert` appends an inverse commit, preserving shared commit history for collaborators.',
  },
  {
    id: 'q10',
    skillId: 'nodejs',
    domain: 'Backend Engineering',
    prompt: 'Which HTTP status code is most appropriate when an authenticated user requests a resource they do not have permission to access?',
    options: [
      { id: 'a', label: '400 Bad Request' },
      { id: 'b', label: '401 Unauthorized' },
      { id: 'c', label: '403 Forbidden' },
      { id: 'd', label: '404 Not Found' },
    ],
    correctOption: 'c',
    explanation: '401 indicates missing/invalid authentication, while 403 indicates the caller is known but lacks authorization.',
  },
]

/**
 * Optional starter template that a user can explicitly load from Profile
 * if they want to preview the platform populated with a student persona.
 */
export const SAMPLE_STUDENT_PROFILE = {
  fullName: 'Aarav Kulkarni',
  educationLevel: "Bachelor's (Undergraduate)",
  branch: 'B.Tech in Computer Science & Engineering (3rd Year)',
  careerGoal: 'Become a production-ready AI & Full-Stack Builder within 6 months',
  interests: ['Web Applications', 'Artificial Intelligence', 'Product Engineering'],
  learningStyle: 'hands-on',
  learningPace: 'balanced',
  skills: {
    'html-css': 4,
    javascript: 3,
    react: 3,
    python: 3,
    git: 3,
    sql: 2,
    nodejs: 2,
    dsa: 2,
    statistics: 2,
    'machine-learning': 1,
  },
}
