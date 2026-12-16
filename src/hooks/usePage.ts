import { useEffect } from 'react'
import { profile } from '../data/profile'

/**
 * Keeps the document's title and canonical address in step with the page
 * being shown.
 *
 * Each generated page already carries its own values (vite.config.ts writes
 * them into its HTML); this keeps them right after moving between pages
 * without a reload. A page with no address of its own (the 404) passes no
 * path and leaves the canonical link alone.
 */
export function usePage(title: string, path?: string) {
  useEffect(() => {
    document.title = title
    if (path === undefined) return

    const url = `${profile.siteUrl}${path.replace(/^\//, '')}`
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
  }, [title, path])
}
