// Projects shown on the site, in display order.
// Every line was checked against the project's GitHub repo or against what you confirmed.
// Cover images are 1200 x 627 files in public/covers (made by design-assets/make-covers.py).

const allProjects = [
  {
    slug: 'opt-compass',
    title: 'OPT Compass',
    oneLiner: 'A RAG assistant that answers F-1 and OPT questions only from federal regulations (8 CFR 214.2(f) and the 2016 STEM OPT rule). It cites a source for each claim and refuses when the sources don’t cover the question.',
    role: 'Solo Project',
    period: 'Oct 2026 to Present',
    description: 'A RAG assistant over 8 CFR 214.2(f) and the 2016 STEM OPT rule. Retrieval uses pgvector, local embeddings and a cross-encoder reranker. Every claim in an answer cites a source, and when the sources do not cover a question the assistant says so instead of guessing. It is served through a FastAPI gateway and an MCP server, and it is deployed on AWS.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'LangGraph', 'MCP', 'Docker', 'AWS'],
    outcomes: [
      'Retrieval with pgvector, local embeddings and a cross-encoder reranker.',
      'LangGraph agent for multi-part questions (plan, research, synthesize, refusal path, step limit).',
      'FastAPI gateway with API-key auth, rate limits, SSE streaming and abuse guards, plus an MCP server with 3 tools, 2 of them used from Claude Code. Covered by 144 tests.',
      'GitHub Actions CI fails the build if retrieval quality drops. Deployed on AWS (EC2 behind CloudFront, Docker Compose) with AWS CLI create and teardown scripts.'
    ],
    metrics: [
      'hit@6: 0.96 on 28 dev questions, 0.91 on 11 held-out',
      '8 of 8 unanswerable questions refused, 1 false refusal in 28',
      'Agent found 17 of 21 required parts vs 13 for single-shot retrieval'
    ],
    metricsNote: 'Measured on small hand-built eval sets.',
    repo: 'https://github.com/ankush1699/OPT-Compass',
    demo: null,
    cover: 'covers/opt-compass.png',
    coverAlt: 'Diagram: a question goes to retrieval over the regulations and comes back as a cited answer or a refusal, served through a FastAPI gateway and a LangGraph agent.',
    date: '2026-10-01',
    category: 'AI',
    problem: 'Answers to F-1 and OPT questions often come from forum posts, and a confident wrong answer is costly. The goal was an assistant that answers only from the regulations, cites them, and says so when they do not cover the question.',
    approach: 'Ingest the text of 8 CFR 214.2(f) and the 2016 STEM OPT rule from the eCFR and Federal Register APIs, split it into small chunks, and store the chunks with local embeddings in pgvector. A cross-encoder reranker re-scores the candidates, and the prompt labels each source as regulation or commentary. A LangGraph agent splits multi-part questions, researches each part, and refuses legal-advice and out-of-scope requests before any retrieval. A FastAPI gateway adds API-key auth, rate limits and streaming, and an MCP server exposes three tools. GitHub Actions runs the tests and a retrieval-quality gate, and Docker Compose runs the stack on AWS.',
    results: 'On small hand-built eval sets, the right passage was in the top 6 for 0.96 of 28 dev questions and 0.91 of 11 held-out questions. All 8 unanswerable questions were refused, with 1 false refusal in 28 answerable ones. On 10 multi-part test questions the agent retrieved 17 of 21 required parts, against 13 for single-shot retrieval. The sets are small and the dev set was used for tuning, so these are baselines and not a general quality claim.',
    improvements: ['Judge the agent’s answers for faithfulness', 'Fix the case where old commentary beats the current regulation', 'Run the AWS teardown for real and measure the cost']
  },
  {
    slug: 'job-search-resume-pipeline',
    title: 'Job Search & Resume Pipeline',
    oneLiner: 'A 6-node LangGraph pipeline that scores job postings against my profile and writes a tailored resume and cover letter for the good fits. Claude Haiku 4.5 handles keyword extraction, strategy, editing and fit scoring first. If it is unavailable or limited, the pipeline falls back to Groq, then local Ollama. Claude Sonnet 4.6 writes the final text.',
    role: 'Solo Project',
    period: 'Mar 2026 to ongoing',
    description: 'A 6-node LangGraph pipeline inside an end-to-end job search system with three ways in: an automated scraper (LinkedIn, Indeed, Dice, Google Jobs and company career pages), a paste-a-job-description mode, and a Playwright form-filler that stops before submit. Every posting passes a "should-apply" check first: red-flag rules for visa and clearance wording, then a cache, then a fit score from an LLM. Claude Haiku 4.5 handles keyword extraction, strategy, editing and fit scoring first. If it is unavailable or limited, the pipeline falls back to Groq, then local Ollama. Claude Sonnet 4.6 writes the final resume and cover letter text. A Jinja2 and LaTeX pipeline turns it into a print-ready PDF.',
    stack: ['Python', 'LangGraph', 'LangChain', 'Anthropic API', 'Groq', 'Ollama', 'Playwright', 'SerpApi', 'LaTeX', 'Pydantic'],
    outcomes: [
      'Red-flag rules, a cache and a fit score filter out bad matches before any writing starts, and a posting is never scored twice',
      'Claude Haiku 4.5 handles scoring, keyword extraction, strategy and editing, with Groq and then local Ollama as fallbacks, and Claude Sonnet 4.6 writes only the final text',
      'Guardrails check every generated bullet against my original resume, so nothing is invented',
      'Used on 500+ real job postings to produce 100+ tailored resumes',
      'Measured an open-weight model contradicting its own labels and scores on over a third of 218 scored postings, then added consistency checks, a corrective re-ask and a provider fallback'
    ],
    metrics: ['About 9 cents per tailored application', 'Under 1 cent to score a posting', '500+ postings, 100+ tailored resumes'],
    repo: 'https://github.com/ankush1699/job-search-resume-pipeline',
    demo: null,
    cover: 'covers/job-search-resume-pipeline.png',
    coverAlt: 'Diagram: entry modes feed a should-apply gate, then tailoring, a Claude Sonnet writer, validators, and a LaTeX PDF.',
    date: '2026-03-01',
    category: 'AI',
    problem: 'Tailoring a resume for each application takes hours, and simple LLM automation wastes money tailoring resumes for jobs not worth applying to: visa red flags, wrong seniority, wrong stack.',
    approach: 'Built the pipeline around an early exit: red-flag rules (free), then a cache of past verdicts (free), then a fit score from Claude Haiku 4.5, with Groq and then local Ollama as fallbacks when it is unavailable or limited. Postings that pass go through keyword extraction, strategy and editing on Haiku, and a Claude Sonnet 4.6 writer for the final text. Python checks compare every metric and technology claim with my own data before an editing pass that only runs when something is flagged. The autofill mode fills application forms and hands control back before submit, with no CAPTCHA bypass and no bot-detection evasion.',
    results: 'A tailored application costs about 9 cents, and scoring a posting costs under 1 cent. The pipeline has been used on 500+ real job postings to produce 100+ tailored resumes. Red-flag rules and a cache run before any model call. The same engine serves the scraper, manual and autofill modes, and no posting is processed twice.',
    improvements: ['FastAPI + web dashboard on Fly.io', 'Application outcome tracking to tune the scoring', 'Typst instead of LaTeX for lighter deploys']
  },
  {
    slug: 'zero-knowledge-password-authentication',
    title: 'Zero-Knowledge Password Authentication',
    oneLiner: 'A login that checks a password without ever sending it to the server, using zero-knowledge proofs.',
    role: 'Team of 2',
    period: 'Jan 2025 to May 2025',
    description: 'A login system that proves a user knows their password without the password ever leaving the browser. I wrote the proof circuit in Circom, generated proofs in the browser with SnarkJS and React, and verified them on a Node.js server. The circuit uses Poseidon hashing, and the server is Node.js with Express.',
    stack: ['Circom', 'SnarkJS', 'Poseidon hash', 'Node.js', 'React'],
    outcomes: [
      'The server verifies a proof and never sees the plaintext password',
      'Proofs are built in the browser, so only the proof is sent over the network',
      'Poseidon hashing, a hash designed to be cheap inside zero-knowledge circuits'
    ],
    metrics: [],
    repo: 'https://github.com/ankush1699/Zero-Knowledge-Password-Authentication',
    demo: null,
    cover: 'covers/zero-knowledge-password-authentication.png',
    coverAlt: 'Diagram: the browser builds a proof with SnarkJS and sends only the proof to a Node.js server, which verifies it.',
    date: '2025-05-01',
    category: 'Security/ZK',
    problem: 'Normal logins send the password to the server, which creates breach and phishing risk. The goal was to prove knowledge of the password without sending it.',
    approach: 'Wrote a Circom circuit that checks a Poseidon hash of the password and generates keys for the Groth16 proof system. The React frontend builds the proof in the browser with SnarkJS. The Node.js and Express backend checks the proof against the verification key, and registration stores only the hash.',
    results: 'A working login flow where a user signs in by proving they know the password, and the server never receives it.',
    improvements: ['Faster proof generation', 'Multi-factor options', 'Clearer sign-in experience for non-experts']
  },
  {
    slug: 'efficient-multitask-nlp-task-vector-composition',
    title: 'Efficient Multi-Task NLP with Task Vector Composition',
    oneLiner: 'Fine-tunes BERT separately for sentiment and for named entity recognition, then merges the two task vectors into one model.',
    role: 'Team of 2',
    period: 'Jan 2025 to May 2025',
    description: 'A multi-task NLP project built on BERT with PyTorch and Hugging Face Transformers. I fine-tuned the model separately on SST-2 sentiment and on CoNLL-2003 named entity recognition, extracted a task vector from each, and merged them into a single 110M-parameter model with scaled averaging and no joint training.',
    stack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'BERT', 'Jupyter Notebook'],
    outcomes: [
      'Fine-tuned BERT separately on SST-2 sentiment and CoNLL-2003 named entity recognition',
      'Extracted a task vector from each fine-tuned model and merged them into one model',
      'Evaluated the merged model on both tasks and compared it with the single-task models'
    ],
    metrics: [
      'SST-2: merged 87% accuracy, 88% F1 (single-task 92%, 93%)',
      'CoNLL-2003 NER: merged 75% precision, 73% recall, 74% F1 (single-task 88%, 90%, 89%)'
    ],
    repo: 'https://github.com/ankush1699/Efficient-Multi-Task-NLP-with-Task-Vector-Composition',
    demo: null,
    cover: 'covers/efficient-multitask-nlp-task-vector-composition.png',
    coverAlt: 'Diagram: two BERT models fine-tuned on SST-2 and CoNLL-2003 give two task vectors, which merge into one model.',
    date: '2025-05-01',
    category: 'ML',
    problem: 'Training and running a separate model for each NLP task adds cost. The question was whether one model could carry both a sentiment task and a named entity task.',
    approach: 'Fine-tuned BERT on each task, took the difference between the fine-tuned and the original weights as a task vector, and merged the two vectors. Then applied the merged vector to the base model and evaluated it on both tasks.',
    results: 'On SST-2 the merged model reached 87% accuracy and 88% F1, against 92% and 93% for the single-task model. On CoNLL-2003 NER it reached 75% precision, 73% recall and 74% F1, against 88%, 90% and 89% for the single-task model. The merged model trades some accuracy for being one model instead of two. The repository holds the full pipeline as notebooks.',
    improvements: ['Add more tasks (for example question answering)', 'Better balance between the tasks', 'Quantization for a smaller model']
  },
  {
    slug: 'personal-budget-management-pyqt6',
    title: 'Personal Budget Management System',
    oneLiner: 'A desktop app that reads bank statements, sorts the spending into categories, and shows where the money goes.',
    role: 'Team of 4',
    period: 'Aug 2025 to Dec 2025',
    description: 'A desktop app for tracking personal spending. You create an account, upload bank statements, and the app sorts the transactions into categories and shows the spending in charts. It is written in Python with a PyQt6 interface and stores its data in MongoDB.',
    stack: ['Python', 'PyQt6', 'MongoDB'],
    outcomes: [
      'Users create an account and upload their bank statements',
      'Transactions are sorted into spending categories automatically',
      'Charts show where the money goes'
    ],
    metrics: [],
    repo: 'https://github.com/ankush1699/Personal-Budget-Management-System',
    demo: null,
    cover: 'covers/personal-budget-management-pyqt6.png',
    coverAlt: 'Diagram: a bank statement is uploaded, transactions are categorized, and spending charts are shown in a PyQt6 desktop app.',
    date: '2025-12-01',
    category: 'Apps',
    problem: 'Reading a bank statement line by line makes it hard to see where the money goes.',
    approach: 'A team of four built a PyQt6 desktop app on a Python core. The core reads an uploaded bank statement, sorts the transactions into categories, and saves them in MongoDB. The interface handles accounts and shows the spending charts.',
    results: 'A working desktop app: create an account, upload a bank statement, and see spending by category in charts.'
  },
  // TODO(verify): the two projects below are hidden from the site. Their old text named a
  // deep learning framework and accuracy numbers that do not match your other write-ups.
  // Check each against its report, fix the text, then remove `hidden: true`.
  {
    slug: 'handwritten-text-recognition-cnns',
    hidden: true,
    title: 'Handwritten Text Recognition with CNNs',
    oneLiner: 'A CNN-based system that converts images of handwritten text into digital text.',
    role: 'Team of 2',
    period: 'Oct 2024 to Dec 2024',
    description: 'A convolutional neural network system that converts handwritten text images into digital text, with custom preprocessing and GPU training.',
    stack: ['CNN', 'Computer Vision'],
    outcomes: [],
    metrics: [],
    repo: null,
    demo: 'https://youtu.be/jOUDS9pHPt4?si=6AD3dA7FBDjKpk48',
    cover: null,
    date: '2024-12-01',
    category: 'CV'
  },
  {
    slug: 'anime-character-generator-gans',
    hidden: true,
    title: 'Anime Character Generator Using GANs',
    oneLiner: 'A GAN that generates anime-style characters with controllable features.',
    role: 'Team of 3',
    period: 'Oct 2024 to Dec 2024',
    description: 'A generative adversarial network trained on anime character images that generates new anime-style characters with controllable features such as hair color and facial expressions.',
    stack: ['GAN', 'Deep Learning', 'Image Generation'],
    outcomes: [],
    metrics: [],
    repo: null,
    demo: null,
    report: 'AML_REPORT.pdf',
    cover: null,
    date: '2024-12-01',
    category: 'ML'
  }
]

// The site only ever sees the visible projects.
export const projects = allProjects.filter((project) => !project.hidden)

export const getProjectBySlug = (slug) => {
  return projects.find((project) => project.slug === slug)
}
