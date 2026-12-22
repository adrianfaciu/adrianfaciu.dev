# TODO

## Accessibility

- [ ] Raise text contrast on white to at least 4.5:1. Links (`#5d93ff`) are at 2.96:1 and categories (`#f7a046`) at 2.09:1.
- [ ] Use a single `<h1>` per post. These use `#` for sections: `Typed-fake-REST-APIs`, `aggrid-angular-directives`, `template-literal-types`.
- [ ] Add alt text to the images that have none (`testing-ngrx`, `angular-toast-service`, `aggrid-angular-directives`).
- [ ] Do a keyboard and screen reader pass.

## Dark mode

- [ ] Move the SCSS colors to CSS custom properties. Best done together with the contrast fixes.
- [ ] Add a dark palette with `prefers-color-scheme`, and decide if a manual toggle is needed.
- [ ] Add dark styles for Prism code blocks and embedded gists.

## SEO

- [ ] Submit `sitemap.xml` in Google Search Console and check which queries bring visitors.
- [ ] Add a social preview image per post, instead of the profile photo.
- [ ] Rewrite the post descriptions that only repeat the introduction.
- [ ] Add an updated date to posts, and use it in the structured data and sitemap.
- [ ] Merge tags that only have one post.
- [ ] Link related posts to each other, starting with the NgRx ones.

## Images

- [ ] Replace the broken Dropbox GIF in `aggrid-angular-directives`.
- [ ] Self-host the six Medium screenshots in `testing-ngrx`, or turn them into code blocks. Medium blocks automated downloads.
