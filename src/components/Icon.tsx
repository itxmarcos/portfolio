import { siGithub } from 'simple-icons'

interface IconProps {
  size?: number
}

/** GitHub mark, from the CC0 simple-icons set. */
export function GitHubIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={siGithub.path} />
    </svg>
  )
}

/** A plain "in" glyph drawn from basic shapes, in the same stroke style as the other icons. */
export function LinkedInIcon({ size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="8" y1="11" x2="8" y2="16.5" />
      <line x1="8" y1="7.6" x2="8" y2="7.7" />
      <path d="M12 16.5V11m0 2.6c0-1.6 1-2.6 2.3-2.6s2.2 1 2.2 2.6v2.9" />
    </svg>
  )
}
