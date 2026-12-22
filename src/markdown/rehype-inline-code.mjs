import { visit } from 'unist-util-visit';

/** Adds the class the Prism theme needs in order to style inline code. */
export default function rehypeInlineCode() {
  return (tree) => {
    visit(tree, { tagName: 'code' }, (node, _index, parent) => {
      if (parent?.tagName !== 'pre') {
        node.properties.className = ['language-text'];
      }
    });
  };
}
