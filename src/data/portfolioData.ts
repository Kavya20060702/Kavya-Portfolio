export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ExpertiseArea {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'AI & Multimodal' | 'RAG & Full-Stack' | 'Systems & Security';
  subtitle: string;
  stack: string[];
  metricLabel: string;
  metricValue: string;
  summary: string;
  problemStatement: string;
  solution: string;
  systemArchitecture: string;
  contribution: string;
  bullets: string[];
  /** Paste local image path or URL here later */
  screenshotUrl: string;
  /** Paste YouTube / Loom / MP4 demo video embed URL here later */
  demoVideoUrl: string;
  /** Paste GitHub repository URL here later */
  githubUrl: string;
  /** Paste live deployment URL here later */
  liveUrl: string;
  architectureNodes: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  section: 'Technical Skills' | 'Frameworks & Development Tools';
  items: string[];
}

export interface CertificationCredential {
  issuer: string;
  title: string;
  focus: string;
  /** Paste certificate image path or URL here later */
  imageUrl: string;
  /** Paste certificate verify URL here later */
  credentialUrl: string;
}

export interface CertificationCategory {
  id: string;
  name:
    | 'AI/ML & Data Science'
    | 'NLP & Language Technologies'
    | 'Full-Stack & Backend Development'
    | 'Software Engineering'
    | 'Cloud & DevOps'
    | 'Core Computer Science';
  credentials: CertificationCredential[];
}

export interface AchievementItem {
  category: 'Leadership' | 'Technical Competitions' | 'Competitive Coding' | 'Academic Achievements';
  title: string;
  metric: string;
  detail: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  shortLabel: string;
  track: string;
  problemStatement: string;
  datasetUsed: string;
  modelsAndMethods: string[];
  methodologySummary: string;
  experimentalResults: string;
  keyMetric: string;
  keyFindings: string[];
  /** Paste Research Paper PDF URL or external paper link (arXiv, IEEE, Drive, etc.) here later */
  figureOrPaperUrl: string;
  /** Paste Research Paper cover/diagram image URL here later */
  paperPreviewImageUrl: string;
}

export const RESUME_URL = '/assets/aistudio/P_KAVYA_SAI_RESUME__2__f35f8acb.pdf';

export const PROFILE = {
  name: 'P. Kavya Sai',
  roleLine: 'Full-Stack Developer | AI/ML Engineer | NLP Enthusiast | SWE',
  kicker: 'Creative Portfolio',
  dateLabel: 'Class of 2028',
  /** Paste profile photograph or illustration path/URL here later */
  avatarImage: '',
  phone: '+91-9911436234',
  email: '2420030322cse@gmail.com',
  /** Paste GitHub handle & URL here later */
  githubHandle: '',
  githubUrl: '',
  /** Paste LinkedIn URL here later */
  linkedinHandle: 'P. Kavya Sai',
  linkedinUrl: '',
  /** Paste LeetCode & CodeChef profile URLs here later */
  leetcode: '1860 (Knight)',
  leetcodeUrl: '',
  codechef: '1526 (2-Star)',
  codechefUrl: '',
  /** Paste GitHub contribution chart image/embed URL here later */
  contributionGraphEmbedUrl: '',
  university: 'Koneru Lakshmaiah University',
  location: 'Hyderabad, India',
  degree: 'B.Tech in Computer Science — NLP Specialization',
  cgpa: '9.76 / 10',
  graduation: 'Expected May 2028',
  summary:
    'Computer Science undergraduate specializing in Natural Language Processing, with hands-on experience in AI/ML, machine learning, NLP, and full-stack development. Experienced in building RAG-based systems, semantic search pipelines, multimodal diagnostic frameworks, and intelligent matching applications.',
};

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    summary:
      'Responsive React frontends paired with Flask and Spring Boot APIs, backed by relational and NoSQL data stores.',
    capabilities: ['React & TypeScript UIs', 'RESTful Flask & Spring Boot APIs', 'MySQL, PostgreSQL & MongoDB'],
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & Machine Learning',
    summary:
      'End-to-end supervised classification, multimodal vision-language modeling, model evaluation, and explainable visual analytics.',
    capabilities: ['ViT, CLIP & BLIP Multimodal AI', 'Attention Heatmaps & AUROC Evaluation', 'Scikit-learn & PyTorch Pipelines'],
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    summary:
      'Retrieval-Augmented Generation (RAG), vector database indexing, semantic similarity matching, and grounded LLM assistants.',
    capabilities: ['RAG with ChromaDB & watsonx.ai', 'Sentence-Transformers & TF-IDF', 'spaCy, NLTK & Hugging Face'],
  },
  {
    id: 'swe',
    title: 'Software Engineering',
    summary:
      'Modular microservice architecture, agentic AI security guardrails, rigorous usability testing, and cloud deployment.',
    capabilities: ['Spring Boot Microservices', 'Policy-Enforced AI Guardrails', 'AWS, Azure & Git Workflows'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Junior AI & Web Developer Intern',
    organization: 'Intelligent Career Matrix (ICM)',
    period: 'Aug 22, 2026 – Oct 19, 2026',
    location: 'Remote',
    highlights: [
      'Conducted website testing to identify functional issues, usability gaps, and workflow inefficiencies.',
      'Evaluated existing features and developed website prototypes with suggested improvements to platform functionality and UI/UX.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    organization: 'IBM SkillsBuild – AICTE',
    period: 'Jun 2026 – Jul 2026',
    location: 'Remote',
    highlights: [
      'Developed TaxSmart AI, a Python, Flask, and React-based Retrieval-Augmented Generation (RAG) application using IBM watsonx.ai.',
      'Implemented document ingestion and semantic search using ChromaDB and sentence-transformers to retrieve relevant information and generate context-aware responses.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chest-radiograph-vlm',
    title: 'Explainable Vision-Language Diagnostic Assistant for Chest Radiographs',
    shortTitle: 'Chest X-Ray Diagnostic VLM',
    category: 'AI & Multimodal',
    subtitle: 'Multimodal Chest X-Ray Assessment & Explainable Triage',
    stack: ['Python', 'PyTorch', 'ViT-B/16', 'CLIP', 'BLIP'],
    metricLabel: 'NIH ChestX-ray14 (25,596 images)',
    metricValue: '0.788 Mean AUROC',
    summary:
      'A multimodal diagnostic framework integrating vision transformers, vision-language models, and NLP-based retrieval for transparent preliminary chest X-ray assessment.',
    problemStatement:
      'Automated chest X-ray classifiers often operate as opaque black boxes, giving clinicians probability scores without visual grounding, textual rationale, or structured triage prioritization.',
    solution:
      'Built an explainable multimodal assistant combining a ViT-B/16 multi-label classifier with attention heatmaps, CLIP image-text similarity scoring, BLIP automated captioning, TF-IDF clinical report retrieval, rule-based triage, and downloadable PDF reporting.',
    systemArchitecture:
      'Radiograph images pass through a fine-tuned ViT-B/16 backbone for 15-pathology multi-label prediction and spatial attention extraction, while parallel CLIP and BLIP branches align findings to radiology phrasing and retrieve top historical report precedents via TF-IDF before compiling a triaged PDF.',
    contribution:
      'Designed the multimodal pipeline end-to-end in Python and PyTorch, implemented heatmap overlays, BLIP/CLIP integration, rule-based triage logic, PDF export, and benchmarked 0.788 mean AUROC across 15 labels on the 25,596-image held-out NIH ChestX-ray14 test set.',
    bullets: [
      'Developed a multimodal framework integrating vision transformers, vision-language models, and NLP-based retrieval for preliminary chest X-ray assessment.',
      'Implemented multi-label classification, attention heatmaps, CLIP similarity, BLIP captioning, TF-IDF report retrieval, rule-based triage, and PDF reporting.',
      'Achieved 0.788 mean AUROC across 15 output labels on a 25,596-image held-out NIH ChestX-ray14 test set.',
    ],
    screenshotUrl: '',
    demoVideoUrl: '',
    githubUrl: '',
    liveUrl: '',
    architectureNodes: ['ViT-B/16 Encoder', 'Attention Heatmaps', 'CLIP + BLIP', 'TF-IDF & PDF Report'],
  },
  {
    id: 'taxsmart-ai',
    title: 'TaxSmart AI',
    shortTitle: 'TaxSmart AI',
    category: 'RAG & Full-Stack',
    subtitle: 'Retrieval-Augmented Financial Assistance Platform',
    stack: ['Python', 'Flask', 'React', 'RAG', 'ChromaDB', 'IBM watsonx.ai'],
    metricLabel: 'Architecture',
    metricValue: 'End-to-End RAG Pipeline',
    summary:
      'An AI-powered financial assistance application built during the IBM SkillsBuild internship to deliver grounded, context-aware answers over tax documents.',
    problemStatement:
      'General-purpose LLMs frequently hallucinate tax regulations and deduction rules when queried without verifiable, document-grounded financial context.',
    solution:
      'Engineered a full-stack Retrieval-Augmented Generation (RAG) web platform using React, Flask, ChromaDB, Sentence-Transformers, and IBM watsonx.ai to ground every user query in indexed financial documents.',
    systemArchitecture:
      'Uploaded tax documents are chunked and embedded via Sentence-Transformers into ChromaDB; user questions from the React UI trigger top-k semantic retrieval in Flask, injecting verified context into IBM watsonx.ai prompts for grounded responses.',
    contribution:
      'Built the document ingestion workflow, configured ChromaDB semantic vector search, wired Flask REST endpoints to IBM watsonx.ai, and created the conversational React frontend during the IBM SkillsBuild – AICTE internship.',
    bullets: [
      'Built an AI-powered financial assistance application using RAG to provide context-grounded responses to user queries.',
      'Implemented document ingestion, semantic retrieval using ChromaDB and sentence-transformers, and conversational query handling with Flask and React.',
    ],
    screenshotUrl: '',
    demoVideoUrl: '',
    githubUrl: '',
    liveUrl: '',
    architectureNodes: ['Document Ingestion', 'Sentence-Transformers', 'ChromaDB Vector Store', 'IBM watsonx.ai'],
  },
  {
    id: 'smart-item-recovery',
    title: 'Smart Item Recovery Portal',
    shortTitle: 'Smart Item Recovery Portal',
    category: 'RAG & Full-Stack',
    subtitle: 'Microservices Lost-and-Found Semantic Matching Platform',
    stack: ['Java', 'Spring Boot', 'Microservices', 'TF-IDF', 'MySQL', 'MongoDB'],
    metricLabel: 'Matching Engine',
    metricValue: 'TF-IDF + Cosine Similarity',
    summary:
      'A distributed lost-and-found portal powered by independent Spring Boot microservices and NLP vector similarity to match reported items reliably.',
    problemStatement:
      'Campus and community lost-and-found boards rely on manual keyword browsing, causing misplaced items with differently phrased descriptions to go unmatched.',
    solution:
      'Architected a decoupled Spring Boot microservices platform pairing polyglot persistence (MySQL + MongoDB) with TF-IDF vectorization and cosine similarity ranking to surface high-confidence lost-and-found matches automatically.',
    systemArchitecture:
      'Independent Spring Boot services isolate user/item registry (MySQL) and unstructured descriptive metadata (MongoDB), feeding an NLP matching service that computes TF-IDF vectors and ranks candidate pairs by cosine similarity.',
    contribution:
      'Designed the independent microservice boundaries, modeled MySQL and MongoDB schemas, and implemented the TF-IDF and cosine similarity matching pipeline.',
    bullets: [
      'Designed a lost-and-found platform supporting independent Spring Boot microservices for item registration and tracking.',
      'Implemented TF-IDF and cosine similarity-based matching to identify relevant lost-and-found item matches.',
    ],
    screenshotUrl: '',
    demoVideoUrl: '',
    githubUrl: '',
    liveUrl: '',
    architectureNodes: ['Spring Boot Services', 'MySQL + MongoDB', 'TF-IDF Vectorizer', 'Cosine Matcher'],
  },
  {
    id: 'agentic-guardrail-engine',
    title: 'Agentic Guardrail Engine',
    shortTitle: 'Agentic Guardrail Engine',
    category: 'Systems & Security',
    subtitle: 'Policy-Enforced AI Agent Security Framework',
    stack: ['Python', 'Flask', 'AI Security', 'Kali Linux'],
    metricLabel: 'Safety Controls',
    metricValue: '5 Core Security Policies',
    summary:
      'A dedicated security layer for autonomous AI agents enforcing least-privilege access, human-in-the-loop approval, and immutable action auditing.',
    problemStatement:
      'Autonomous AI agents granted tool-calling capabilities risk unauthorized execution, privilege escalation, and unlogged side effects when operating without deterministic guardrails.',
    solution:
      'Created a policy-enforced AI security middleware in Python and Flask with five predefined safety policies, least-privilege tool scoping, human approval checkpoints, and structured activity logging.',
    systemArchitecture:
      'Every proposed agent tool invocation is intercepted by the Flask guardrail proxy, evaluated against five deterministic policy rules and least-privilege role scopes, routed to human approval for high-risk actions, and recorded in an audit log.',
    contribution:
      'Defined the five security policy rules, engineered the Flask interception layer, implemented human-in-the-loop approval gates and logging, and validated adversarial edge cases in a Kali Linux environment.',
    bullets: [
      'Developed an AI agent security framework implementing five predefined policies, least-privilege access, human approval, and activity logging.',
    ],
    screenshotUrl: '',
    demoVideoUrl: '',
    githubUrl: '',
    liveUrl: '',
    architectureNodes: ['5 Policy Rules', 'Least-Privilege Gate', 'Human Approval', 'Audit Logger'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    section: 'Technical Skills',
    items: ['Python', 'Java', 'C', 'SQL'],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    section: 'Technical Skills',
    items: ['Supervised Learning', 'Classification', 'Model Evaluation', 'Feature Engineering', 'Scikit-learn'],
  },
  {
    id: 'nlp',
    title: 'Deep Learning & NLP',
    section: 'Technical Skills',
    items: ['PyTorch', 'Transformers', 'NLP', 'spaCy', 'NLTK', 'Hugging Face', 'Sentence-Transformers'],
  },
  {
    id: 'cv-genai',
    title: 'Computer Vision & GenAI',
    section: 'Technical Skills',
    items: ['ViT', 'CLIP', 'BLIP', 'LLMs', 'RAG', 'Multimodal AI', 'Semantic Search'],
  },
  {
    id: 'data-db',
    title: 'Data & Databases',
    section: 'Technical Skills',
    items: ['NumPy', 'pandas', 'MySQL', 'MongoDB', 'PostgreSQL', 'ChromaDB'],
  },
  {
    id: 'tools',
    title: 'Tools',
    section: 'Technical Skills',
    items: ['Flask', 'Streamlit', 'Git', 'GitHub', 'IBM watsonx.ai', 'Google Colab'],
  },
  {
    id: 'gen-ai',
    title: 'Generative AI',
    section: 'Frameworks & Development Tools',
    items: ['ChatGPT', 'Claude', 'Google Gemini', 'Microsoft Copilot', 'DeepSeek'],
  },
  {
    id: 'aiml-frameworks',
    title: 'AI/ML Frameworks',
    section: 'Frameworks & Development Tools',
    items: ['Scikit-learn', 'spaCy', 'NLTK', 'Sentence-Transformers', 'Hugging Face'],
  },
  {
    id: 'cloud-platforms',
    title: 'Cloud Platforms',
    section: 'Frameworks & Development Tools',
    items: ['IBM watsonx.ai', 'Google AI Studio', 'Microsoft Azure', 'AWS'],
  },
  {
    id: 'ai-productivity',
    title: 'AI Productivity',
    section: 'Frameworks & Development Tools',
    items: ['GitHub Copilot', 'Gemini Code Assist', 'Canva', 'Gamma', 'Flowise'],
  },
];

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  {
    id: 'aiml-ds',
    name: 'AI/ML & Data Science',
    credentials: [
      {
        issuer: 'Duke University',
        title: 'Machine Learning & Applied Data Science',
        focus: 'Supervised modeling, evaluation metrics & statistical inference',
        imageUrl: '/src/assets/images/cert_duke_ml_1797424096401.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
      {
        issuer: 'Microsoft',
        title: 'Microsoft Azure AI Fundamentals',
        focus: 'Machine learning workloads, computer vision & responsible AI',
        imageUrl: '/src/assets/images/cert_microsoft_azure_1797424094464.jpg',
        credentialUrl: 'https://learn.microsoft.com',
      },
      {
        issuer: 'Packt',
        title: 'Applied Deep Learning & Model Pipelines',
        focus: 'PyTorch training workflows & feature engineering',
        imageUrl: '',
        credentialUrl: 'https://www.packtpub.com',
      },
    ],
  },
  {
    id: 'nlp-lang',
    name: 'NLP & Language Technologies',
    credentials: [
      {
        issuer: 'University of Michigan',
        title: 'Applied Text Mining & Natural Language Processing',
        focus: 'Tokenization, semantic similarity, classification & NLP pipelines',
        imageUrl: '/src/assets/images/cert_michigan_nlp_1797424095682.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
      {
        issuer: 'ISRO (IIRS)',
        title: 'AI/ML & Language Data Processing for Remote Sensing',
        focus: 'Applied computational workflows & structured scientific analysis',
        imageUrl: '/src/assets/images/cert_isro_iirs_1797424092655.jpg',
        credentialUrl: 'https://www.iirs.gov.in',
      },
      {
        issuer: 'Packt',
        title: 'Transformers, LLMs & Semantic Search Systems',
        focus: 'RAG pipelines, Hugging Face & vector embeddings',
        imageUrl: '',
        credentialUrl: 'https://www.packtpub.com',
      },
    ],
  },
  {
    id: 'fullstack-backend',
    name: 'Full-Stack & Backend Development',
    credentials: [
      {
        issuer: 'University of Michigan',
        title: 'Web Applications, SQL & Backend Design',
        focus: 'Full-stack architecture, relational modeling & API design',
        imageUrl: '/src/assets/images/cert_michigan_nlp_1797424095682.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
      {
        issuer: 'Packt',
        title: 'Modern React, Flask & Microservices',
        focus: 'Component-driven UIs & REST service orchestration',
        imageUrl: '',
        credentialUrl: 'https://www.packtpub.com',
      },
    ],
  },
  {
    id: 'swe',
    name: 'Software Engineering',
    credentials: [
      {
        issuer: 'Princeton University',
        title: 'Algorithms, Data Structures & Software Design',
        focus: 'Algorithmic efficiency, modular abstractions & clean code',
        imageUrl: '/src/assets/images/cert_princeton_algos_1797424094336.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
      {
        issuer: 'Duke University',
        title: 'Software Engineering & Problem Solving',
        focus: 'Testing workflows, maintainability & structured debugging',
        imageUrl: '/src/assets/images/cert_duke_ml_1797424096401.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
    ],
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & DevOps',
    credentials: [
      {
        issuer: 'AWS',
        title: 'AWS Certified Cloud Practitioner',
        focus: 'Cloud architecture, IAM security, compute & storage services',
        imageUrl: '/src/assets/images/cert_aws_cloud_1797424095134.jpg',
        credentialUrl: 'https://aws.amazon.com/certification',
      },
      {
        issuer: 'Microsoft',
        title: 'Microsoft Azure Cloud & AI Foundations',
        focus: 'Cloud governance, scalable hosting & AI deployment',
        imageUrl: '/src/assets/images/cert_microsoft_azure_1797424094464.jpg',
        credentialUrl: 'https://learn.microsoft.com',
      },
      {
        issuer: 'Google Cloud',
        title: 'Google Cloud Study Jams 2025',
        focus: 'Cloud labs, container workflows & GenAI platform tooling',
        imageUrl: '',
        credentialUrl: 'https://cloud.google.com',
      },
    ],
  },
  {
    id: 'core-cs',
    name: 'Core Computer Science',
    credentials: [
      {
        issuer: 'Princeton University',
        title: 'Computer Science: Algorithms & Theory',
        focus: 'Graph algorithms, complexity analysis & core data structures',
        imageUrl: '/src/assets/images/cert_princeton_algos_1797424094336.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
      {
        issuer: 'University of Michigan',
        title: 'Python Data Structures & Systems Programming',
        focus: 'Core programming foundations, collections & algorithmic problem solving',
        imageUrl: '/src/assets/images/cert_michigan_nlp_1797424095682.jpg',
        credentialUrl: 'https://www.coursera.org',
      },
      {
        issuer: 'ISRO',
        title: 'Space Technology & Computing Foundations',
        focus: 'Scientific computing fundamentals & analytical problem solving',
        imageUrl: '/src/assets/images/cert_isro_iirs_1797424092655.jpg',
        credentialUrl: 'https://www.iirs.gov.in',
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    category: 'Leadership',
    title: 'Hack with Hyderabad – Team Leader',
    metric: '24-Hour Build',
    detail: 'Led a four-member engineering team to design and deliver a working prototype within 24 hours.',
  },
  {
    category: 'Technical Competitions',
    title: 'AlgoUniversity Bootcamp Selection',
    metric: 'Top 15 · 30% Scholarship',
    detail: 'Selected among the Top 15 participants nationwide and awarded a 30% merit scholarship.',
  },
  {
    category: 'Technical Competitions',
    title: 'The Big Code 2026',
    metric: 'Top 50 Qualifier',
    detail: 'National Semifinalist and Top 50 Qualifier across multi-round algorithmic coding challenges.',
  },
  {
    category: 'Competitive Coding',
    title: 'CodeChef 2-Star & LeetCode Knight',
    metric: 'CC 1526 · LC 1860',
    detail: 'Sustained competitive programming performance with a CodeChef 2-star rating (1526) and LeetCode Knight (1860).',
  },
  {
    category: 'Academic Achievements',
    title: 'B.Tech CS (NLP Specialization)',
    metric: '9.76 / 10 CGPA',
    detail: 'Maintaining top academic standing at Koneru Lakshmaiah University, Hyderabad (Expected May 2028).',
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'chest-xray-research',
    title: 'Chest X-Ray AI Research — Explainable Vision-Language Diagnostics',
    shortLabel: 'Chest X-Ray AI',
    track: 'Multimodal Medical Imaging & Explainable AI',
    problemStatement:
      'Conventional chest X-ray classifiers output uncalibrated multi-label probabilities without spatial grounding or clinical narrative justification, hindering radiologist trust during rapid preliminary triage.',
    datasetUsed:
      'NIH ChestX-ray14 (15 output pathology & finding labels; evaluated on a 25,596-image held-out test split).',
    modelsAndMethods: ['ViT-B/16', 'Attention Heatmaps', 'CLIP Similarity', 'BLIP Captioning', 'TF-IDF Retrieval'],
    methodologySummary:
      'Combined Vision Transformer multi-label classification with spatial attention map extraction, CLIP cross-modal alignment, BLIP descriptive captioning, TF-IDF clinical precedent retrieval, and rule-based triage reporting.',
    experimentalResults:
      'Achieved 0.788 mean AUROC across all 15 output labels on the 25,596-image held-out NIH ChestX-ray14 test set, outputting interpretable heatmaps and automated PDF diagnostic summaries.',
    keyMetric: '0.788 Mean AUROC · 25,596 Images',
    keyFindings: [
      '0.788 mean AUROC benchmarked across 15 labels on 25,596 held-out NIH ChestX-ray14 images.',
      'Combines visual attention overlays with rule-based triage and structured PDF diagnostic reporting.',
    ],
    figureOrPaperUrl: '',
    paperPreviewImageUrl: '',
  },
  {
    id: 'healthscope-research',
    title: 'HealthScope Research — Grounded Clinical Triage & Semantic Retrieval',
    shortLabel: 'HealthScope RAG',
    track: 'Applied Healthcare NLP & Retrieval-Augmented Systems',
    problemStatement:
      'Healthcare navigation and preliminary triage assistants risk hallucinating guidance when querying general LLMs without structured clinical context, entity extraction, and deterministic safety boundaries.',
    datasetUsed:
      'Curated clinical guideline corpora, structured symptom-triage taxonomies, and medical reference documents indexed for dense semantic search.',
    modelsAndMethods: ['Sentence-Transformers', 'ChromaDB RAG', 'spaCy & NLTK', 'Rule-Based Guardrails'],
    methodologySummary:
      'Designed an end-to-end semantic retrieval and triage workflow pairing NLP entity extraction and vector embeddings with verifiable clinical source grounding and policy-checked response synthesis.',
    experimentalResults:
      'Improved context-grounded response reliability across multi-turn triage queries while enforcing strict source attribution and structured risk-level routing.',
    keyMetric: 'Grounded RAG + Triage Guardrails',
    keyFindings: [
      'Enforces strict citation grounding over curated clinical guidelines and symptom-triage taxonomies.',
      'Pairs spaCy/NLTK entity extraction with policy-checked response synthesis.',
    ],
    figureOrPaperUrl: '',
    paperPreviewImageUrl: '',
  },
  {
    id: 'agentic-guardrails-study',
    title: 'Agentic Guardrails — Policy-Enforced AI Agent Security Case Study',
    shortLabel: 'Agentic Guardrails',
    track: 'AI Safety & Security Case Study',
    problemStatement:
      'Autonomous AI agents granted tool-calling capabilities risk unauthorized execution, privilege escalation, and unlogged side effects when operating without deterministic runtime guardrails.',
    datasetUsed:
      'Adversarial prompt-injection & privilege-escalation test scenarios evaluated inside a controlled Kali Linux environment.',
    modelsAndMethods: ['5 Safety Policies', 'Least-Privilege Gate', 'Human-in-the-Loop', 'Flask Middleware'],
    methodologySummary:
      'Intercepts proposed agent tool invocations via a policy-enforced Flask proxy evaluating five deterministic safety rules, least-privilege scoping, human approval checkpoints, and structured activity logging.',
    experimentalResults:
      'Blocked unauthorized tool calls at policy boundaries while preserving auditable logs and human approval traceability.',
    keyMetric: '5 Deterministic Security Policies',
    keyFindings: [
      'Intercepts risky agent tool invocations before execution with structured human approval gates.',
      'Validated against adversarial prompt and privilege-escalation edge cases in Kali Linux.',
    ],
    figureOrPaperUrl: '',
    paperPreviewImageUrl: '',
  },
  {
    id: 'taxsmart-rag-study',
    title: 'TaxSmart AI — Retrieval-Augmented Financial Grounding Case Study',
    shortLabel: 'TaxSmart RAG',
    track: 'IBM SkillsBuild · Enterprise RAG Case Study',
    problemStatement:
      'General-purpose LLMs frequently hallucinate tax regulations and deduction rules when queried without verifiable, document-grounded financial context.',
    datasetUsed:
      'Structured financial regulatory handbooks and ingested tax PDFs chunked into ChromaDB embeddings.',
    modelsAndMethods: ['IBM watsonx.ai', 'ChromaDB', 'Sentence-Transformers', 'Flask & React'],
    methodologySummary:
      'Chunks and embeds financial documentation into ChromaDB via Sentence-Transformers, retrieving top-k semantic passages in Flask to ground IBM watsonx.ai responses.',
    experimentalResults:
      'Delivered context-aware, source-grounded answers through a responsive React conversational workspace during the IBM SkillsBuild – AICTE internship.',
    keyMetric: 'Grounded Financial RAG',
    keyFindings: [
      'Semantic chunking and vector retrieval grounded financial queries directly in indexed source documents.',
      'End-to-end production prototype built with Python, Flask, React, ChromaDB, and IBM watsonx.ai.',
    ],
    figureOrPaperUrl: '',
    paperPreviewImageUrl: '',
  },
];
