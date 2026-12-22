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
- Images go in `public/posts`, referenced as `/posts/name.png`.

## Dependencies

`package.json` overrides `css-what` and `domutils`, because Astro's `svgo` still pulls in versions with known vulnerabilities. Remove each override once `npm audit` is clean without it.
