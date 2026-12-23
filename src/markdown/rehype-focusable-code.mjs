import { visit } from 'unist-util-visit';

/** Makes code blocks focusable, so wide ones can be scrolled with the keyboard. */
export default function rehypeFocusableCode() {
  return (tree) => {
    visit(tree, { tagName: 'pre' }, (node) => {
      node.properties.tabIndex = 0;
    });
  };
}
