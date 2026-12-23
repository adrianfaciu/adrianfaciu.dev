import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import pxtorem from 'postcss-pxtorem';
import remarkGist from './src/markdown/remark-gist.mjs';
import rehypeAnchors from './src/markdown/rehype-anchors.mjs';
import rehypeFocusableCode from './src/markdown/rehype-focusable-code.mjs';
import rehypeInlineCode from './src/markdown/rehype-inline-code.mjs';

export default defineConfig({
  site: 'https://adrianfaciu.dev',
  trailingSlash: 'always',
  prefetch: { prefetchAll: true },
  scopedStyleStrategy: 'where',
  markdown: {
    syntaxHighlight: 'prism',
    processor: unified({
      remarkPlugins: [[remarkGist, { username: 'adrianfaciu' }]],
      rehypePlugins: [rehypeAnchors, rehypeInlineCode, rehypeFocusableCode],
    }),
  },
  vite: {
    css: {
      postcss: {
        // Lets styles be written in px while still scaling with the reader's font size
        plugins: [
          pxtorem({
            rootValue: 16,
            propList: [
              'font-size',
              'line-height',
              'letter-spacing',
              'margin*',
              'padding*',
              'border-radius',
              'width',
              'max-width',
            ],
          }),
        ],
      },
    },
  },
});
