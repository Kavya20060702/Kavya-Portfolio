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

export const RESUME_URL = '/assets/aistudio/MASTER_RESUME_74728439.pdf';

export const PROFILE = {
  name: 'P. Kavya Sai',
  roleLine: 'SWE | Full-Stack Developer | AI/ML Engineer | NLP Enthusiast ',
  kicker: 'Creative Portfolio',
  dateLabel: 'Class of 2028',
  avatarImage: '/assets/aistudio/kavya_profile_illustration_1797422996677_8a7bc169.jpg',
  phone: '+91-9911436234',
  email: '2420030322cse@gmail.com',
  githubHandle: 'Kavya20060702',
  githubUrl: 'https://github.com/Kavya20060702',
  linkedinHandle: 'P. Kavya Sai',
  linkedinUrl: 'https://www.linkedin.com/in/p-kavya-sai-6951a1367',
  leetcode: '1860 (Knight)',
  leetcodeUrl: 'https://leetcode.com/u/klh2420030322/',
  codechef: '1526 (2-Star)',
  codechefUrl: 'https://www.codechef.com/users/kavyasai_0702',
  contributionGraphEmbedUrl: 'https://ghchart.rshah.org/7456A8/Kavya20060702',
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
    stack: ['Python', 'PyTorch', 'ViT-B/16', 'CLIP', 'BLIP', 'Streamlit'],
    metricLabel: 'NIH ChestX-ray14 (25,596 images)',
    metricValue: '0.788 Mean AUROC',
    summary:
      'A multimodal diagnostic framework integrating vision transformers, Grad-CAM spatial overlays, CLIP/BLIP vision-language models, and NLP retrieval for transparent chest X-ray triage.',
    problemStatement:
      'Automated chest X-ray classifiers often operate as opaque black boxes, giving clinicians probability scores without visual grounding, textual rationale, or structured triage prioritization.',
    solution:
      'Built an explainable multimodal assistant combining a ViT-B/16 multi-label classifier with Grad-CAM heatmaps, marked region contours, CLIP similarity scoring, BLIP automated captioning, TF-IDF clinical report retrieval, rule-based triage, and downloadable PDF reporting.',
    systemArchitecture:
      'Radiograph images pass through a fine-tuned ViT-B/16 backbone for 15-pathology multi-label prediction and spatial attention extraction, while parallel CLIP and BLIP branches align findings to radiology phrasing and retrieve top historical report precedents via TF-IDF before compiling a triaged PDF.',
    contribution:
      'Designed the multimodal pipeline end-to-end in Python and PyTorch, implemented Grad-CAM heatmap and marked-region overlays, BLIP/CLIP integration, rule-based urgent triage logic, PDF export, and benchmarked 0.788 mean AUROC across 15 labels on 25,596 held-out NIH ChestX-ray14 images.',
    bullets: [
      'Side-by-side Original, Grad-CAM Heatmap, and Marked Region diagnostic visualizers with Urgent/Routine triage.',
      'Implemented multi-label classification, CLIP similarity, BLIP captioning, TF-IDF report retrieval, and PDF reporting.',
      'Achieved 0.788 mean AUROC across 15 output labels on a 25,596-image held-out NIH ChestX-ray14 test set.',
    ],
    screenshotUrl: '/assets/aistudio/xray_f44e732b.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/KLH-CSE-2026-2027-2420030322-Explainable-Vision-Language-Diagnostic-Assistant-for-Chest-Radiographs.git',
    liveUrl: '',
    architectureNodes: ['ViT-B/16 Encoder', 'Grad-CAM Heatmaps', 'CLIP + BLIP', 'Triage & PDF Report'],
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
      'An AI-powered financial assistance portal built with IBM watsonx.ai, Granite, and Watson NLU to deliver grounded, bilingual answers over Indian tax laws and deductions.',
    problemStatement:
      'General-purpose LLMs frequently hallucinate tax regulations and deduction rules when queried without verifiable, document-grounded financial context.',
    solution:
      'Engineered a full-stack Retrieval-Augmented Generation (RAG) web portal pairing an AI Tax Assistant chat, Toolkit, Form Vault, and Doc Checker backed by ChromaDB, Sentence-Transformers, IBM Watson NLU, and IBM watsonx.ai.',
    systemArchitecture:
      'Uploaded tax documents are stored, chunked, and embedded via Sentence-Transformers into ChromaDB; user questions from the React UI trigger top-k semantic retrieval in Flask, injecting verified Section 80C and statutory rules into IBM Granite prompts.',
    contribution:
      'Built the document ingestion workflow, configured ChromaDB semantic vector search, wired Flask REST endpoints to IBM watsonx.ai & Watson NLU, and designed the bilingual React portal during the IBM SkillsBuild – AICTE internship.',
    bullets: [
      'Built an AI-powered financial assistance application using RAG to provide context-grounded Section 80C and deduction guidance.',
      'Integrated Form Vault, Doc Checker, and semantic retrieval using ChromaDB, sentence-transformers, and IBM watsonx.ai.',
    ],
    screenshotUrl: '/assets/aistudio/tax_smart_bf5f6304.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/TaxSmart-AI.git',
    liveUrl: 'https://tax-smart-ai.vercel.app/',
    architectureNodes: ['Document Vault', 'Sentence-Transformers', 'ChromaDB Vector Store', 'IBM watsonx.ai'],
  },
  {
    id: 'healthscope-ai',
    title: 'HealthScope AI — Visual Clinical Biomarker Insights',
    shortTitle: 'HealthScope AI',
    category: 'RAG & Full-Stack',
    subtitle: 'Interactive Biomarker Analytics & Grounded Clinical Guidance',
    stack: ['Python', 'Streamlit', 'RAG', 'ChromaDB', 'NLP', 'Data Visualization'],
    metricLabel: 'Clinical Analytics',
    metricValue: 'Multi-Metric Reference Gauges',
    summary:
      'A clinical health insights dashboard translating patient vitals and lab biomarkers into interactive reference-range gauges, BMI breakdowns, and grounded guidance.',
    problemStatement:
      'Patients often struggle to interpret raw lab values like blood glucose, blood pressure, and BMI relative to healthy clinical thresholds without visual context.',
    solution:
      'Created an interactive biomarker inspection platform plotting patient metrics against clinical reference bands alongside grounded NLP symptom-triage explanations.',
    systemArchitecture:
      'Structured patient lab inputs are normalized against clinical reference ranges to render live range gauges, donut categories, and normalized comparison bars while querying curated medical guidelines via semantic RAG.',
    contribution:
      'Designed the biomarker comparison charts, reference-range alert classification (Within Reference / Above Typical Range), and grounded clinical insight pipeline.',
    bullets: [
      'Visualizes glucose, blood pressure, BMI, and age against clinical reference bands using interactive charts.',
      'Pairs visual health insights with retrieval-grounded clinical triage explanations and safety guardrails.',
    ],
    screenshotUrl: '/assets/aistudio/healthscope_47aa0e74.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/DS_S7_T3_2420030322_HealthScope-A-Full-Lifecycle-Public-Health-Analytics-Risk-Dashboard.git',
    liveUrl: '',
    architectureNodes: ['Biomarker Parser', 'Reference Thresholds', 'Visual Health Charts', 'Grounded RAG Notes'],
  },
  {
    id: 'universal-ai-translator',
    title: 'Universal AI Translator — Multimodal Sentiment-Aware Translation',
    shortTitle: 'Universal AI Translator',
    category: 'AI & Multimodal',
    subtitle: 'Text, Voice, OCR Image & Document Translation with Tone Control',
    stack: ['React', 'TypeScript', 'Google Gemini', 'OCR', 'Web Speech API'],
    metricLabel: 'Modalities',
    metricValue: '4 Input Modes · 5 Tone Styles',
    summary:
      'A multimodal translation workspace supporting Text, Voice dialogue, OCR Image scanning, and Documents with sentiment-aware tone presets.',
    problemStatement:
      'Conventional machine translators produce stiff word-for-word output that misses conversational warmth, professional diplomacy, or visual text embedded inside images.',
    solution:
      'Built a unified translation studio combining four input channels (Text, Voice, OCR Image, Documents), dual vocal playback (System Voice & Gemini Vocal), and five selectable sentiment tone styles.',
    systemArchitecture:
      'Inputs from typing, speech recognition, image OCR, or uploaded documents route to language-detection and tone-conditioned LLM translation before dual speech synthesis.',
    contribution:
      'Architected the multi-tab modal interface, sentiment tone selector (Direct, Professional, Casual, Witty, Empathetic), OCR scan pipeline, and Gemini Vocal integration.',
    bullets: [
      'Supports Text, Voice dialogue, OCR Image scanning, and full Document uploads in a single interface.',
      'Features 5 sentiment-aware tone presets and toggleable System Voice / Gemini Vocal audio output.',
    ],
    screenshotUrl: '/assets/aistudio/translator_8d91d21c.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/AI-Translator.git',
    liveUrl: 'https://translator-brown-nine.vercel.app/',
    architectureNodes: ['4-Mode Input', 'Language Detection', 'Tone Conditioning', 'Gemini Vocal TTS'],
  },
  {
    id: 'parseviz-studio',
    title: 'ParseViz — LL(1) Grammar & Compiler Visualization Studio',
    shortTitle: 'ParseViz LL(1) Studio',
    category: 'RAG & Full-Stack',
    subtitle: 'Interactive Context-Free Grammar Transformation & Parse Tree Debugger',
    stack: ['TypeScript', 'React', 'Compiler Design', 'LL(1) Parsing', 'AST Visualization'],
    metricLabel: 'Pipeline Stages',
    metricValue: '6 Interactive Compiler Tabs',
    summary:
      'An interactive compiler-design studio that eliminates left recursion, applies left factoring, computes FIRST/FOLLOW sets, builds LL(1) tables, and traces parse trees step by step.',
    problemStatement:
      'Learning and debugging LL(1) top-down parsing algorithms from static textbook tables makes grammar conflicts, left recursion elimination, and step-by-step stack traces hard to visualize.',
    solution:
      'Engineered an educational compiler workbench with real-time CFG grammar transformation derivations, FIRST/FOLLOW calculators, LL(1) parsing tables, input trace logs, parse trees, and practice mode.',
    systemArchitecture:
      'User-edited Context-Free Grammars flow through Paull’s left-recursion elimination and left-factoring passes, producing a deterministic LL(1) transition table that drives interactive token-stack simulation and SVG parse tree rendering.',
    contribution:
      'Implemented the CFG transformation engine, automated step-by-step derivation explanations, quick-test validation chips, and 6-tab interactive visualizer.',
    bullets: [
      'Automates immediate & indirect left-recursion elimination (Paull’s algorithm) and left factoring with live proofs.',
      'Provides FIRST/FOLLOW computation, LL(1) table generation, parsing stack trace, parse tree rendering, and practice tests.',
    ],
    screenshotUrl: '/assets/aistudio/parseviz_03498586.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/sphoorthy282007/ParseViz-Interactive-Parse-Tree-Generator.git',
    liveUrl: 'https://parseviz.onrender.com/',
    architectureNodes: ['CFG Parser', 'Left-Recursion Pass', 'FIRST/FOLLOW & Table', 'Trace & Parse Tree'],
  },
  {
    id: 'smart-item-recovery',
    title: 'Smart Item Recovery Portal (KLH Lost & Found)',
    shortTitle: 'Smart Item Recovery Portal',
    category: 'RAG & Full-Stack',
    subtitle: 'Microservices Lost-and-Found Semantic & Image Matching Platform',
    stack: ['Java', 'Spring Boot', 'Microservices', 'TF-IDF', 'MySQL', 'MongoDB'],
    metricLabel: 'Matching Engine',
    metricValue: 'TF-IDF + Image AI Match',
    summary:
      'A campus lost-and-found portal powered by independent Spring Boot microservices, floor/type filtering, visual search, chat, and TF-IDF semantic similarity matching.',
    problemStatement:
      'Campus lost-and-found boards rely on manual keyword browsing, causing misplaced items with differently phrased descriptions to go unmatched.',
    solution:
      'Architected a decoupled Spring Boot microservices platform pairing polyglot persistence (MySQL + MongoDB) with TF-IDF cosine similarity ranking, visual image/camera search, real-time owner chat, and campus helpdesk support.',
    systemArchitecture:
      'Independent Spring Boot services isolate user/item registry (MySQL) and descriptive metadata (MongoDB), feeding an NLP & visual matching service that scores candidate lost/found pairs automatically.',
    contribution:
      'Designed the independent microservice boundaries, modeled MySQL and MongoDB schemas, built the TF-IDF cosine matcher, and crafted the campus lost-and-found dashboard.',
    bullets: [
      'Designed a lost-and-found platform supporting independent Spring Boot microservices, floor filtering, and in-app chat.',
      'Implemented TF-IDF cosine similarity and AI Match scoring alongside Search-by-Image and Camera capture.',
    ],
    screenshotUrl: '/assets/aistudio/smart_bd3ca4a9.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/DamaPoojitha/KLH-CSE-SOA-26-27-S9-T08--Smart-Item-Recovery-Ai-Driven-Matching-Management-System.git',
    liveUrl: '',
    architectureNodes: ['Spring Boot Services', 'MySQL + MongoDB', 'TF-IDF + Image Match', 'Chat & Admin'],
  },
  {
    id: 'safe-haven',
    title: 'Safe Haven — Voice-First Empathy & Wellness Sanctuary',
    shortTitle: 'Safe Haven Sanctuary',
    category: 'AI & Multimodal',
    subtitle: 'Conversational AI Companion, Wellness Tools & Crisis Support Hub',
    stack: ['React.js', 'Node.js', 'Tailwind CSS', 'LLMs', 'Speech API'],
    metricLabel: 'Care Modules',
    metricValue: '4 Integrated Support Hubs',
    summary:
      'A full-stack student mental wellness platform featuring AI companions, voice interactions, React Context API state management, and digital wellness support tools.',
    problemStatement:
      'Students experiencing academic stress and backlog overwhelm often lack an accessible, judgment-free companion that combines gentle encouragement with actionable crisis resources.',
    solution:
      'Built an interactive voice-and-chat sanctuary in React.js, Node.js, and Tailwind CSS with four dedicated modes: Companion Hub, Wellness Tools, Crisis Support, and Self-Care Space.',
    systemArchitecture:
      'React Context API coordinates shared companion state while browser SpeechRecognition flows into Node.js LLM endpoints, rendering animated companion reactions, voice playback, and crisis circle alerts.',
    contribution:
      'Engineered the full-stack platform with React Context API shared state, resolved speech-recognition stale closures and multiple-instance bugs, and designed all four wellness support hubs.',
    bullets: [
      'Built a full-stack student wellness platform featuring AI companions, voice interactions, and digital wellness support tools.',
      'Used React Context API for shared application state and debugged speech-recognition issues involving stale closures and multiple instances.',
    ],
    screenshotUrl: '/assets/aistudio/safe_haven_b95bcebb.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/safe-haven.git',
    liveUrl: 'https://safehavenkavya.vercel.app/',
    architectureNodes: ['Voice Capture', 'Empathy Prompting', 'Sprout Companion UI', 'Crisis Escalation'],
  },
  {
    id: 'agentic-guardrail-engine',
    title: 'Agentic Guardrail Engine',
    shortTitle: 'Agentic Guardrail Engine',
    category: 'Systems & Security',
    subtitle: 'Policy-Enforced AI Agent Security Framework',
    stack: ['Python', 'Flask', 'AI Security', 'Kali Linux', 'Policy Engine'],
    metricLabel: 'Safety Controls',
    metricValue: '5 Core Security Policies',
    summary:
      'A dedicated security middleware for autonomous AI agents enforcing least-privilege access, deterministic policy checks (BLOCKED / HUMAN_APPROVAL_REQUIRED / ALLOWED), and activity logging.',
    problemStatement:
      'Autonomous AI agents granted tool-calling capabilities risk unauthorized execution, privilege escalation, and unlogged side effects when operating without deterministic guardrails.',
    solution:
      'Created a policy-enforced AI security middleware in Python and Flask (`guardrail.py`) with five predefined safety policies, least-privilege tool scoping, human approval checkpoints, and structured activity logging.',
    systemArchitecture:
      'Every proposed agent tool invocation is intercepted by the Flask guardrail proxy on port 5050, evaluated against blocked_actions and approval_required rule sets, routed to human approval for high-risk actions, and recorded in an audit log.',
    contribution:
      'Defined the five security policy rules, engineered the Flask interception server, implemented human-in-the-loop approval gates and logging, and validated adversarial edge cases inside Kali Linux.',
    bullets: [
      'Intercepts JSON tool actions and returns deterministic BLOCKED, HUMAN_APPROVAL_REQUIRED, or ALLOWED verdicts.',
      'Implements five predefined policies, least-privilege access controls, and adversarial testing in Kali Linux.',
    ],
    screenshotUrl: '/assets/aistudio/agentic_6d5ebf80.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/CN-PROJECT-Agentic-Guardrail-Engine.git',
    liveUrl: '',
    architectureNodes: ['Flask Proxy :5050', '5 Policy Rules', 'Human Approval Gate', 'Audit Logger'],
  },
  {
    id: 'smart-os-monitor',
    title: 'SmartOS Monitor — Real-Time Systems & Scheduler Telemetry',
    shortTitle: 'SmartOS Monitor',
    category: 'Systems & Security',
    subtitle: 'Live OS Kernel, Per-Core CPU, Memory, Disk & Network Profiler',
    stack: ['Python', 'Systems Programming', 'Telemetry UI', 'OS Scheduling', 'WebSockets'],
    metricLabel: 'Observability',
    metricValue: '12-Core Live Telemetry',
    summary:
      'A high-density operating-system observability console streaming live aggregate & per-core CPU utilization waveforms, RAM pressure, disk usage, process affinity, and network connections.',
    problemStatement:
      'Debugging OS scheduling bottlenecks and sudden memory spikes requires correlating per-core utilization, active processes, and network I/O in real time rather than polling static snapshots.',
    solution:
      'Built a real-time multi-view system monitor featuring Dashboard, Processes, Network, CPU Scheduler, and History tabs alongside 30-reading live time-series graphs and per-core utilization tiles.',
    systemArchitecture:
      'Low-overhead OS telemetry collectors sample hardware counters, per-core affinity loads, RAM buffers, disk partitions, and active sockets, streaming sliding-window metrics to dark-mode time-series charts.',
    contribution:
      'Architected the real-time metric sampler, 5-tab kernel profiling navigation, live rolling SVG/canvas charts, and per-core affinity heat indicators.',
    bullets: [
      'Tracks live CPU utilization, RAM pressure, disk storage, active network connections, and 12 individual logical cores.',
      'Includes dedicated views for Process Inspection, Network I/O, CPU Scheduler tuning, and metric History.',
    ],
    screenshotUrl: '/assets/aistudio/smart_os_6398f6e4.png',
    demoVideoUrl: '',
    githubUrl: 'https://github.com/Kavya20060702/System-Resource-and-Process-Manager.git',
    liveUrl: 'https://osdbmscn.vercel.app/',
    architectureNodes: ['Kernel Sampler', 'Ring-Buffer Stream', 'Time-Series Charts', 'Per-Core Scheduler'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    section: 'Technical Skills',
    items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'],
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
    title: 'Development & Tools',
    section: 'Technical Skills',
    items: [
      'React.js',
      'Tailwind CSS',
      'Spring Boot',
      'Spring Cloud',
      'Flask',
      'Node.js',
      'REST APIs',
      'Microservices',
      'Streamlit',
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'Eclipse',
      'IBM watsonx.ai',
    ],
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
        issuer: 'Microsoft',
        title: 'Microsoft Certified: Azure AI Fundamentals',
        focus: 'Credential ID 38BF7825ECAB89AE · Cert #851E6C-735Y1D · May 2026',
        imageUrl: '/assets/aistudio/Azure_AI_Fundamentals_page-0001_039d4793.jpg',
        credentialUrl: 'https://learn.microsoft.com/en-us/users/pkavyasai-9091/credentials/certification/azure-ai-fundamentals',
      },
      {
        issuer: 'ISRO (IIRS, Dehradun)',
        title: 'Geodata Processing using Python and Machine Learning',
        focus: '100% attendance · Enrolment #20261762927481 · Python & ML geodata workflows (Feb 2026)',
        imageUrl: '/assets/aistudio/ISRO_Python_2793caa2.jpg',
        credentialUrl: 'https://certificate.iirs.gov.in',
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
        focus: 'Validation #469465fff7cc45afb87a5000d31da5d0 · Valid Jan 2026 – Jan 2029',
        imageUrl: '/assets/aistudio/AWS_Certified_Cloud_Practitioner_certificate_page-0001_03f07ae2.jpg',
        credentialUrl: 'https://aws.amazon.com/verification',
      },
      {
        issuer: 'Duke University (Coursera)',
        title: 'Virtualization, Docker, and Kubernetes for Data Engineering',
        focus: 'Containerized pipelines, Docker & Kubernetes orchestration · Dec 2025',
        imageUrl: '/assets/aistudio/Duke_Certificate_f3c18922.jpg',
        credentialUrl: 'https://coursera.org/verify/PDIWEYK76JEO',
      },
      {
        issuer: 'Google Developer Groups (KLHB)',
        title: 'Cloud Study Jams — Google Cloud & Arcade',
        focus: 'Completed all designated Google Cloud Skills Boost labs & Arcade Game',
        imageUrl: '/assets/aistudio/12_P_Kavya_Sai_Google_Developers_Group_page-0001_d26a3242.jpg',
        credentialUrl: 'https://cloud.google.com/learn',
      },
    ],
  },
  {
    id: 'fullstack-backend',
    name: 'Full-Stack & Backend Development',
    credentials: [
      {
        issuer: 'Packt (Coursera Specialization)',
        title: 'Master Microservices with Spring Boot and Spring Cloud',
        focus: '3-course specialization: REST APIs, Spring Cloud, Docker, JPA & testing (Nov 2026)',
        imageUrl: '/assets/aistudio/packt_page-0001_660a2b25.jpg',
        credentialUrl: 'https://coursera.org/verify/specialization/IC32W9VWMX4L',
      },
    ],
  },
  {
    id: 'core-cs',
    name: 'Core Computer Science',
    credentials: [
      {
        issuer: 'University of Michigan (Coursera)',
        title: 'Python Data Structures',
        focus: 'Core Python collections, file parsing & algorithmic problem solving · Dec 2025',
        imageUrl: '/assets/aistudio/Michigan_5325a67e.jpg',
        credentialUrl: 'https://coursera.org/verify/S5O89DSHMOM3',
      },
      {
        issuer: 'ISRO (IIRS, Dehradun)',
        title: 'Basics of Remote Sensing, GIS & Global Navigation Satellite System',
        focus: '51-hour course · Enrolment #20251642841846 · Spatial GIS & GNSS fundamentals',
        imageUrl: '/assets/aistudio/ISRO_Remote_sensing_9567c3a6.jpg',
        credentialUrl: 'https://certificate.iirs.gov.in',
      },
    ],
  },
  {
    id: 'nlp-lang',
    name: 'NLP & Language Technologies',
    credentials: [
      {
        issuer: 'University of Michigan (Coursera)',
        title: 'Python Data Structures & Computational Text Foundations',
        focus: 'Verified Coursera track supporting NLP tokenization, parsing & corpus workflows',
        imageUrl: '/assets/aistudio/Michigan_5325a67e.jpg',
        credentialUrl: 'https://coursera.org/verify/S5O89DSHMOM3',
      },
    ],
  },
  {
    id: 'swe',
    name: 'Software Engineering',
    credentials: [
      {
        issuer: 'Packt (Coursera Specialization)',
        title: 'Spring Boot Microservices, JPA Testing & Deployment',
        focus: 'Verified specialization covering resilient service architecture & automated testing',
        imageUrl: '/assets/aistudio/packt_page-0001_660a2b25.jpg',
        credentialUrl: 'https://coursera.org/verify/specialization/IC32W9VWMX4L',
      },
      {
        issuer: 'Princeton University',
        title: 'Algorithms, Data Structures & Software Design',
        focus: 'Algorithmic efficiency, modular abstractions & clean software engineering',
        imageUrl: '',
        credentialUrl: '',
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
    title:
      'From Image to Insight: An Explainable Multimodal Vision-Language Framework for Chest Radiograph Analysis and Triage in Low-Resource Healthcare',
    shortLabel: 'Chest X-Ray Multimodal VLM',
    track: 'IEEE Paper · Multimodal Medical Imaging & Explainable AI',
    problemStatement:
      'Chest radiography in low-resource clinics often lacks timely specialist interpretation, while standalone classifiers provide opaque probability scores without visual grounding, clinical text verification, or structured triage prioritization.',
    datasetUsed:
      'NIH ChestX-ray14 (112,120 radiographs across 15 labels; 25,596 held-out test images) and Indiana University Chest X-Ray / NLM OpenI radiology report corpus for TF-IDF retrieval.',
    modelsAndMethods: [
      'ViT-B/16',
      'Patch Attention Maps',
      'Zero-Shot CLIP',
      'BLIP v1',
      'TF-IDF Retrieval (OpenI)',
      'Rule-Based Triage',
    ],
    methodologySummary:
      'Orchestrates a ViT-B/16 primary multi-label classifier with CLS-token patch attention visualization, zero-shot CLIP semantic cross-verification, BLIP v1 supplementary captions, TF-IDF retrieval over OpenI radiology reports, and deterministic 4-level triage (Routine, Soon, Urgent, Immediate) designed for CPU-oriented offline support.',
    experimentalResults:
      'Benchmarked on 25,596 held-out ChestX-ray14 radiographs covering 15 conditions: achieved 0.788 mean AUROC, 0.866 macro accuracy, 0.295 macro precision, 0.392 macro recall, and 0.327 macro F1-score (Effusion F1 0.508; Infiltration recall 0.739).',
    keyMetric: '0.788 Mean AUROC · 15-Page Paper',
    keyFindings: [
      'Evaluated on 25,596 held-out NIH ChestX-ray14 radiographs with 0.788 mean AUROC and 0.327 macro F1-score across 15 conditions.',
      'Pairs ViT patch-attention overlays, zero-shot CLIP cross-checks, BLIP v1 captions, and OpenI TF-IDF report retrieval in a clinician-in-the-loop workflow.',
    ],
    figureOrPaperUrl: '/assets/aistudio/Xray_05564c59.pdf',
    paperPreviewImageUrl: '',
  },
  {
    id: 'smart-item-recovery-research',
    title:
      'Smart Item Recovery Portal: An AI-Driven Smart Matching Management System Using Service-Oriented and Microservices Architecture',
    shortLabel: 'Smart Item Recovery SOA',
    track: 'IEEE Paper · Service-Oriented Architecture & NLP Matching',
    problemStatement:
      'Traditional campus lost-and-found processes across desks, spreadsheets, and chats fail to match reports phrased with different wording and lack role-based access control over user and item records.',
    datasetUsed:
      'Structured evaluation protocol defined for labeled lost/found report pairs (Precision@k, Recall@k, F1, MRR, and P95 latency), paired with a seed=42 synthetic 200-query × 500-item in-process latency check.',
    modelsAndMethods: [
      'Spring Boot',
      'Spring Cloud API Gateway',
      'Eureka Discovery',
      'Spring Security + JWT',
      'TF-IDF & Cosine Similarity',
    ],
    methodologySummary:
      'Separates User Service, Item Service, AI Matching Service, and Notification Service behind Spring Cloud API Gateway and Eureka Service Discovery, securing endpoints via Spring Security + JWT and ranking candidate lost/found descriptions using TF-IDF cosine similarity.',
    experimentalResults:
      'Defines independent microservice boundaries and an auditable retrieval evaluation protocol; synthetic in-process benchmarking (200 queries × 500 items) recorded 0.488 ms median latency and 0.792 ms 95th-percentile latency while labeled-pair testing remains planned.',
    keyMetric: 'SOA Microservices + TF-IDF · 7-Page Paper',
    keyFindings: [
      'Decouples authentication, report storage, TF-IDF cosine ranking, and notifications with service-boundary JWT authorization.',
      'Establishes reproducible Precision@k, Recall@k, MRR, and latency evaluation alongside sub-millisecond synthetic vector matching.',
    ],
    figureOrPaperUrl: '/assets/aistudio/soa_research_paper_7cd86497.pdf',
    paperPreviewImageUrl: '',
  },
  {
    id: 'healthscope-research',
    title:
      'HealthScope: A Full-Lifecycle Public Health Analytics and Risk Prediction Dashboard Using Indian Demographic and Health Survey Data',
    shortLabel: 'HealthScope Public Health',
    track: 'IEEE Paper · Data Science (24AD3107) · Public Health Analytics',
    problemStatement:
      'Raw healthcare survey datasets contain interacting demographic, clinical, and lifestyle variables (age, glucose, blood pressure, BMI, cholesterol) that are difficult to interpret manually at both population and individual risk levels.',
    datasetUsed:
      'Indian Demographic and Health Survey dataset covering demographic, clinical, and lifestyle indicators for diabetes risk-factor exploration and comparative supervised modeling.',
    modelsAndMethods: [
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'Python & scikit-learn',
      'Pandas & NumPy',
      'Streamlit',
    ],
    methodologySummary:
      'Unifies leakage-safe preprocessing, exploratory data analysis (distributions, correlation heatmaps, grouped comparisons), feature engineering, comparative evaluation of Logistic Regression, Decision Tree, and Random Forest, and individual risk estimation inside one Streamlit dashboard.',
    experimentalResults:
      'Establishes the end-to-end analytical system architecture and common held-out evaluation protocol comparing Logistic Regression, Decision Tree, and Random Forest via Accuracy, Precision, Recall, F1-score, and Confusion Matrix.',
    keyMetric: 'Full-Lifecycle EDA + ML · 4-Page Paper',
    keyFindings: [
      'Combines population-level EDA analytics, risk-factor charts, model comparison, and interactive individual prediction in Streamlit.',
      'Enforces leakage-aware preprocessing fitted solely on training splits alongside false-negative-sensitive evaluation metrics.',
    ],
    figureOrPaperUrl: '/assets/aistudio/DS_RESEARCH_PAPER_6a74f823.pdf',
    paperPreviewImageUrl: '',
  },
];
