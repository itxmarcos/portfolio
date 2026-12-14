/**
 * Single source of content for the site. Everything here comes from the CV;
 * edit this file to change what the pages say.
 *
 * Keep it free of browser APIs: vite.config.ts imports it at build time to
 * know which routes to generate.
 */

export interface BulletNode {
  text: string
  children?: BulletNode[]
}

export interface DetailSection {
  id: string
  heading: string
  intro: string
  bullets?: BulletNode[]
}

export type ArtVariant = 'benchmark' | 'retrieval' | 'graph' | 'vision'

export interface Fact {
  value: string
  label: string
}

export interface Experience {
  slug: string
  company: string
  location: string
  area: string
  period: string
  current: boolean
  title: string
  summary: string
  tags: string[]
  art: ArtVariant
  facts?: Fact[]
  sections: DetailSection[]
}

export interface ExtraCard {
  title: string
  meta?: string
  lines: string[]
}

export interface ExtraGroup {
  id: string
  label: string
  cards: ExtraCard[]
}

export const profile = {
  name: 'Marcos Caballero',
  role: 'Machine Learning Engineer',
  headline: 'I build AI systems for work and for pleasure.',
  lead:
    "Computer engineer with a Master's in Data Science. Today I lead development of SLM Garden at Uniphore: SLM benchmarking with a sandbox for agentic tool calling and code execution. Before that: a RAG system deployed across different environments and clients at CIB, and three years of NLP and computer vision work at ITA.",
  email: 'mcabally@gmail.com',
  phone: { display: '+34 601 123 546', href: 'tel:+34601123546' },
  linkedin: 'https://www.linkedin.com/in/itxmarcos/',
  github: 'https://github.com/itxmarcos/',
  githubLabel: 'github.com/itxmarcos',
  siteUrl: 'https://itxmarcos.github.io/portfolio/',

  highlights: [
    {
      title: 'SLM benchmarking',
      text: 'Lead developer of SLM Garden at Uniphore, with Kubernetes workers running dozens of experiments concurrently.',
    },
    {
      title: 'RAG in production',
      text: 'Lead developer of smartER at CIB: RAG, hybrid search in OpenSearch, API and frontend, deployed for multiple clients.',
    },
    {
      title: 'Applied research',
      text: "NLP, computer vision and knowledge graphs at ITA, plus two papers published from my Master's thesis.",
    },
  ],

  about: [
    "My attitude is what defines me. I enjoy tackling challenges, solving problems and creating value. I am committed to learning, including independently, broadening my perspective and working as part of a team. I aim to lead by example, support others' growth and bring positive energy to those around me.",
    'I aspire to develop my technical and management skills and move into a leadership role that allows me to launch and coordinate projects with agility. Outside work, I enjoy sport, travel and culture. My interests include technology, business and coaching.',
  ],

  employers: ['Uniphore', 'CIB', 'ITA', 'EVERIS/NTT'],

  skills: [
    {
      title: 'AI and Machine Learning',
      items: [
        {
          label: 'LLM systems',
          text: 'RAG, hybrid search in OpenSearch, SLM benchmarking, agentic tool calling, code-execution sandboxes.',
        },
        {
          label: 'Language and vision',
          text: 'NLP, chatbots, knowledge graphs, computer vision, OCR, entity detection, anonymisation.',
        },
        {
          label: 'Research',
          text: 'CARS research with two published papers; contributed to two more research papers at Uniphore.',
        },
      ],
    },
    {
      title: 'Engineering',
      items: [
        { label: 'Languages', text: 'Python, Java.' },
        {
          label: 'Platform and DevOps',
          text: 'Kubernetes, Helm Charts, ArgoCD, Jenkins pipelines, Fireworks, LaunchDarkly, containerized applications on AWS.',
        },
        {
          label: 'Observability and data',
          text: 'OpenTelemetry, Opik, Camunda BPMN, PySpark, web scraping, data visualisation.',
        },
      ],
    },
  ],
}

export const experiences: Experience[] = [
  {
    slug: 'uniphore',
    company: 'Uniphore',
    location: 'Valencia · San Francisco',
    area: 'AI Engineering',
    period: 'June 2026 – Present',
    current: true,
    title: 'SLM Garden: SLM Benchmarking with an Agentic Sandbox',
    summary:
      "As lead developer of SLM Garden I build SLM benchmarking inspired by Artificial Analysis: a sandbox for agentic tool calling and code execution, an automated deployment management pipeline on Fireworks, and a job-based architecture integrated with the company's proprietary components. Alongside it, I delivered the proof of concept and MVP for an agent debugger.",
    tags: ['SLM Benchmarking', 'Agentic Tool Calling', 'Kubernetes', 'Fireworks', 'LaunchDarkly', 'OpenTelemetry'],
    art: 'benchmark',
    facts: [
      { value: 'Lead', label: 'developer of SLM Garden' },
      { value: 'Dozens', label: 'of experiments run concurrently on Kubernetes workers' },
      { value: 'PoC + MVP', label: 'for an agent debugger with Opik and OTel telemetry' },
      { value: '2', label: 'research papers contributed to' },
    ],
    sections: [
      {
        id: 'slm-garden',
        heading: 'SLM Garden',
        intro: 'Lead developer of SLM Garden.',
        bullets: [
          {
            text: 'SLM benchmarking inspired by Artificial Analysis:',
            children: [
              { text: 'Sandbox for agentic tool calling and code execution.' },
              { text: 'Automated deployment management pipeline on Fireworks.' },
            ],
          },
          {
            text: "Job-based architecture integrated with the company's proprietary components:",
            children: [{ text: 'Kubernetes workers to run dozens of experiments concurrently.' }],
          },
          { text: 'Tenant management with LaunchDarkly.' },
        ],
      },
      {
        id: 'agent-debugger',
        heading: 'Agent debugger',
        intro: 'Proof of concept and MVP for an agent debugger.',
        bullets: [
          { text: 'Telemetry with Opik and OTel.' },
          { text: 'Proposed RAG integration.' },
          { text: 'Proposed architecture for autoregressive improvement.' },
        ],
      },
      {
        id: 'research',
        heading: 'Research',
        intro: 'Contributed to two research papers.',
      },
    ],
  },
  {
    slug: 'cib',
    company: 'CIB',
    location: 'Valencia · München',
    area: 'Artificial Intelligence',
    period: 'June 2024 – March 2026',
    current: false,
    title: 'smartER: A RAG System Across Environments and Clients',
    summary:
      'Lead developer of smartER. I developed and optimised the RAG system, tuned hybrid search in OpenSearch, designed and built the API and frontend, and deployed it across different environments and clients.',
    tags: ['RAG', 'OpenSearch', 'DevOps', 'Camunda BPMN'],
    art: 'retrieval',
    sections: [
      {
        id: 'smarter',
        heading: 'smartER',
        intro: 'Lead developer of smartER.',
        bullets: [
          { text: 'Developed and optimised the RAG system.' },
          { text: 'Optimised hybrid search in OpenSearch.' },
          { text: 'Designed and developed the API and frontend.' },
          { text: 'Deployed across different environments and clients.' },
        ],
      },
      {
        id: 'devops',
        heading: 'DevOps',
        intro: 'Jenkins pipelines, Helm Charts and ArgoCD.',
        bullets: [
          { text: 'Implemented and improved infrastructure.' },
          { text: 'Deployed multiple products and projects.' },
        ],
      },
      {
        id: 'flow',
        heading: 'Camunda BPMN for flow',
        intro: 'Camunda BPMN developer for flow.',
        bullets: [
          { text: 'Designed and implemented multiple processes.' },
          { text: 'Migrated the external task handler from Java to Python to integrate AI modules.' },
        ],
      },
      {
        id: 'sherlock-pop',
        heading: 'sherlock and PoP',
        intro: 'Enhanced sherlock and PoP (OCR, entity detection and anonymisation).',
      },
    ],
  },
  {
    slug: 'ita',
    company: 'ITA',
    location: 'Zaragoza',
    area: 'Big Data and Cognitive Systems',
    period: 'April 2021 – May 2024',
    current: false,
    title: 'Applied AI Research and Engineering at ITA',
    summary:
      "Three years across NLP, computer vision, web scraping, DevOps, architecture and data visualisation. Both of my theses were written here, including the CARS research behind two published papers.",
    tags: ['NLP', 'Computer Vision', 'Knowledge Graphs', 'Research'],
    art: 'graph',
    sections: [
      {
        id: 'scope',
        heading: 'Scope',
        intro: 'NLP, computer vision, web scraping, DevOps, architecture and data visualisation.',
      },
      {
        id: 'masters-thesis',
        heading: "Master's thesis",
        intro: 'February 2023 – July 2023. CARS research and publication of two papers.',
      },
      {
        id: 'bachelors-thesis',
        heading: "Bachelor's thesis",
        intro:
          'April 2021 – July 2021. Computer vision, NLP and chatbot, knowledge graphs and data representation.',
      },
    ],
  },
  {
    slug: 'everis-ntt',
    company: 'EVERIS/NTT',
    location: 'Zaragoza',
    area: 'Applied AI R&D',
    period: 'July 2019 – December 2019',
    current: false,
    title: 'Computer Vision R&D at EVERIS/NTT',
    summary:
      'Extracurricular internship. Contributed to the development of AI-based computer vision projects in Python.',
    tags: ['Computer Vision', 'Python', 'R&D', 'Internship'],
    art: 'vision',
    sections: [
      {
        id: 'internship',
        heading: 'Internship',
        intro:
          'Extracurricular internship. Contributed to the development of AI-based computer vision projects in Python.',
      },
    ],
  },
]

export const extras: ExtraGroup[] = [
  {
    id: 'education',
    label: 'Education',
    cards: [
      {
        title: "Master's Degree in Data Science",
        meta: 'Universitat Oberta de Catalunya · 2021 – 2023',
        lines: ['Completed modules in Deep Learning and NLP.', "Excellent grade for the Master's thesis."],
      },
      {
        title: "Bachelor's Degree in Computer Engineering",
        meta: 'Universidad San Jorge · 2017 – 2021',
        lines: [
          "Bachelor's thesis received an award at the second Aragonese Computer Engineering Awards.",
          'Class representative in all four years; faculty representative and university quality committee member in the fourth year.',
          'Attended seminars on Angular, Lean Startup and Growth Hacking, among others.',
        ],
      },
    ],
  },
  {
    id: 'certifications',
    label: 'Certifications & Languages',
    cards: [
      {
        title: 'Certifications & Courses',
        lines: ['Coursera: Containerized Applications on AWS.', 'DataCamp: Big Data Fundamentals with PySpark.'],
      },
      {
        title: 'Languages',
        lines: [
          'English: C1, Cambridge FCE.',
          'German: B1, Goethe-Institut Zertifikat. Currently preparing for B2.',
        ],
      },
    ],
  },
  {
    id: 'additional',
    label: 'Additional',
    cards: [
      {
        title: 'Google Hashcode',
        lines: ['Participated twice in Google Hashcode and organised the USJ Hub.'],
      },
      {
        title: 'Private tutoring',
        meta: 'October 2017 – June 2018',
        lines: ['Private tutor in English and upper secondary school subjects.'],
      },
    ],
  },
]
