// Single source of truth for site content.
// Every fact here is one you confirmed yourself or one checked against your GitHub repos.
// If a number cannot be backed up, it does not belong in this file.

export const personal = {
  name: 'Ankush Chaudhary',
  role: 'Software Engineer, AI · Python, LangGraph, RAG, Java, Spring Boot, Angular',
  tagline: 'Full-stack engineer who spent nearly four years shipping a life-insurance app for a UK client. Now I build AI systems in Python.',
  taglineHighlights: ['life-insurance app', 'AI systems in Python'],
  location: 'Chicago, IL',
  email: 'ankushchaudhary.ac99@gmail.com',
  github: 'https://github.com/ankush1699/',
  linkedin: 'https://www.linkedin.com/in/ankushchaudhary01/',
  // Files in public/ that the Resume page and the home page buttons open and download.
  // The first one is the default. Set resumePdf to null to show the "coming soon" placeholder.
  resumes: [
    { id: 'software', label: 'Software Engineering', file: 'Ankush_Chaudhary_Resume.pdf' },
    { id: 'ai', label: 'AI Engineering', file: 'Ankush_Chaudhary_Resume_AI.pdf' },
    { id: 'frontend', label: 'Frontend', file: 'Ankush_Chaudhary_Resume_FRONTEND.pdf' },
  ],
  resumePdf: 'Ankush_Chaudhary_Resume.pdf',
}

export const experience = [
  {
    title: 'AI Fellow (part-time)',
    company: 'Handshake AI',
    period: 'Oct 2025 to Nov 2025',
    location: 'Remote',
    summary: 'Part-time fellowship red-teaming large language models on algorithm and math problems.',
    bullets: [
      'Evaluated LLMs by writing red-team prompts designed to make them fail on algorithm and math problems.',
      'Documented each failure with the prompt, the model’s answer and what was wrong.',
    ],
    tech: ['Prompt engineering', 'Adversarial testing'],
  },
  {
    title: 'Graduate Grader',
    company: 'Virginia Tech',
    period: 'Aug 2025 to Dec 2025',
    location: 'Blacksburg, VA',
    summary: 'Graded assignments and exams for an undergraduate course.',
    bullets: [
      'Graded assignments and exams for the undergraduate course Introduction to ECE Concepts.',
    ],
    tech: [],
  },
  {
    title: 'Lead Software Engineering Intern',
    company: 'Shifting Waters Leadership Institute',
    period: 'Jul 2025 to Sep 2025',
    location: 'Richmond, VA',
    summary: 'Owned the web platform from requirements to launch in 3 months.',
    bullets: [
      'Owned the organization’s web app from CEO requirements through Figma design, development, testing and launch in 3 months; led the technical decisions and mentored a junior engineer.',
      'Reached Lighthouse scores of 91 for accessibility and 92 for SEO, set up Google Analytics, and monitored the live site and fixed bugs after launch.',
      'Built Make.com workflows feeding form entries into spreadsheets for executive reports, and helped set up Jira, Slack and Excel tracking for the team.',
    ],
    tech: ['Figma', 'Make.com', 'Google Analytics', 'Lighthouse', 'Custom CSS/HTML'],
  },
  {
    title: 'System Engineer',
    company: 'Tata Consultancy Services',
    period: 'Nov 2020 to Jul 2024',
    location: 'Pune, India · UK life-insurance client',
    summary:
      'Core frontend developer on a UK life-insurance mobile app with 10K+ active users, working from India for a UK client.',
    bullets: [
      'Built features for a UK client’s life-insurance mobile app (10K+ active users, regulated industry), working from India as a core frontend developer in Angular, Ionic, Capacitor and TypeScript, using RxJS, NgRx, reactive forms and lazy-loaded modules.',
      'Wrote Java Spring Boot REST endpoints for the mobile app (JWT login, MongoDB) and added mobile-only fields, switched by a request header, to APIs shared with the web platform.',
      'Integrated 30+ REST APIs into the Angular app with JWT login, route guards, HTTP interceptors and session management, and tested them in Postman.',
      'Designed a reusable app framework (project layout, login setup, shared UI components) that 2 more client teams adopted.',
      'Led a frontend team of 4 in the final year through code reviews, pair programming and onboarding docs.',
      'Stepped in as release owner while the tech lead was away; led the team through releases and the yearly security audit and fixed both findings (rooted or jailbroken devices, cookies).',
      'Automated Android (APK) and iOS (IPA) builds with GitLab CI and Jenkins: every build runs the same steps in 5 to 7 minutes, replacing manual builds that sometimes missed steps.',
      'Co-built daily usage and error reporting for thousands of daily users (MongoDB, later MySQL queries) and used it with server logs to find, reproduce and fix crashes, including live during releases.',
      'Wrote Jasmine and Karma unit tests and built screens to responsive design guidelines.',
      'Earned 8 TCS awards, including Star of the Month, Star of the Quarter and Star Team.',
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'HTTP interceptors', 'Ionic', 'Capacitor', 'Java', 'Spring Boot', 'MongoDB', 'JWT', 'GitLab CI', 'Jenkins', 'Jasmine', 'Karma'],
  },
]

export const education = [
  {
    degree: 'M.S. Computer Engineering',
    school: 'Virginia Tech',
    period: 'Aug 2024 to May 2026',
    detail: 'GPA 3.78/4.0 · Concentration: Software and Machine Intelligence · Reinforcement Learning, Deep Learning, Machine Learning, Computer Vision, Information Security, Large-Scale Software Development, Brain-inspired Computer Architecture',
  },
  {
    degree: 'B.E. Computer Science & Engineering',
    school: 'Prof. Ram Meghe Institute of Technology & Research, India (affiliated to SGB Amravati University)',
    period: 'Aug 2017 to Aug 2020',
    detail: 'CGPA 8.89/10.0 · Data Structures and Algorithms, Programming Languages, Networking, Database Management Systems',
  },
]

export const skills = {
  Languages: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL'],
  'Frontend & Mobile': ['Angular', 'RxJS', 'NgRx', 'Ionic', 'Capacitor', 'React', 'HTML5', 'CSS3'],
  Backend: ['Spring Boot', 'FastAPI', 'Node.js', 'REST APIs', 'JWT Auth', 'SSE Streaming'],
  'AI / ML': ['RAG', 'LangGraph', 'MCP', 'Embeddings', 'Reranking', 'LLM Evaluation', 'Prompt Engineering', 'Anthropic API', 'LangChain', 'Hugging Face', 'PyTorch', 'BERT'],
  DevOps: ['AWS (EC2, CloudFront)', 'Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'CI/CD'],
  Databases: ['PostgreSQL', 'pgvector', 'MongoDB', 'MySQL'],
  'Testing & Tools': ['pytest', 'Jasmine', 'Karma', 'Git', 'Postman', 'Figma', 'Lighthouse'],
}

// Headline numbers for the home page. Each one comes from the experience entries above,
// the job pipeline's own data, or the OPT Compass README (eval results).
export const stats = [
  { value: '10K+', label: 'active users on the UK life-insurance mobile app I helped build as a core frontend developer' },
  { value: '4', label: 'engineers on the frontend team I led in the final year' },
  { value: '500+', label: 'real job postings run through my LangGraph pipeline, producing 100+ tailored resumes' },
  { value: '8/8', label: 'unanswerable questions correctly refused by OPT Compass, my cited RAG assistant (small hand-built test set)' },
]

export const coreStack = [
  'Python', 'Java', 'TypeScript', 'FastAPI', 'Spring Boot', 'Angular', 'RxJS', 'LangGraph',
  'RAG', 'pgvector', 'MCP', 'PostgreSQL', 'AWS', 'Docker',
]
