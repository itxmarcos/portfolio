/**
 * The tools named in the CV that have a real logo under a licence that allows
 * redistribution. The files live in public/assets/icons and were written by
 * the icon resolver of taste-skill, which records each source and licence in
 * public/assets/icons/icons-credits.json.
 *
 * A tool without such a logo (Opik, for one) is simply not listed here and
 * stays as text on the page: a hand-drawn look-alike of a trademark is worse
 * than no picture.
 */

export interface Tool {
  name: string
  file: string
  /** Width divided by height of the drawing, so the page can reserve its space. */
  ratio: number
}

export const tools = {
  python: { name: 'Python', file: 'python.svg', ratio: 256 / 255 },
  java: { name: 'Java', file: 'java.svg', ratio: 256 / 346 },
  kubernetes: { name: 'Kubernetes', file: 'kubernetes.svg', ratio: 256 / 249 },
  helm: { name: 'Helm', file: 'helm.svg', ratio: 256 / 297 },
  argo: { name: 'Argo CD', file: 'argo.svg', ratio: 256 / 327 },
  jenkins: { name: 'Jenkins', file: 'jenkins.svg', ratio: 256 / 417 },
  fireworks: { name: 'Fireworks', file: 'fireworks-ai.svg', ratio: 256 / 127 },
  launchdarkly: { name: 'LaunchDarkly', file: 'launchdarkly-icon.svg', ratio: 1 },
  aws: { name: 'AWS', file: 'aws.svg', ratio: 256 / 153 },
  opentelemetry: { name: 'OpenTelemetry', file: 'opentelemetry.svg', ratio: 1 },
  camunda: { name: 'Camunda', file: 'camunda.svg', ratio: 1 },
  spark: { name: 'Apache Spark', file: 'apache-spark.svg', ratio: 512 / 266 },
  opensearch: { name: 'OpenSearch', file: 'opensearch.svg', ratio: 1 },
} satisfies Record<string, Tool>

export type ToolId = keyof typeof tools

/** Tags on a role that name one of the tools above, by the tag's own wording. */
export const tagTools: Record<string, ToolId> = {
  Kubernetes: 'kubernetes',
  Fireworks: 'fireworks',
  LaunchDarkly: 'launchdarkly',
  OpenTelemetry: 'opentelemetry',
  OpenSearch: 'opensearch',
  'Camunda BPMN': 'camunda',
  Python: 'python',
}
