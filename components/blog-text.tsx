import { Fragment, type ReactNode } from 'react';

// Renders the tiny inline syntax used in lib/blog-content.ts:
// [link text](/path) and **bold**. Internal links stay on the site; external
// links open in a new tab.
export function BlogText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1]) {
      const external = /^https?:\/\//.test(match[2]);
      parts.push(<a key={index} href={match[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{match[1]}</a>);
    } else {
      parts.push(<strong key={index}>{match[3]}</strong>);
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
}

// Plain text for structured data (FAQ answers, descriptions).
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
