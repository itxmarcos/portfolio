/**
 * System diagrams, as data. Each spec is drawn by the diagram kit in
 * public/assets/diagrams (see src/components/Diagram.tsx).
 *
 * Every label comes from the CV. Nothing here may claim a component, a number
 * or a connection that src/data/profile.ts does not state: a diagram reads as
 * a fact, so an invented box is an invented fact.
 *
 * Keep this file free of browser APIs: profile.ts imports its ids and
 * vite.config.ts imports profile.ts at build time.
 *
 * Icons name files in public/assets/icons. To add one, fetch it with the
 * resolver the kit ships with (README, "Icons") so its licence is recorded.
 */

export type DiagramId = 'slm-garden' | 'smarter' | 'smarter-card' | 'delivery'

interface DiagramNode {
  label: string
  /** A file in public/assets/icons: "kubernetes", "ui:server", "logos:fireworks-ai". */
  icon?: string
  /** Second line under the label. */
  sub?: string
  /** On a phone a node shrinks to an icon tile; this keeps its name under the tile. */
  cap?: boolean
  /** "card" keeps the second line at every size; the kit otherwise drops it on a low plate. */
  kind?: 'core' | 'tile' | 'card'
}

interface PlacedNode extends DiagramNode {
  id: string
  /** Position as fractions of the drawing, [x, y]. */
  at: [number, number]
  /** Position when the drawing is narrow and tall. */
  atCompact?: [number, number]
}

interface DiagramBase {
  /** Read by screen readers in place of the drawing. Say what connects to what. */
  alt: string
  /** The nodes sit in a single row, which needs a low plate instead of a tall one. */
  row?: boolean
}

/** Several inputs into one core, and out to several destinations. */
interface BowtieSpec extends DiagramBase {
  layout: 'bowtie'
  sources: DiagramNode[]
  core: DiagramNode
  targets: DiagramNode[]
}

/** Nodes placed by hand, joined by the edges listed. */
interface FreeSpec extends DiagramBase {
  layout: 'free'
  nodes: PlacedNode[]
  edges: { from: string; to: string }[]
}

export type DiagramSpec = BowtieSpec | FreeSpec

export const diagrams: Record<DiagramId, DiagramSpec> = {
  /*
   * Uniphore. From the CV: a job-based architecture, Kubernetes workers that
   * run dozens of experiments concurrently, a sandbox for agentic tool calling
   * and code execution, automated deployment management on Fireworks, tenant
   * management with LaunchDarkly.
   */
  'slm-garden': {
    layout: 'bowtie',
    alt: 'Benchmark jobs, model deployments on Fireworks and tenants managed with LaunchDarkly go into SLM Garden, which runs sandboxed experiments in parallel on Kubernetes workers.',
    sources: [
      { label: 'Benchmark jobs', icon: 'ui:list-checks', sub: 'Job-based architecture', cap: true },
      { label: 'Fireworks', icon: 'logos:fireworks-ai', sub: 'Automated deployments', cap: true },
      { label: 'LaunchDarkly', icon: 'logos:launchdarkly-icon', sub: 'Tenant management', cap: true },
    ],
    core: { label: 'SLM Garden', icon: 'ui:sprout' },
    targets: [
      { label: 'Kubernetes worker', icon: 'kubernetes', sub: 'Sandboxed experiment', cap: true },
      { label: 'Kubernetes worker', icon: 'kubernetes', sub: 'Sandboxed experiment', cap: true },
      { label: 'Kubernetes worker', icon: 'kubernetes', sub: 'Sandboxed experiment', cap: true },
    ],
  },

  /*
   * CIB. From the CV: the RAG system, hybrid search in OpenSearch, the API and
   * the frontend.
   */
  smarter: {
    layout: 'free',
    alt: 'In smartER a question goes from the frontend through the API to the RAG system, which runs hybrid search in OpenSearch.',
    row: true,
    nodes: [
      { id: 'frontend', label: 'Frontend', icon: 'ui:monitor', at: [0.12, 0.5], atCompact: [0.5, 0.12] },
      { id: 'api', label: 'API', icon: 'ui:braces', at: [0.36, 0.5], atCompact: [0.5, 0.37] },
      { id: 'rag', label: 'RAG system', icon: 'ui:layers', kind: 'core', at: [0.6, 0.5], atCompact: [0.5, 0.62] },
      {
        id: 'search',
        label: 'OpenSearch',
        icon: 'opensearch',
        sub: 'Hybrid search',
        kind: 'card',
        at: [0.86, 0.5],
        atCompact: [0.5, 0.88],
      },
    ],
    edges: [
      { from: 'frontend', to: 'api' },
      { from: 'api', to: 'rag' },
      { from: 'rag', to: 'search' },
    ],
  },

  /* The same system, cut down to what fits the card on the home page. */
  'smarter-card': {
    layout: 'free',
    alt: 'smartER: frontend, API, RAG system and hybrid search in OpenSearch.',
    nodes: [
      { id: 'frontend', label: 'Frontend', icon: 'ui:monitor', kind: 'tile', cap: true, at: [0.13, 0.46] },
      { id: 'api', label: 'API', icon: 'ui:braces', kind: 'tile', cap: true, at: [0.37, 0.46] },
      { id: 'rag', label: 'RAG', icon: 'ui:layers', kind: 'core', at: [0.62, 0.46] },
      { id: 'search', label: 'OpenSearch', icon: 'opensearch', kind: 'tile', cap: true, at: [0.87, 0.46] },
    ],
    edges: [
      { from: 'frontend', to: 'api' },
      { from: 'api', to: 'rag' },
      { from: 'rag', to: 'search' },
    ],
  },

  /*
   * CIB. From the CV: Jenkins pipelines, Helm Charts and ArgoCD; deployed
   * across different environments and clients.
   */
  delivery: {
    layout: 'free',
    alt: 'Delivery at CIB: Jenkins pipelines, then Helm charts, then Argo CD, out to the environments of different clients.',
    nodes: [
      { id: 'jenkins', label: 'Jenkins', sub: 'Pipelines', icon: 'jenkins', at: [0.12, 0.5], atCompact: [0.5, 0.12] },
      { id: 'helm', label: 'Helm', sub: 'Charts', icon: 'helm', at: [0.36, 0.5], atCompact: [0.5, 0.37] },
      { id: 'argo', label: 'Argo CD', icon: 'argo', at: [0.59, 0.5], atCompact: [0.5, 0.62] },
      {
        id: 'environments',
        label: 'Environments',
        sub: 'Different clients',
        icon: 'ui:server',
        at: [0.85, 0.5],
        atCompact: [0.5, 0.88],
      },
    ],
    edges: [
      { from: 'jenkins', to: 'helm' },
      { from: 'helm', to: 'argo' },
      { from: 'argo', to: 'environments' },
    ],
  },
}
