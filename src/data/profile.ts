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

/** One project within a role: what it was, when, and the work done in it. */
export interface Project {
  name: string
  period: string
  /** The project in one sentence, read before the row is opened. */
  about: string
  bullets: BulletNode[]
}

export interface DetailSection {
  id: string
  heading: string
  intro: string
  bullets?: BulletNode[]
  projects?: Project[]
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

/**
 * A line of a card. One that names something with a page of its own (a
 * course) links to it: "lead" is said before the link, "label" is the link.
 */
export type ExtraLine = string | { lead: string; label: string; href: string }

export interface ExtraCard {
  title: string
  meta?: string
  lines: ExtraLine[]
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
        // From the record of activities ITA signed on 15 March 2024. Projects
        // it gives as still running on that date say "From" and no end.
        id: 'projects',
        heading: 'Projects',
        intro:
          "The work I did in each project, as set out in the record of activities that ITA's technology coordinator reviewed and signed on 15 March 2024. The most recent come first.",
        projects: [
          {
            name: 'Cillero de Motta',
            period: 'From January 2024',
            about: 'Measuring, with metrics, the effort of translating a thousand words.',
            bullets: [
              {
                text: 'Researched, designed and developed a pipeline for SDLXLIFF translation files, the proprietary format of Trados Studio: a plugin converts them to standard XLIFF and an XML parser extracts the attributes and metadata of interest.',
              },
              {
                text: 'Built an interactive web application in Streamlit that runs the pipeline and shows the metrics on a dashboard, hiding the low-level logic.',
              },
            ],
          },
          {
            name: 'SISTEMIZA',
            period: 'From January 2024',
            about: 'A conversational chatbot about products for fluid systems.',
            bullets: [
              { text: 'Moved from Rasa 2.8 to Rasa 3.6.' },
              {
                text: 'Designed, implemented and analysed stress tests with Locust: they simulate a large number of users talking to the system at once and measure its response times.',
              },
              { text: 'Improved the model with the state of the art of the Rasa framework.' },
            ],
          },
          {
            name: 'The Mod',
            period: 'October 2023 – February 2024',
            about: 'An INNOTURISMO project, inherited from Rita (Social Media).',
            bullets: [
              {
                text: "Adapted Rita's back end and front end to the project's requirements, the Twitter crawler above all, and supported the back end: Celery, the Solr schema and the microservice architecture.",
              },
              { text: 'Built a crawler for the Minube platform by web scraping with Beautiful Soup and Selenium.' },
            ],
          },
          {
            name: 'ZeroWaste',
            period: 'From July 2023',
            about: 'A European project to categorise and segment food and labels on packaging trays.',
            bullets: [
              {
                text: 'Built an OCR with EasyOCR to detect the elements on labels of packaged salmon, with computer vision and NLP to correct and improve the results.',
              },
              {
                text: "Designed, implemented and orchestrated Docker containers with Docker Compose to deploy the system's components.",
              },
              { text: "Developed microservices with FastAPI for the system's functions." },
              { text: "Built an interactive web application in Streamlit as a demo of the system's functions." },
              { text: 'Wrote deliverables together with different SILLs.' },
            ],
          },
          {
            name: 'YouLive',
            period: 'June 2023 – October 2023',
            about: 'An INNOIDEA project, inherited from Social Media, to analyse and profile users of social networks.',
            bullets: [
              { text: 'Researched whether LinkedIn could be added to Social Media.' },
              {
                text: 'Took part in refactoring and extending the parent project, Social Media: it extracts tweets through the Twitter API, stores them in a Solr database and draws more data from them with NLP, on a microservice architecture with Flask and Celery.',
              },
              {
                text: "Designed and developed the microservices the client required in the tender, which query the database through Social Media's architecture.",
              },
            ],
          },
          {
            name: 'PAINTEC',
            period: 'February 2023 – February 2024',
            about:
              'Preventing locust plagues in the Horn of Africa: an algorithm that detects vegetation in overhead drone images taken with a blue filter, so that it can be sprayed before the locusts breed.',
            bullets: [
              {
                text: 'Researched the state of the art in vegetation detection for overhead drone images with a blue filter, and assessed how feasible each proposal was.',
              },
              {
                text: "Debugged the client's existing algorithm to find where it could improve. Refactored and improved the image-processing pipeline with OpenCV and SINDVI.",
              },
              {
                text: 'Wrote a Jupyter Notebook that labels vegetation automatically as segmented polygons with DINO and SAM, to train a U-Net afterwards.',
              },
              {
                text: 'Trained a U-Net model on those automatic labels, refining the bounding boxes by hand.',
              },
              { text: 'Ran stress tests on a Raspberry Pi 4 under simulated real conditions.' },
            ],
          },
          {
            name: 'Mesa Sensorial',
            period: 'October 2022 – March 2023',
            about:
              'With the Centro de Innovación Gastronómica de Aragón and the Asociación Cultural de Hotelería y Turismo de Huesca.',
            bullets: [
              {
                text: 'Customised the pipeline of Deepface, the framework that detects facial attributes such as emotion, sex and age. Customised MediaPipe FaceMesh to detect and track the key points of a face in real time, extracting 2D and 3D coordinates and the rotation angles of the face.',
              },
              { text: 'Built an interactive web application with data visualisations in Streamlit.' },
              { text: 'Took part in meetings with the client.' },
            ],
          },
          {
            name: 'Policy Cloud',
            period: 'March 2022 – March 2023',
            about: 'A European project. Work package 6: monitoring wine prices in the region of Aragon.',
            bullets: [
              {
                text: 'Used an ontology to represent, formally and with structure, the concepts, categories and relations in the domain of Aragonese wines with a designation of origin.',
              },
              { text: 'Extracted specific information from web pages and APIs by web scraping.' },
              { text: 'Applied NLP techniques to process that information.' },
              { text: 'Stored the processed information in time-series databases.' },
              { text: 'Wrote unit tests with Pytest.' },
              { text: 'Wrote technical documentation.' },
              { text: "Integrated the work with the project's other partners." },
            ],
          },
          {
            name: 'Bus chatbot for CTAZ',
            period: 'December 2021 – September 2022',
            about: 'A chatbot about buses for CTAZ.',
            bullets: [
              {
                text: 'Postgres relational database: designed the entity-relationship model, administered the tables and integrated it with the application through Python connectors such as PostgREST.',
              },
              {
                text: "Designed, implemented and orchestrated the Docker container architecture with Docker Compose to deploy the system's components.",
              },
              { text: "Developed microservices with Flask for the system's functions." },
              { text: 'Built NLP models and Python actions with the Rasa framework for the chatbot module.' },
              { text: 'Wrote unit, functional and integration tests, among others, with Pytest.' },
            ],
          },
          {
            name: 'Open Data chatbot',
            period: 'October 2021 – December 2021',
            about: 'An update of the Open Data chatbot project for the Government of Aragon.',
            bullets: [
              {
                text: 'Helped to maintain the code with unit, functional and integration tests, using the unittest library.',
              },
              { text: "Helped to fix bugs in the chatbot's code." },
              {
                text: 'Helped to extend what the virtual assistant can do with the forms of Rasa, the open-source framework.',
              },
              { text: 'Helped to develop Rasa actions.' },
            ],
          },
          {
            name: 'Tutoring a final degree project',
            period: 'October 2021 – March 2022',
            about:
              "Support for the student who continued my own bachelor's thesis project, done with ITAINNOVA. I passed on what I knew about it and helped with the following.",
            bullets: [
              {
                text: 'Development methodologies for AI projects, in theory and in practice: agile methods, Scrum above all, and an introduction to CRISP-DM.',
              },
              { text: 'Coding questions about the project, in Python.' },
              {
                text: 'Rasa, the open-source framework for virtual assistants, with broad topics such as NLP at a high level and DevOps to dockerise Python applications.',
              },
              {
                text: 'Graph databases with Neo4j: the Cypher language to create graphs and its Python connector to integrate them with the rest of an application. How to draw value from this kind of non-relational database by exploiting its relations with machine learning or simple rules.',
              },
              { text: 'Streamlit, to build interactive dashboards as web applications for data visualisation.' },
              { text: 'Reading papers to choose and customise an emotion-processing model.' },
              { text: 'Web services, and APIs with minimal functionality.' },
              { text: 'Measuring the performance of ML models with different methods and metrics.' },
              { text: 'Handling data in real time: capture, processing and output.' },
            ],
          },
          {
            name: 'Other activities',
            period: 'February 2022 – March 2023',
            about: 'Research into Django, and science outreach for schoolchildren.',
            bullets: [
              {
                text: 'February 2022: researched the Django framework to create models with APIs from database structures that already exist, the reverse of the usual way.',
              },
              {
                text: 'October 2022 – March 2023: took part in the Industrial Ville project, with science and technology outreach activities that raise the awareness of schoolchildren and their motivation to study STEAM degrees.',
              },
            ],
          },
        ],
      },
      {
        id: 'masters-thesis',
        heading: "Master's thesis",
        intro: 'February 2023 – July 2023. CARS research and publication of two papers.',
        bullets: [
          {
            text: 'Imascono project, December 2022 – July 2023: evolving a synthetic data generator for CARS and building context-aware recommender systems.',
            children: [
              { text: 'Training in recommender systems and in the Surprise library.' },
              { text: 'Research into the state of the art in context-aware recommender systems.' },
              {
                text: 'Extended AUTO-DataGenCARS: automatic generation, analysis, preprocessing, evaluation and visualisation of datasets for traditional and context-aware recommender systems. Built those modules into an interactive web application with data visualisations in Streamlit.',
                children: [
                  {
                    text: 'The usual software engineering flow of analysis, design and development: system requirements, then the design and development of the system.',
                  },
                  {
                    text: 'Extended recommender-system and ML libraries, and others such as pandas to apply data mining techniques.',
                  },
                ],
              },
              {
                text: "Built a custom SIDE-LARS recommendation algorithm for the client's use case in virtual reality.",
              },
              { text: 'Evaluated the results with different experiments and drew conclusions.' },
              { text: 'Published the two papers below.' },
              { text: 'Applied a custom software development methodology between CRISP-DM, Scrum and Kanban.' },
            ],
          },
        ],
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
        bullets: [
          {
            text: 'A model that detects, processes and responds to emotions, using the Deepface framework together with ALMA. With a webcam it can interpret emotions, who it has seen and how all of it affects its temperament.',
          },
          { text: 'Integration with Pilar, a Unity project.' },
          { text: 'Knowledge graphs in Neo4j to store the emotions.' },
          { text: "A Streamlit dashboard to see Pilar's emotions in real time or from a video." },
          { text: 'A Rasa chatbot to talk to Pilar, integrated into Telegram and into the Streamlit dashboard.' },
        ],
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
        lines: [
          {
            lead: 'Coursera: ',
            label: 'Containerized Applications on AWS',
            href: 'https://www.coursera.org/learn/containerized-applications-on-aws',
          },
          {
            lead: 'DataCamp: ',
            label: 'Big Data Fundamentals with PySpark',
            href: 'https://www.datacamp.com/courses/big-data-fundamentals-with-pyspark',
          },
        ],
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
