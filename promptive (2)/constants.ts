import { Prompt, Category } from './types';

export const CATEGORIES: Category[] = [
  'Software Development',
  'System Design',
  'DevOps & Cloud',
  'AI & Machine Learning',
  'AI Agents & Automation',
  'Data Science',
  'Startup & Product',
  'Resume & Career',
  'Marketing & SEO',
  'Content Writing',
  'Research & Analysis',
  'Academic & Exam Prep',
  'Business Communication'
];

export const SUBCATEGORIES: Record<Category, string[]> = {
  'Software Development': ['React', 'TypeScript', 'Python', 'Clean Code', 'Debugging', 'Testing'],
  'System Design': ['Architecture', 'Database', 'API Design', 'Scalability', 'Security'],
  'DevOps & Cloud': ['Docker/K8s', 'AWS/Azure', 'CI/CD', 'IaC', 'Monitoring'],
  'AI & Machine Learning': ['LLM Prompting', 'RAG', 'Fine-tuning', 'Evaluation', 'Concepts'],
  'AI Agents & Automation': ['Workflows', 'Tool Definitions', 'Personas', 'Orchestration'],
  'Data Science': ['EDA', 'SQL', 'Visualization', 'Statistics', 'Cleaning'],
  'Startup & Product': ['Strategy', 'User Research', 'PRD/Specs', 'Growth', 'Frameworks'],
  'Resume & Career': ['Resume Polish', 'Cover Letters', 'Interview Prep', 'LinkedIn'],
  'Marketing & SEO': ['Copywriting', 'SEO Strategy', 'Social Media', 'Email Campaigns'],
  'Content Writing': ['Editing', 'Ideation', 'Tone Shift', 'Storytelling'],
  'Research & Analysis': ['Summarization', 'Synthesis', 'Critique', 'Methodology'],
  'Academic & Exam Prep': ['Study Planning', 'Concept Explanation', 'Flashcards', 'Writing'],
  'Business Communication': ['Cold Outreach', 'Internal Comms', 'Negotiation', 'Meetings']
};

export const INITIAL_PROMPTS: Prompt[] = [
  // --- Software Development ---
  {
    id: 'dev-1',
    title: 'Clean Code Refactoring',
    description: 'Refactors code to adhere to SOLID principles and modern standards.',
    content: 'Review the following code. Refactor it to adhere to Clean Code principles, focusing on readability, modularity, and error handling. Explain your changes.\n\nCode:\n[Insert Code]',
    category: 'Software Development',
    subcategory: 'Clean Code',
    tags: ['Refactoring', 'Best Practices', 'Code Quality'],
    createdAt: Date.now(),
    usageCount: 12,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'dev-2',
    title: 'Unit Test Generator',
    description: 'Generates comprehensive unit tests for a specific function.',
    content: 'Write comprehensive unit tests for the following function using [Framework, e.g., Jest/PyTest]. Include edge cases, happy paths, and error handling scenarios.\n\nFunction:\n[Insert Function]',
    category: 'Software Development',
    subcategory: 'Testing',
    tags: ['Testing', 'QA', 'Automation'],
    createdAt: Date.now(),
    usageCount: 8,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'dev-3',
    title: 'React Component Architect',
    description: 'Scaffolds a React component with types and styling.',
    content: 'Create a production-ready React functional component named [Name]. \nRequirements:\n1. Use TypeScript interfaces for props.\n2. Use Tailwind CSS for styling.\n3. Implement proper loading and error states.\n4. Ensure accessibility (ARIA attributes).',
    category: 'Software Development',
    subcategory: 'React',
    tags: ['Frontend', 'React', 'Tailwind'],
    createdAt: Date.now(),
    usageCount: 15,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },

  // --- System Design ---
  {
    id: 'sys-1',
    title: 'API Design Specification',
    description: 'Drafts a RESTful or GraphQL API schema for a feature.',
    content: 'Design a [REST/GraphQL] API for [Feature Name]. Define the endpoints (or queries/mutations), request parameters, response structures, and HTTP status codes. Include error handling strategies.',
    category: 'System Design',
    subcategory: 'API Design',
    tags: ['Backend', 'API', 'Docs'],
    createdAt: Date.now(),
    usageCount: 5,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'sys-2',
    title: 'Database Schema Designer',
    description: 'Proposes a normalized database schema for a specific domain.',
    content: 'Design a relational database schema for a [System Type, e.g., E-commerce App]. List the tables, columns, data types, primary keys, and foreign key relationships. Explain choices regarding normalization vs. performance.',
    category: 'System Design',
    subcategory: 'Database',
    tags: ['SQL', 'Schema', 'Data Modeling'],
    createdAt: Date.now(),
    usageCount: 7,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- DevOps & Cloud ---
  {
    id: 'ops-1',
    title: 'Dockerfile Optimizer',
    description: 'Optimizes a Dockerfile for image size and security.',
    content: 'Optimize the following Dockerfile for a [Language] application. Focus on: \n1. Reducing image size (multi-stage builds).\n2. Security best practices (non-root user).\n3. Caching efficiency.\n\nDockerfile:\n[Insert Dockerfile]',
    category: 'DevOps & Cloud',
    subcategory: 'Docker/K8s',
    tags: ['Containerization', 'Security', 'Performance'],
    createdAt: Date.now(),
    usageCount: 4,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'ops-2',
    title: 'CI/CD Pipeline Generator',
    description: 'Creates a GitHub Actions workflow for testing and deployment.',
    content: 'Create a GitHub Actions workflow file that: \n1. Triggers on push to main.\n2. Runs unit tests.\n3. Builds a Docker image.\n4. Pushes the image to a registry (mocked credentials).',
    category: 'DevOps & Cloud',
    subcategory: 'CI/CD',
    tags: ['Automation', 'GitHub Actions', 'Pipeline'],
    createdAt: Date.now(),
    usageCount: 6,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- AI & Machine Learning ---
  {
    id: 'ai-1',
    title: 'RAG System Architecture',
    description: 'Explains how to set up a Retrieval-Augmented Generation system.',
    content: 'Explain the architecture for a RAG (Retrieval-Augmented Generation) system using vector databases and an LLM. Detail the ingestion pipeline, chunking strategies, embedding generation, and retrieval process.',
    category: 'AI & Machine Learning',
    subcategory: 'RAG',
    tags: ['Architecture', 'Vector DB', 'LLM'],
    createdAt: Date.now(),
    usageCount: 20,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'ai-2',
    title: 'Prompt Engineering Framework',
    description: 'Uses the CO-STAR method to refine a prompt.',
    content: 'Rewrite the following prompt using the CO-STAR framework (Context, Objective, Style, Tone, Audience, Response). \n\nOriginal Prompt:\n[Insert Prompt]',
    category: 'AI & Machine Learning',
    subcategory: 'LLM Prompting',
    tags: ['Optimization', 'Framework', 'Meta-Prompting'],
    createdAt: Date.now(),
    usageCount: 25,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },

  // --- AI Agents & Automation ---
  {
    id: 'agent-1',
    title: 'Agent Persona Definition',
    description: 'Defines a robust system instruction for an AI agent.',
    content: 'Define a system instruction for an AI Agent acting as a [Role, e.g., Senior Python Reviewer]. Include:\n1. Core purpose.\n2. Tone and style guidelines.\n3. Specific constraints (what NOT to do).\n4. Interaction protocols.',
    category: 'AI Agents & Automation',
    subcategory: 'Personas',
    tags: ['System Prompt', 'Roleplay', 'Configuration'],
    createdAt: Date.now(),
    usageCount: 9,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'agent-2',
    title: 'Multi-Agent Workflow Design',
    description: 'Outlines a workflow between multiple specialized AI agents.',
    content: 'Design a multi-agent workflow for [Task, e.g., Writing a Technical Blog Post]. Define the agents (e.g., Researcher, Writer, Editor), their specific tools, and the handoff logic between them.',
    category: 'AI Agents & Automation',
    subcategory: 'Workflows',
    tags: ['Orchestration', 'Planning', 'Automation'],
    createdAt: Date.now(),
    usageCount: 0,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- Data Science ---
  {
    id: 'ds-1',
    title: 'Pandas EDA Script',
    description: 'Generates a Python script for Exploratory Data Analysis.',
    content: 'Write a Python script using Pandas and Seaborn to perform Exploratory Data Analysis (EDA) on a dataset. Include: \n1. Missing value analysis.\n2. Distribution plots for numerical columns.\n3. Correlation heatmap.\n4. Outlier detection.',
    category: 'Data Science',
    subcategory: 'EDA',
    tags: ['Python', 'Analysis', 'Visualization'],
    createdAt: Date.now(),
    usageCount: 11,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'ds-2',
    title: 'Complex SQL Query Builder',
    description: 'Helps construct advanced SQL queries with window functions.',
    content: 'Write a SQL query to [Goal]. Use window functions (e.g., RANK, LEAD/LAG) or CTEs where appropriate to ensure performance and readability.',
    category: 'Data Science',
    subcategory: 'SQL',
    tags: ['Database', 'Reporting', 'Analytics'],
    createdAt: Date.now(),
    usageCount: 3,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- Startup & Product ---
  {
    id: 'prod-1',
    title: 'Feature PRD Generator',
    description: 'Drafts a Product Requirements Document for a new feature.',
    content: 'Write a Product Requirements Document (PRD) for [Feature Name]. Sections to include:\n1. Problem Statement\n2. User Stories\n3. Functional Requirements\n4. Success Metrics (KPIs)\n5. Risks & Mitigation',
    category: 'Startup & Product',
    subcategory: 'PRD/Specs',
    tags: ['Product Management', 'Docs', 'Planning'],
    createdAt: Date.now(),
    usageCount: 14,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'prod-2',
    title: 'Value Proposition Canvas',
    description: 'Generates a value prop canvas for a product idea.',
    content: 'Create a Value Proposition Canvas for [Product Idea]. List the Customer Profile (Jobs, Pains, Gains) and the Value Map (Products/Services, Pain Relievers, Gain Creators).',
    category: 'Startup & Product',
    subcategory: 'Strategy',
    tags: ['Business Model', 'Strategy', 'Ideation'],
    createdAt: Date.now(),
    usageCount: 6,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'prod-3',
    title: 'SWOT Analysis Generator',
    description: 'Creates a strategic SWOT analysis for business planning.',
    content: 'Conduct a detailed SWOT Analysis for [Company/Product Name] operating in the [Industry] market. \nStructure:\n1. Strengths (Internal)\n2. Weaknesses (Internal)\n3. Opportunities (External)\n4. Threats (External)\nFor each point, provide a brief strategic implication.',
    category: 'Startup & Product',
    subcategory: 'Strategy',
    tags: ['Strategy', 'Analysis', 'Business'],
    createdAt: Date.now(),
    usageCount: 0,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'prod-4',
    title: 'Startup Idea Validator',
    description: 'Critically assesses a business idea for flaws and viability.',
    content: 'Act as a brutally honest Venture Capitalist. I will pitch you a startup idea. Your goal is to tear it apart to find flaws in the business model, market size, or go-to-market strategy. \n\nIdea: [Insert Idea]',
    category: 'Startup & Product',
    subcategory: 'Strategy',
    tags: ['Validation', 'Critique', 'VC'],
    createdAt: Date.now(),
    usageCount: 0,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },

  // --- Resume & Career ---
  {
    id: 'career-1',
    title: 'Resume Bullet Optimizer',
    description: 'Refines resume points using the STAR method.',
    content: 'Rewrite the following resume bullet points using the STAR method (Situation, Task, Action, Result). Use strong action verbs and quantify results where possible.\n\nBullets:\n[Insert Bullets]',
    category: 'Resume & Career',
    subcategory: 'Resume Polish',
    tags: ['Job Search', 'Writing', 'Professional'],
    createdAt: Date.now(),
    usageCount: 30,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'career-2',
    title: 'Mock Interview Simulator',
    description: 'Acts as an interviewer for a specific role.',
    content: 'Act as a Senior Hiring Manager for a [Role Name] position. Conduct a technical/behavioral interview with me. Ask one question at a time, wait for my response, and then provide brief feedback before moving to the next question.',
    category: 'Resume & Career',
    subcategory: 'Interview Prep',
    tags: ['Interview', 'Roleplay', 'Practice'],
    createdAt: Date.now(),
    usageCount: 18,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },

  // --- Marketing & SEO ---
  {
    id: 'mkt-1',
    title: 'SEO Blog Outline',
    description: 'Creates a structured outline optimized for specific keywords.',
    content: 'Create a comprehensive blog post outline for the topic: "[Topic]". Target keywords: [Keywords]. \nStructure:\n1. Engaging Title (H1)\n2. Introduction with Hook\n3. Key Sections (H2/H3) covering user intent\n4. FAQ Section\n5. Conclusion with CTA.',
    category: 'Marketing & SEO',
    subcategory: 'SEO Strategy',
    tags: ['Content Marketing', 'Structure', 'Writing'],
    createdAt: Date.now(),
    usageCount: 9,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'mkt-2',
    title: 'LinkedIn Thought Leadership',
    description: 'Drafts an engaging LinkedIn post with a hook.',
    content: 'Write a LinkedIn post about [Topic]. \nRules:\n1. Start with a contrarian or data-backed hook.\n2. Use short, punchy paragraphs.\n3. Include a clear takeaway for the reader.\n4. End with an engaging question.',
    category: 'Marketing & SEO',
    subcategory: 'Social Media',
    tags: ['Social', 'Copywriting', 'Personal Brand'],
    createdAt: Date.now(),
    usageCount: 12,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- Content Writing ---
  {
    id: 'write-1',
    title: 'Tone Shift Rewriter',
    description: 'Changes the tone of text to be more persuasive or formal.',
    content: 'Rewrite the following text to sound more [Target Tone, e.g., Persuasive/Empathetic/Formal]. Keep the core message but adjust vocabulary and sentence structure to fit the new persona.\n\nText:\n[Insert Text]',
    category: 'Content Writing',
    subcategory: 'Tone Shift',
    tags: ['Editing', 'Style', 'Communication'],
    createdAt: Date.now(),
    usageCount: 5,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- Research & Analysis ---
  {
    id: 'res-1',
    title: 'Academic Paper Summarizer',
    description: 'Summarizes complex text into key findings and methodology.',
    content: 'Summarize the following text/paper. Structure the summary into:\n1. Core Hypothesis/Goal\n2. Methodology Used\n3. Key Findings/Results\n4. Limitations/Critique\n\nText:\n[Insert Text]',
    category: 'Research & Analysis',
    subcategory: 'Summarization',
    tags: ['Academic', 'Learning', 'Efficiency'],
    createdAt: Date.now(),
    usageCount: 8,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'res-2',
    title: 'Counter-Argument Generator',
    description: 'Identifies weaknesses and generates counter-points.',
    content: 'Analyze the following argument. Identify logical fallacies or weak points, and provide 3 strong counter-arguments backed by reasoning.\n\nArgument:\n[Insert Argument]',
    category: 'Research & Analysis',
    subcategory: 'Critique',
    tags: ['Debate', 'Critical Thinking', 'Logic'],
    createdAt: Date.now(),
    usageCount: 4,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'res-3',
    title: 'Logic Flaw Detector',
    description: 'Identifies logical fallacies and cognitive biases in text.',
    content: 'Analyze the following text for logical fallacies, cognitive biases, and weak arguments. List every flaw detected, name the specific fallacy (e.g., Ad Hominem, Strawman), and explain why it invalidates the argument.\n\nText:\n[Insert Text]',
    category: 'Research & Analysis',
    subcategory: 'Critique',
    tags: ['Logic', 'Fallacies', 'Reasoning'],
    createdAt: Date.now(),
    usageCount: 0,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- Academic & Exam Prep ---
  {
    id: 'acad-1',
    title: 'Feynman Technique Explainer',
    description: 'Simplifies complex topics for better understanding.',
    content: 'Explain [Complex Topic] using the Feynman Technique. Break it down in simple language as if teaching a 12-year-old. Use analogies to clarify abstract concepts.',
    category: 'Academic & Exam Prep',
    subcategory: 'Concept Explanation',
    tags: ['Learning', 'Simplification', 'Study'],
    createdAt: Date.now(),
    usageCount: 10,
    isFavorite: true,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'acad-2',
    title: 'Study Plan Generator',
    description: 'Creates a scheduled plan to master a topic.',
    content: 'Create a [Number] week study plan to master [Subject]. Break it down by day, including specific topics to cover, practice exercises, and review sessions. Assume [Hours] hours of study per day.',
    category: 'Academic & Exam Prep',
    subcategory: 'Study Planning',
    tags: ['Planning', 'Education', 'Roadmap'],
    createdAt: Date.now(),
    usageCount: 7,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },

  // --- Business Communication ---
  {
    id: 'bus-1',
    title: 'Cold Outreach Email',
    description: 'Drafts a high-conversion cold email for sales or networking.',
    content: 'Write a cold email to [Target Persona] proposing [Value Proposition]. \nStructure:\n1. Personalized observation/compliment.\n2. Problem identification.\n3. How we solve it (Value).\n4. Low-friction Call to Action (CTA).',
    category: 'Business Communication',
    subcategory: 'Cold Outreach',
    tags: ['Sales', 'Networking', 'Email'],
    createdAt: Date.now(),
    usageCount: 13,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  },
  {
    id: 'bus-2',
    title: 'Difficult Conversation Script',
    description: 'Prepares a script for delivering bad news or feedback.',
    content: 'Draft a script for a difficult conversation regarding [Topic, e.g., Performance Issue/Deadline Miss]. The tone should be firm but professional and empathetic. Focus on facts and future resolution.',
    category: 'Business Communication',
    subcategory: 'Internal Comms',
    tags: ['Management', 'HR', 'Soft Skills'],
    createdAt: Date.now(),
    usageCount: 6,
    isFavorite: false,
    isSystem: true,
    source: 'system'
  }
];