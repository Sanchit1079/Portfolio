// ============================================================================
//  SINGLE SOURCE OF TRUTH FOR ALL CONTENT
//  Everything below is populated from Sanchit Maheshwari's resume.
//  Edit only this file to update the site's content.
// ============================================================================

export const profile = {
  name: 'Sanchit Maheshwari',
  role: 'AI Engineer',
  // Cycled by the hero typewriter effect.
  roles: [
    'AI Engineer',
    'Agentic AI Developer',
    'LLM Systems Engineer',
    'Gen-AI Builder',
  ],
  tagline:
    'I build production Gen-AI and agentic systems — multi-agent platforms, RAG pipelines, and autonomous agents that reason, act, and scale.',
  location: 'Gurugram, India',
  email: 'sanchitmaheshwari77@gmail.com',
  phone: '+91 7753004079',
  resumeUrl: '/resume.pdf',
  bio: `I'm an AI Engineer at Wattmonk Technologies, building production Gen-AI features on a multi-agent platform. I design and orchestrate intelligent agent workflows — autonomous ReAct agents, multi-provider LLM gateways, and Pinecone-powered RAG — that automate complex, real-world document-processing tasks end to end.

My focus is on shipping reliable AI: durable execution layers, real-time gRPC streaming, evaluation harnesses, and the infrastructure that turns LLM demos into systems people depend on. I graduated in Computer Science & Engineering (AI/ML) and love taking ambitious ideas from prototype to production.`,
  stats: [
    { label: 'Specialized AI Agents Shipped', value: 15, suffix: '+' },
    { label: 'Dockerized Microservices', value: 20, suffix: '+' },
    { label: 'LLM Providers Orchestrated', value: 3, suffix: '' },
  ],
}

export const socials = [
  { label: 'GitHub', url: 'https://github.com/Sanchit1079', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sanchiitt/', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:sanchitmaheshwari77@gmail.com', icon: 'mail' },
]

export const skills = [
  {
    category: 'Gen-AI / Machine Learning',
    items: [
      'LLMs (Claude · GPT · Gemini)',
      'Agentic AI',
      'RAG',
      'ReAct',
      'Prompt Engineering',
      'Model Context Protocol (MCP)',
      'LLM Evaluation',
      'Machine Learning',
      'CNNs / DCGAN',
    ],
  },
  {
    category: 'Backend & APIs',
    items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'gRPC', 'REST APIs', 'Celery'],
  },
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'HTML / CSS'],
  },
  {
    category: 'Databases & Storage',
    items: ['Pinecone (Vector DB)', 'MongoDB', 'SQL', 'Redis', 'AWS S3'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Git', 'WebRTC', 'Socket.IO'],
  },
]

export const experience = [
  {
    company: 'Wattmonk Technologies',
    role: 'Software Developer Engineer — AI',
    period: 'Jun 2025 — Present',
    location: 'Gurugram, India',
    bullets: [
      'Build production Gen-AI features on a multi-agent platform, designing and orchestrating intelligent agent workflows that automate complex document-processing tasks using Python, FastAPI, and LLMs (Gemini / GPT).',
      'Engineered scalable agent infrastructure with gRPC streaming, Celery priority task queues on Redis, and Redis Pub/Sub for real-time progress — alongside Pinecone-powered RAG to ground LLM outputs and cut hallucinations.',
      'Implemented Retrieval-Augmented Generation (RAG) with Pinecone vector search, integrated into multi-stage extraction and validation pipelines to improve accuracy.',
    ],
    tech: ['Python', 'FastAPI', 'LLMs', 'gRPC', 'Celery', 'Redis', 'Pinecone'],
  },
]

export const projects = [
  {
    title: 'Agentic AI Orchestrator — Conversational Automation Assistant',
    blurb: 'An autonomous ReAct agent that plans and executes multi-step tasks.',
    description:
      'Built an autonomous AI agent ("Brain") on a ReAct reasoning-and-acting loop that interprets natural-language requests, dynamically plans multi-step tasks, and calls tools to complete them — powered by Claude / GPT / Gemini through a custom multi-provider gateway with multimodal support. Integrated Salesforce, Gmail, Google Drive, QuickBooks, web, and S3 via the Model Context Protocol (MCP) and Composio OAuth, with an outbound safety gate on every write/send action. Added a self-building RAG "memory" layer, durable execution (outbox, dead-letter queue, retry caps), real-time gRPC streaming, and an LLM-as-judge evaluation harness.',
    tech: ['ReAct', 'MCP', 'Composio', 'Pinecone', 'gRPC', 'LLM-as-Judge', 'Python'],
    period: 'Mar 2026 — Jun 2026',
    links: [],
    highlight: true,
  },
  {
    title: 'Agent Hub — Multi-Agent AI Platform',
    blurb: '15+ specialized agents automating solar-permitting workflows.',
    description:
      'Engineered a production multi-agent platform hosting 15+ specialized agents that automate solar-permitting workflows — planset quality checks, AHJ/code lookup, survey analysis, utility-bill extraction, and automated form filling — replacing manual engineering review. Built the backbone with FastAPI and gRPC bidirectional streaming, Celery on Redis, and Redis Pub/Sub for live progress. Owned the V2 quality-check engine: a data-driven design that collapsed ~60 NEC checks into 8 reusable verifier engines using live ASCE Hazard and ASHRAE climate APIs.',
    tech: ['FastAPI', 'gRPC', 'Celery', 'Redis', 'Pinecone', 'MongoDB', 'AWS S3', 'Docker'],
    period: 'Oct 2025 — Feb 2026',
    links: [],
    highlight: false,
  },
  {
    title: 'Skin Cancer Detection using Gen-AI',
    blurb: 'DCGAN + InceptionV3 diagnostic system with a Flutter app.',
    description:
      'Developed an AI-powered skin-cancer detection system using DCGAN and InceptionV3, trained on a hybrid dataset of dermoscopic images plus synthetically generated samples to boost classification accuracy. Deployed a Flask backend on Railway for real-time image classification and built a Flutter frontend that lets users upload skin-lesion images and receive instant diagnostic feedback.',
    tech: ['DCGAN', 'InceptionV3', 'TensorFlow', 'Flask', 'Flutter', 'Railway'],
    period: 'Nov 2024 — May 2025',
    links: [],
    highlight: false,
  },
]

export const education = [
  {
    school: 'GLA University, Mathura',
    degree: 'B.Tech — Computer Science & Engineering (AI & ML)',
    period: 'May 2025',
    detail: 'Major in CSE (AIML) · 70.4%',
  },
  {
    school: 'Jai Academy, Jhansi',
    degree: 'Higher Secondary School',
    period: '',
    detail: '75.2%',
  },
  {
    school: 'Jai Academy, Jhansi',
    degree: 'Secondary School',
    period: '',
    detail: '77%',
  },
]

export const certifications = [
  {
    name: 'Star Employee Award',
    issuer: 'Wattmonk Technologies',
    year: 'Jan–Mar 2026',
  },
]

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
