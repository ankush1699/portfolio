// Single source of truth for site content.
// Every fact here is one you confirmed yourself or one checked against your GitHub repos.
// If a number cannot be backed up, it does not belong in this file.

export const personal = {
  name: 'Ankush Chaudhary',
  role: 'Software Engineer, AI · Python, LangGraph, RAG, Java, Spring Boot',
  tagline: 'Full-stack engineer who spent nearly four years shipping a life-insurance app for a UK client. Now I build AI systems in Python.',
  taglineHighlights: ['life-insurance app', 'AI systems in Python'],
  location: 'Chicago, IL',
  email: 'ankushchaudhary.ac99@gmail.com',
  github: 'https://github.com/ankush1699/',
  linkedin: 'https://www.linkedin.com/in/ankushchaudhary01/',
  // Files in public/ that the Resume page and the home page buttons open and download.
  // The first one is the default. Set resumePdf to null to show the "coming soon" placeholder.
  resumes: [
    { id: 'ai', label: 'AI Engineering', file: 'Ankush_Chaudhary_Resume_AI.pdf' },
    { id: 'fullstack', label: 'Full-Stack', file: 'Ankush_Chaudhary_Resume.pdf' },
  ],
  resumePdf: 'Ankush_Chaudhary_Resume_AI.pdf',
}

export const experience = [
  {
    title: 'AI Fellow (part-time)',
    company: 'Handshake AI',
    period: 'Oct 2025 to Nov 2025',
    location: 'Remote',
    summary: 'Part-time fellowship red-teaming large language models.',
    bullets: [
      'Red-teamed large language models by writing prompts designed to make them fail on algorithm and math problems.',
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
      'Owned the web app from CEO requirements through Figma design, development, testing and launch in 3 months, built on WordPress with custom HTML and CSS.',
      'Made the technical decisions and built Make.com workflows that send form entries to spreadsheets for executive reports.',
      'Mentored a junior engineer and set up Google Analytics.',
      'Reached Lighthouse scores of 91 for accessibility and 92 for SEO.',
    ],
    tech: ['WordPress', 'Custom CSS/HTML', 'Google Analytics', 'Make.com', 'Figma'],
  },
  {
    title: 'System Engineer',
    company: 'Tata Consultancy Services',
    period: 'Nov 2020 to Jul 2024',
    location: 'Pune, India · UK life-insurance client',
    summary:
      'Core frontend developer on a UK life-insurance mobile app with 10K+ active users, working from India for a UK client.',
    bullets: [
      'Shipped features for a UK client’s life-insurance mobile app, working from India as a core frontend developer (Angular, Ionic, TypeScript). The app has 10K+ active users in a regulated industry.',
      'Took over releases for about a month when the tech lead was away, led the team through releases and the yearly security audit, and fixed its two low-priority findings (rooted or jailbroken iOS devices, cookies).',
      'Traced user-reported production issues through server logs and fixed them in real time during releases.',
      'Led a frontend team of 4 engineers through final-year delivery with code reviews, pair programming and onboarding docs.',
      'Designed a reusable full-stack framework (project layout, login setup and shared UI components) that 2 more client teams adopted.',
      'Wrote Java Spring Boot endpoints for the mobile app (JWT login, MongoDB) and co-built daily reporting that logged page visits, time spent, actions and errors for thousands of daily users into a 10 to 15 sheet Excel report.',
      'Integrated 30+ REST APIs into the Angular app and tested them in Postman, with JWT login, route guards and session handling.',
      'Automated Android (APK) and iOS (IPA) builds with GitLab CI and Jenkins, so every build runs the same steps and finishes in 5 to 7 minutes, replacing manual builds that sometimes missed steps.',
      'Earned 8 TCS awards (Star of the Month, Star of the Quarter, Star Team, 5 On the Spot) for owning releases.',
    ],
    tech: ['Angular', 'Ionic', 'TypeScript', 'Spring Boot', 'Java', 'MongoDB', 'JWT', 'GitLab CI', 'Jenkins', 'Postman'],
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
  Languages: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  'Frontend & Mobile': ['Angular', 'React', 'Ionic', 'HTML5', 'CSS3'],
  Backend: ['FastAPI', 'Spring Boot', 'Node.js', 'REST APIs', 'JWT Auth'],
  'AI / ML': ['RAG', 'LangGraph', 'MCP', 'Embeddings', 'Reranking', 'LLM Evaluation', 'Prompt Engineering', 'Anthropic API', 'LangChain', 'Hugging Face', 'PyTorch', 'BERT'],
  DevOps: ['AWS (EC2, CloudFront)', 'Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'CI/CD'],
  Databases: ['PostgreSQL', 'pgvector', 'MongoDB', 'MySQL'],
  'Testing & Tools': ['Pytest', 'JUnit', 'Jasmine', 'Karma', 'Git', 'Postman', 'Figma'],
}

// Headline numbers for the home page. Each one comes from the experience entries above,
// the job pipeline's own data, or the OPT Compass README (eval results).
export const stats = [
  { value: '10K+', label: 'active users on the UK life-insurance mobile app I helped build as a core frontend developer' },
  { value: '4', label: 'engineers on the frontend team I led in the final year' },
  { value: '500+', label: 'real job postings run through my resume pipeline, producing 100+ tailored resumes' },
  { value: '8/8', label: 'unanswerable questions correctly refused by OPT Compass, my cited RAG assistant (small hand-built test set)' },
]

export const coreStack = [
  'Python', 'Java', 'TypeScript', 'FastAPI', 'Spring Boot', 'Angular', 'LangGraph',
  'RAG', 'pgvector', 'MCP', 'PostgreSQL', 'AWS', 'Docker',
]
