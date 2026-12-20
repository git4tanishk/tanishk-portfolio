export type BrandIconId =
  | 'python'
  | 'cpp'
  | 'sql'
  | 'javascript'
  | 'langgraph'
  | 'langchain'
  | 'gemini'
  | 'chromadb'
  | 'rag'
  | 'pydantic'
  | 'docker'
  | 'kubernetes'
  | 'fastapi'
  | 'redis'
  | 'streamlit'
  | 'git'
  | 'sklearn'
  | 'pandas'
  | 'numpy'
  | 'smote'
  | 'biopython';

export interface ProjectItem {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  metricHighlight: string;
  summary: string;
  stack: { label: string; icon: BrandIconId }[];
  liveDemoUrl: string;
  githubUrl: string;
  architecture: {
    problem: string;
    pipeline: string;
    verification: string;
  };
}

export interface SkillTile {
  name: string;
  subtitle: string;
  icon: BrandIconId;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  items: SkillTile[];
}

export interface RoadmapMilestone {
  year: string;
  title: string;
  description: string;
  isTarget?: boolean;
}

export const PROFILE = {
  name: 'Tanishk Sharma',
  eyebrow: 'AI & BACKEND ENGINEER • JAN 2027 INTERNSHIP',
  subheadline:
    'Deterministic RAG pipelines, multi-agent workflows, and containerized ML systems.',
  bio: "B.Tech CSE '28 at MRIIRS (CGPA 8.08). Building FastAPI microservices, LangGraph agents, and evaluated ML pipelines in Faridabad, India.",
  location: 'Faridabad, India',
  badgeCaption: "Faridabad, India • B.Tech CSE '28",
  email: 'msg4tanishk@gmail.com',
  phone: '+91 8307888812',
  github: 'https://github.com/git4tanishk',
  linkedin: 'https://www.linkedin.com/in/tanishk-sharma-1924b9324/',
  resumePath: '/resume.pdf',
  photoPath: './profile.jpg',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    code: '01',
    title: 'Languages & Core',
    items: [
      { name: 'Python', subtitle: 'Asyncio & Typing', icon: 'python' },
      { name: 'C++', subtitle: 'DSA & Algorithms', icon: 'cpp' },
      { name: 'SQL', subtitle: 'Relational Queries', icon: 'sql' },
      { name: 'JavaScript', subtitle: 'Web Dashboards', icon: 'javascript' },
    ],
  },
  {
    id: 'genai',
    code: '02',
    title: 'GenAI & Agentic Systems',
    items: [
      { name: 'LangGraph', subtitle: 'Stateful Agent Graphs', icon: 'langgraph' },
      { name: 'LangChain', subtitle: 'LLM Orchestration', icon: 'langchain' },
      { name: 'Gemini API', subtitle: 'Structured Inference', icon: 'gemini' },
      { name: 'ChromaDB', subtitle: 'Vector Search', icon: 'chromadb' },
      { name: 'Pydantic', subtitle: 'Schema Validation', icon: 'pydantic' },
    ],
  },
  {
    id: 'cloud-devops',
    code: '03',
    title: 'Cloud, Containers & Backend',
    items: [
      { name: 'Docker', subtitle: 'Containerization', icon: 'docker' },
      { name: 'Kubernetes', subtitle: 'Orchestration', icon: 'kubernetes' },
      { name: 'FastAPI', subtitle: 'REST Microservices', icon: 'fastapi' },
      { name: 'Redis', subtitle: 'Lookup Caching', icon: 'redis' },
      { name: 'Streamlit', subtitle: 'ML Inference UIs', icon: 'streamlit' },
      { name: 'Git', subtitle: 'Version Control', icon: 'git' },
    ],
  },
  {
    id: 'ml-data',
    code: '04',
    title: 'Machine Learning & Data',
    items: [
      { name: 'Scikit-learn', subtitle: 'PR-AUC Classification', icon: 'sklearn' },
      { name: 'Pandas', subtitle: 'Tabular ETL', icon: 'pandas' },
      { name: 'NumPy', subtitle: 'Array Computing', icon: 'numpy' },
      { name: 'SMOTE', subtitle: 'Post-Split Resampling', icon: 'smote' },
      { name: 'Biopython', subtitle: 'MEDLINE Parsing', icon: 'biopython' },
    ],
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    year: '2024',
    title: 'B.Tech CSE Foundation — MRIIRS',
    description:
      'Started Computer Science Engineering (CGPA 8.08/10.0). Built core problem-solving fluency in C++, Data Structures & Algorithms, Python, and SQL.',
  },
  {
    year: '2025',
    title: 'Applied ML & Cloud GenAI',
    description:
      'Earned Google Cloud Gen AI certification. Built leakage-free fraud classification pipelines (SMOTE, PR-AUC) and automated Biopython literature-mining tools.',
  },
  {
    year: '2026',
    title: 'Agentic AI, Containers & STOX-2026',
    description:
      'Completed Agentic AI Mastery certification. Shipped LangGraph RAG/multi-agent systems with FastAPI, Redis, Docker, and Kubernetes patterns; selected to present ToxiView at STOX-2026.',
  },
  {
    year: 'Jan 2027',
    title: 'AI Engineering Internship (Target)',
    description:
      'Seeking AI & Backend Engineering internship roles building production LLM agents, containerized FastAPI services, and automated eval suites.',
    isTarget: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    id: 'retail-ai-assistant',
    title: 'Retail AI Assistant — Enterprise IT Support RAG',
    subtitle: 'Corrective RAG & Citation Verification',
    metricHighlight: '100% Citation Accuracy • 100% Refusal Rate (15-Query Eval)',
    summary:
      'Corrective RAG pipeline over internal IT policy PDFs using ChromaDB and a LangGraph relevance-grading loop with 1-retry query rewriting. Enforces Pydantic schemas to verify page-level citations and reject out-of-scope queries.',
    stack: [
      { label: 'Python', icon: 'python' },
      { label: 'LangGraph', icon: 'langgraph' },
      { label: 'FastAPI', icon: 'fastapi' },
      { label: 'ChromaDB', icon: 'chromadb' },
      { label: 'Gemini API', icon: 'gemini' },
      { label: 'Pydantic', icon: 'pydantic' },
      { label: 'Streamlit', icon: 'streamlit' },
    ],
    liveDemoUrl: 'https://retail-ai-assistant-tanishk.streamlit.app/',
    githubUrl: 'https://github.com/git4tanishk/retail-ai-assistant',
    architecture: {
      problem: 'LLM hallucinations and unverified policy answers on internal IT queries.',
      pipeline:
        'Recursive PDF chunking -> ChromaDB retrieval -> LangGraph relevance grader -> 1-retry query rewrite -> Pydantic page-citation validator.',
      verification:
        '100% citation accuracy and 100% off-topic refusal across a 15-question evaluation suite.',
    },
  },
  {
    index: '02',
    id: 'multi-agent-research',
    title: 'Multi-Agent Research & Briefing System',
    subtitle: 'Parallel LangGraph Orchestration',
    metricHighlight: 'Parallel LangGraph Workers • Redis Lookup Cache',
    summary:
      'Planner-Worker LangGraph system that splits research prompts into parallel sub-queries and synthesizes cited briefings. Uses Redis caching, step caps, and request timeouts to cut repeat API calls and bound token spend.',
    stack: [
      { label: 'Python', icon: 'python' },
      { label: 'LangGraph', icon: 'langgraph' },
      { label: 'FastAPI', icon: 'fastapi' },
      { label: 'Redis', icon: 'redis' },
      { label: 'Pydantic', icon: 'pydantic' },
      { label: 'Streamlit', icon: 'streamlit' },
    ],
    liveDemoUrl: 'https://multi-agent-research-tanishk.streamlit.app/',
    githubUrl: 'https://github.com/git4tanishk/multi-agent-research',
    architecture: {
      problem:
        'High latency and runaway token costs in sequential multi-step web research agents.',
      pipeline:
        'LangGraph Planner node -> parallel Worker fan-out -> Redis response cache -> bounded synthesis loop with strict step/timeout guards.',
      verification:
        'Eliminates duplicate web lookups via Redis while enforcing deterministic loop termination.',
    },
  },
  {
    index: '03',
    id: 'food-tox-map',
    title: 'FooD-TOX-MaP (ToxiView Research Dashboard)',
    subtitle: 'MEDLINE Pipeline & Zero-Backend Explorer',
    metricHighlight: '12,396 PubMed Records • STOX-2026 Conference Poster',
    summary:
      'Biopython pipeline curating 12,396 PubMed/MEDLINE records across 30 toxicants, 25 organs, and 18 health outcomes. Paired with a zero-backend JavaScript dashboard for instant multi-filter search and CSV export.',
    stack: [
      { label: 'Python', icon: 'python' },
      { label: 'Biopython', icon: 'biopython' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'Pandas', icon: 'pandas' },
    ],
    liveDemoUrl: 'https://git4tanishk.github.io/FoodToxicant-Dashboard/',
    githubUrl: 'https://github.com/git4tanishk/ToxiView',
    architecture: {
      problem:
        'Manual literature screening across thousands of toxicology abstracts is slow and error-prone.',
      pipeline:
        'Automated Biopython MEDLINE parser -> normalized toxicant-organ-outcome dataset -> static client-side filtering & CSV export engine.',
      verification:
        'Selected for poster presentation at the 45th Annual Meeting of the Society of Toxicology India (STOX-2026).',
    },
  },
  {
    index: '04',
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection System',
    subtitle: 'Imbalanced Classification & PR-AUC Tuning',
    metricHighlight: '284,807 Transactions (0.17% Fraud) • Leakage-Free SMOTE',
    summary:
      'Logistic Regression and Random Forest classifiers trained on 284,807 imbalanced transactions, applying SMOTE strictly post-split to prevent data leakage. Deployed on Streamlit with live probability threshold tuning and batch CSV scoring.',
    stack: [
      { label: 'Python', icon: 'python' },
      { label: 'Scikit-learn', icon: 'sklearn' },
      { label: 'SMOTE', icon: 'smote' },
      { label: 'Pandas', icon: 'pandas' },
      { label: 'Streamlit', icon: 'streamlit' },
    ],
    liveDemoUrl: 'https://credit-card-fraud-detection-tanishk.streamlit.app/',
    githubUrl: 'https://github.com/git4tanishk/credit-card-fraud-detection',
    architecture: {
      problem:
        'Severe class imbalance (0.17% fraud) where naive oversampling leaks validation patterns.',
      pipeline:
        'Stratified train-test split -> training-only SMOTE -> PR-AUC & Precision-Recall optimization -> Streamlit single/batch inference app.',
      verification:
        'Calibrated decision thresholds via PR-AUC curves rather than misleading accuracy metrics.',
    },
  },
];

export const EDUCATION =
  'B.Tech in Computer Science Engineering — MRIIRS, Faridabad (Aug 2024 – May 2028 • CGPA: 8.08/10.0)';

export const PUBLICATION =
  'Poster Presenter, STOX-2026 — ToxiView Dietary Toxicants Knowledgebase (45th Annual Meeting, Society of Toxicology India)';

export const CERTIFICATIONS = [
  'Agentic AI Mastery: Multi-Agent Systems in Practice — Udemy (2026)',
  'Gen AI: Beyond the Chatbot (Generative AI Leader Path) — Google Cloud (2025)',
];
