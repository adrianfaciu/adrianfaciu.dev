# adrianfaciu.dev

Personal blog, built with [Astro](https://astro.build). The design comes from the [Lumen starter](https://github.com/alxshelepenok/gatsby-starter-lumen).

Netlify deploys master to [adrianfaciu.dev](https://adrianfaciu.dev/) and the next branch to [next.adrianfaciu.dev](https://next.adrianfaciu.dev/).

## Commands

- `npm run dev`: local server
- `npm run build`: production build, in `dist/`
- `npm run preview`: serve the production build
- `npm run check`: type check

## Writing

- Posts are Markdown files in `content/posts`, other pages are in `content/pages`. The fields they need are defined in `src/content.config.ts`.
- `draft: true` keeps a post out of all lists and search engines, but it can still be opened by its URL.
- `` `gist:<id>` `` embeds a GitHub gist. It is fetched at build time.
- `outdated: true` shows a notice that the post may be out of date.
- `aiWritten: true` hides the note below a post that says its text is written by hand.
- Images go in `public/posts` as WebP, referenced as `/posts/name.webp`.
- Talks are listed in the frontmatter of `content/pages/talks.md`. The optional `cover` is the first slide, saved in `src/assets/talks`.

## Theming

- All colors are tokens in `src/styles/_tokens.scss`, each with its light and dark value: `--color-text: light-dark(#222, #e4e8ed)`. Use them as `var(--color-text)`, never a color directly.
- The theme follows the OS setting, unless the reader picks one in the `ThemeSwitcher`. That is kept in `localStorage` and set as `data-theme` on `<html>`.

## Dependencies

`package.json` overrides `css-what` and `domutils`, because Astro's `svgo` still pulls in versions with known vulnerabilities. Remove each override once `npm audit` is clean without it.
