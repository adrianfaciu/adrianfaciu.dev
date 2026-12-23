import { visit } from 'unist-util-visit';

/** Replaces `gist:<id>` inline code with the gist's HTML, fetched at build time. */
export default function remarkGist({ username }) {
  return async (tree) => {
    const nodes = [];
    visit(tree, 'inlineCode', (node) => {
      if (node.value.startsWith('gist:')) nodes.push(node);
    });

    await Promise.all(
      nodes.map(async (node) => {
        const id = node.value.slice('gist:'.length);
        const response = await fetch(
          `https://gist.github.com/${username}/${id}.json`
        );
        if (!response.ok) {
          throw new Error(`Could not load gist ${id}: HTTP ${response.status}`);
        }
        const { div } = await response.json();
        node.type = 'html';
        // The ids come from file names, which can repeat between gists
        node.value = div.trim().replaceAll(' id="', ` id="gist-${id}-`);
      })
    );
  };
}
