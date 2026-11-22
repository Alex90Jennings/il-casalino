import { Fragment, type ReactNode } from "react";

export const RICH_LINK = "underline underline-offset-4 decoration-stone-light hover:text-charcoal transition-colors";

// Renders a translated string, turning its {{tokens}} into the given nodes
// (usually links). Kept out of the translations so the copy stays plain,
// reviewable text.
export function rich(text: string, nodes: Record<string, ReactNode>): ReactNode {
  return text.split(/(\{\{\w+\}\})/).map((part, i) => {
    const token = part.match(/^\{\{(\w+)\}\}$/)?.[1];
    return <Fragment key={i}>{token && token in nodes ? nodes[token] : part}</Fragment>;
  });
}
