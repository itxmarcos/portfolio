# Marcos Caballero — Portfolio

Personal site of Marcos Caballero, Machine Learning Engineer.

Live at https://itxmarcos.github.io/portfolio/

## Develop

Requires Node 22.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

## Editing the content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): the introduction, skills, each role and its detail page, education, certifications and languages. Adding a role to `experiences` creates its card and its page; the build generates one folder per role so direct links work on GitHub Pages.

## Structure

- `src/data/profile.ts`: content
- `src/theme/`: light and dark theme (`getInitialTheme.ts` decides which one a visitor sees first)
- `src/components/`, `src/pages/`: React components
- `src/styles/`: `tokens.css` holds every colour, radius and shadow; the other files only use those variables
- `vite.config.ts`: build setup, including the per-route HTML files

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.

## Credits

The layout and visual style are modelled on [marcossaade.github.io](https://marcossaade.github.io) by Marcos Saade. The code, text and illustrations in this repository were written independently and share nothing with that site's source.

Icons: [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0). Typeface: [Manrope](https://github.com/sharanda/manrope) (OFL).
