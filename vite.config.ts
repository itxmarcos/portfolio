import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { experiences, profile } from './src/data/profile.ts'

// The site is served from https://itxmarcos.github.io/portfolio/
const BASE = '/portfolio/'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * GitHub Pages only serves files that exist. After the build, copy the app
 * shell into one folder per route so deep links answer 200 instead of 404,
 * and into 404.html so unknown paths still boot the app.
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
        const url = `${profile.siteUrl}${experience.slug}/`
        const html = shell
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(experience.title)} | ${profile.name}</title>`)
          .replace(`rel="canonical" href="${profile.siteUrl}"`, `rel="canonical" href="${url}"`)
          .replace(`property="og:url" content="${profile.siteUrl}"`, `property="og:url" content="${url}"`)
        await mkdir(resolve(outDir, experience.slug), { recursive: true })
        await writeFile(resolve(outDir, experience.slug, 'index.html'), html)
      }

      await copyFile(shellPath, resolve(outDir, '404.html'))
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [react(), staticRoutes()],
})
