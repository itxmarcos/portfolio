/**
 * Single source of content for the site. Everything here comes from the CV;
 * edit this file to change what the pages say.
 *
 * Keep it free of browser APIs: vite.config.ts imports it at build time to
 * know which routes to generate.
 */

import type { DiagramId } from './diagrams'
import type { ToolId } from './tools'

export interface BulletNode {
  text: string
  children?: BulletNode[]
}

/** A page elsewhere about the subject of a section. */
export interface Bookmark {
  href: string
  /** The page's own title, in its own language. */
  title: string
  /** What the reader will find there, in one sentence. */
  note: string
  /** The site it is on, as a reader knows it: "cib.de". */
  site: string
  /** Set when the page is not in English. */
  lang?: 'es'
}

/** A photo or a page, from public/assets/figures. See the README, "Pictures". */
export interface Picture {
  /** File name without its width: "award" stands for award-820.webp and award-1600.webp. */
  file: string
  /** The two widths on disk: one for the page, one to open on its own. */
  widths: [number, number]
  /** Width divided by height, so the page can reserve its space. */
  ratio: number
  /** What the picture shows, for someone who cannot see it. The caption is read as well. */
  alt: string
  /** What it is, in a word or two, then the rest of the caption. */
  label: string
  caption: string
}

export interface DetailSection {
  id: string
  heading: string
  intro: string
  bullets?: BulletNode[]
  pictures?: Picture[]
  bookmarks?: Bookmark[]
}

/**
 * Which system diagrams a role shows. A role appears here only when the CV
 * describes a system that can be drawn; the others show no picture.
 */
export interface Visuals {
  /** On the role's card on the home page. */
  card?: DiagramId
  /** At the top of the role's own page. */
  lead?: DiagramId
  /** Inside a section of the role's page, by the section's id. */
  sections?: Record<string, DiagramId>
}

export interface SkillItem {
  label: string
  text: string
  /** Tools named in the text that have a real logo to show. */
  tools?: ToolId[]
}

export interface SkillGroup {
  title: string
  items: SkillItem[]
}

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
  visuals?: Visuals
  facts?: Fact[]
  sections: DetailSection[]
}

export interface ExtraCard {
  title: string
  meta?: string
  lines: string[]
  /** A button to the section of a role's page that tells the rest: its slug and the section's id. */
  more?: { label: string; slug: string; section: string }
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
  // The one line under the headline: the roles below say the rest.
  lead: "Computer engineer with a Master's in Data Science.",
  email: 'mcabally@gmail.com',
  phone: { display: '+34 601 123 546', href: 'tel:+34601123546' },
  linkedin: 'https://www.linkedin.com/in/itxmarcos/',
  github: 'https://github.com/itxmarcos/',
  githubLabel: 'github.com/itxmarcos',
  siteUrl: 'https://itxmarcos.github.io/portfolio/',

  portrait: { src: 'assets/figures/portrait-800.webp', width: 800, height: 450 },

  about: [
    "My attitude is what defines me. I enjoy tackling challenges, solving problems and creating value. I am committed to learning, including independently, broadening my perspective and working as part of a team. I aim to lead by example, support others' growth and bring positive energy to those around me.",
    'I aspire to develop my technical and management skills and move into a leadership role that allows me to launch and coordinate projects with agility. Outside work, I enjoy sport, travel and culture. My interests include technology, business and coaching.',
  ],

  skills: [
    {
      title: 'AI and Machine Learning',
      items: [
        {
          label: 'LLM systems',
          text: 'RAG, hybrid search in OpenSearch, SLM benchmarking, agentic tool calling, code-execution sandboxes.',
          tools: ['opensearch'],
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
        { label: 'Languages', text: 'Python, Java.', tools: ['python', 'java'] },
        {
          label: 'Platform and DevOps',
          text: 'Kubernetes, Helm Charts, ArgoCD, Jenkins pipelines, Fireworks, LaunchDarkly, containerized applications on AWS.',
          tools: ['kubernetes', 'helm', 'argo', 'jenkins', 'fireworks', 'launchdarkly', 'aws'],
        },
        {
          label: 'Observability and data',
          text: 'OpenTelemetry, Opik, Camunda BPMN, PySpark, web scraping, data visualisation.',
          tools: ['opentelemetry', 'camunda', 'spark'],
        },
      ],
    },
  ] satisfies SkillGroup[],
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
    visuals: { card: 'slm-garden', lead: 'slm-garden' },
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
        pictures: [
          {
            file: 'paper-appsci-bench',
            widths: [560, 1100],
            ratio: 560 / 728,
            alt: 'First page of the paper, with its abstract and a drawing of how the benchmark works.',
            label: 'Paper',
            caption:
              'AppSci-Bench: Can LLMs Build AI Agents and Make Them Better? A benchmark of how well language models build agents for a business and improve them, across seven realistic domains.',
          },
        ],
        bookmarks: [
          // The paper's licence asks for its authors, its source and the licence
          // itself wherever the picture above is shown: keep them in this note.
          {
            href: 'https://arxiv.org/abs/2611.25360',
            title: 'AppSci-Bench: Can LLMs Build AI Agents and Make Them Better?',
            note: 'The full paper, by Srivastava et al., November 2026. Published under a CC BY 4.0 licence.',
            site: 'arxiv.org',
          },
          {
            href: 'https://lnkd.in/p/eVebpxPM',
            title: 'Announcing AppSci-Bench (Applied Science Benchmark)',
            note: 'Post by Sanjari Srivastava, first author of the paper, on the release of the benchmark.',
            site: 'linkedin.com',
          },
        ],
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
    visuals: { card: 'smarter-card', lead: 'smarter', sections: { devops: 'delivery' } },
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
        bookmarks: [
          {
            href: 'https://www.cib.de/es/smarter/',
            title: 'CIB smartER',
            note: "CIB's product page: what it does and the technology behind it.",
            site: 'cib.de',
            lang: 'es',
          },
          {
            href: 'https://www.cib.de/es/cib-smarter-ki-rag-busqueda-inteligente-documentos/',
            title: 'CIB smartER: IA y RAG para la búsqueda inteligente de documentos',
            note: "Article on CIB's blog, August 2025: its main features and the research project it comes from.",
            site: 'cib.de',
            lang: 'es',
          },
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
        pictures: [
          {
            file: 'thesis',
            widths: [560, 1100],
            ratio: 560 / 784,
            alt: "Cover of the Master's thesis at the Universitat Oberta de Catalunya.",
            label: "Master's thesis",
            caption:
              'Enhancing AUTO-DataGenCARS for synthetic data generation and evaluation of Side-LARS in virtual environments based on implicit ratings.',
          },
          {
            file: 'paper-side-lars',
            widths: [560, 1100],
            ratio: 560 / 784,
            alt: 'First page of the paper, with its abstract.',
            label: 'Paper',
            caption:
              'An Approach for Social-Distance Preserving Location-Aware Recommender Systems: A Use Case in a Hospital Environment.',
          },
          {
            file: 'paper-datagencars',
            widths: [560, 1100],
            ratio: 560 / 784,
            alt: 'First page of the paper, with its abstract.',
            label: 'Paper',
            caption:
              'AUTO-DataGenCARS+: An Advanced User-Oriented Tool to Generate Data for the Evaluation of Recommender Systems.',
          },
        ],
      },
      {
        id: 'bachelors-thesis',
        heading: "Bachelor's thesis",
        intro:
          'April 2021 – July 2021. Computer vision, NLP and chatbot, knowledge graphs and data representation.',
        pictures: [
          {
            file: 'poster',
            widths: [820, 1600],
            ratio: 820 / 660,
            alt: 'Poster of the thesis, in Spanish. A drawing joins a chatbot in Rasa, a Streamlit dashboard, face analysis with Deepface, the ALMA emotion model and a Neo4j knowledge graph.',
            label: 'Poster',
            caption: 'Emotion detection, processing and response through human-machine interaction system modelling.',
          },
          {
            file: 'award',
            widths: [820, 1600],
            ratio: 820 / 615,
            alt: 'Two people smile behind a large cheque that reads “Premio especial UST Technology Revolution Award, Marcos Caballero Yus”.',
            label: 'Award',
            caption: 'Special prize “UST Technology Revolution Award” at the second Aragonese Computer Engineering Awards.',
          },
        ],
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
    sections: [
      {
        id: 'internship',
        heading: 'Internship',
        intro:
          'Extracurricular internship. Contributed to the development of AI-based computer vision projects in Python.',
        // Both pages are about shops without tills. Nothing here says how the
        // internship relates to them, because the CV does not: if it does,
        // that sentence belongs in "intro" above.
        bookmarks: [
          {
            href: 'https://www.nttdata.com/global/en/news/press-release/2020/february/announcing-the-introduction-of-facial-authentication-and-dynamic-pricing',
            title:
              'Announcing the introduction of Facial Authentication and Dynamic Pricing at Catch&Go™ digital grocery stores',
            note: "NTT DATA's press release on its register-less shop, February 2020.",
            site: 'nttdata.com',
          },
          {
            href: 'https://www.theguardian.com/business/2021/oct/19/tesco-takes-on-amazon-go-with-launch-of-just-walk-out-store',
            title: 'Tesco takes on Amazon Fresh with launch of ‘just walk out’ store',
            note: 'News report on a supermarket without checkouts, October 2021.',
            site: 'theguardian.com',
          },
        ],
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
        more: { label: "See the Master's thesis", slug: 'ita', section: 'masters-thesis' },
      },
      {
        title: "Bachelor's Degree in Computer Engineering",
        meta: 'Universidad San Jorge · 2017 – 2021',
        lines: [
          "Bachelor's thesis received an award at the second Aragonese Computer Engineering Awards.",
          'Class representative in all four years; faculty representative and university quality committee member in the fourth year.',
          'Attended seminars on Angular, Lean Startup and Growth Hacking, among others.',
        ],
        more: { label: "See the Bachelor's thesis", slug: 'ita', section: 'bachelors-thesis' },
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
