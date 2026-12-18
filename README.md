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

## Diagrams

The system diagrams are data in [`src/data/diagrams.ts`](src/data/diagrams.ts), drawn by [`src/components/Diagram.tsx`](src/components/Diagram.tsx). A role shows one through its `visuals` field in `profile.ts`. Every label must come from the CV: a diagram reads as a fact, so an invented box is an invented fact.

## Pictures and links

A section of a role can show `pictures` (files in `public/assets/figures/`, each in two widths: one for the page and one that opens on its own) and `bookmarks` (pages elsewhere on the subject). Both are fields in `profile.ts`. Before adding a picture, save it as WebP without metadata, since a photo can carry the place it was taken: `cwebp -q 80 -metadata none -resize 820 0 photo.png -o photo-820.webp`.

A section can also list `projects`: each one is a row that opens to show the work done in it. A line of a card under "Education and More" can link to a page, such as a course's.

A card under "Education and More" can carry a button to one of those sections: its `more` field names the role's slug and the section's id.

## Icons

Tool logos live in `public/assets/icons/`, with the source and licence of each one in `icons-credits.json`. To add one, use the icon resolver that ships with [taste-skill](https://github.com/Leonxlnx/taste-skill) (`scripts/icons.mjs fetch <name> --out assets/icons`, run from `public/`), then list it in [`src/data/tools.ts`](src/data/tools.ts). A tool with no logo under a licence that allows redistribution stays as text.

## Structure

- `src/data/profile.ts`: content
- `src/data/diagrams.ts`, `src/data/tools.ts`: the diagrams and the tool logos
- `src/theme/`: light and dark theme (`getInitialTheme.ts` decides which one a visitor sees first)
- `src/components/`, `src/pages/`: React components
- `src/styles/`: `tokens.css` holds every colour, radius, shadow and motion timing; the other files only use those variables. `motion.css` holds the rules for press feedback and reduced motion
- `public/assets/diagrams/`: the diagram kit, copied unmodified
- `public/assets/figures/`: photos, the thesis poster and the first pages of the papers
- `vite.config.ts`: build setup, including the per-route HTML files

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.

## Credits

The layout and visual style are modelled on [marcossaade.github.io](https://marcossaade.github.io) by Marcos Saade. The code and text in this repository were written independently and share nothing with that site's source.

Diagram kit: `public/assets/diagrams/` comes from [taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx (MIT; licence in that folder).

Icons: [Lucide](https://lucide.dev) (ISC), [Simple Icons](https://simpleicons.org) (CC0), [SVG Logos](https://github.com/gilbarbara/logos) by Gil Barbara (CC0). Product names and logos are trademarks of their owners. Typeface: [Manrope](https://github.com/sharanda/manrope) (OFL).

Paper: `public/assets/figures/paper-appsci-bench-*.webp` is the first page of [AppSci-Bench](https://arxiv.org/abs/2611.25360) by Srivastava et al., under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed: the authors' e-mail addresses are blanked out
