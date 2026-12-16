/**
 * Addresses inside the site, as the router writes them.
 *
 * A role's page ends in a slash because the build writes it as a folder with
 * an index.html (see vite.config.ts): "/portfolio/cib/" is the address the
 * host serves directly, and the one the page declares as canonical. A link
 * without the slash would work only through a redirect.
 */

export const HOME_PATH = '/'

export const rolePath = (slug: string) => `/${slug}/`

/** The same page, whether or not its address was typed with the final slash. */
export const samePage = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '')
