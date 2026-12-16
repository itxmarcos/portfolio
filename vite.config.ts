import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { experiences, profile } from './src/data/profile.ts'

// The site is served from https://itxmarcos.github.io/portfolio/
const BASE = '/portfolio/'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Replaces one value in the page's <head>. It throws when the pattern is not
 * there, so a page can never ship with another page's title or address
 * because index.html was reworded.
 */
function replaceOnce(html: string, pattern: RegExp, value: string, what: string) {
  if (!pattern.test(html)) throw new Error(`static-routes: index.html has no ${what} to replace`)
  return html.replace(pattern, (_match, before: string, after: string) => `${before}${escapeHtml(value)}${after}`)
}

const metaContent = (attribute: 'name' | 'property', key: string) =>
  new RegExp(`(<meta\\s+${attribute}="${key}"\\s+content=")[^"]*(")`)

/**
 * GitHub Pages only serves files that exist. After the build, copy the app
 * shell into one folder per route so deep links answer 200 instead of 404,
 * and into 404.html so unknown paths still boot the app.
 *
 * Each role's copy says who it is: its own title, description, canonical
 * address and link-preview text. A link to "/portfolio/cib/" shared in a chat
 * then previews as that role, not as the home page.
 */
function staticRoutes(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const shellPath = resolve(outDir, 'index.html')
      const shell = await readFile(shellPath, 'utf8')

      for (const experience of experiences) {
        // The same address src/routes.ts links to: the folder, with its final slash.
        const url = `${profile.siteUrl}${experience.slug}/`
        const title = `${experience.title} | ${profile.name}`

        let html = shell
        html = replaceOnce(html, /(<title>)[^<]*(<\/title>)/, title, 'title')
        html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, url, 'canonical link')
        html = replaceOnce(html, metaContent('name', 'description'), experience.summary, 'description')
        html = replaceOnce(html, metaContent('property', 'og:title'), title, 'og:title')
        html = replaceOnce(html, metaContent('property', 'og:description'), experience.summary, 'og:description')
        html = replaceOnce(html, metaContent('property', 'og:url'), url, 'og:url')

        await mkdir(resolve(outDir, experience.slug), { recursive: true })
        await writeFile(resolve(outDir, experience.slug, 'index.html'), html)
      }

      // An address that matches no page: the app shows its own "not found",
      // and search engines are told not to keep it.
      const notFound = shell.replace('<meta charset="utf-8" />', '<meta charset="utf-8" />\n    <meta name="robots" content="noindex" />')
      if (notFound === shell) throw new Error('static-routes: index.html has no charset meta to anchor on')
      await writeFile(resolve(outDir, '404.html'), notFound)
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [react(), staticRoutes()],
})
