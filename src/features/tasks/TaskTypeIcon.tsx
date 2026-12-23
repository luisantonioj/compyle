import type { ReactNode } from 'react';

const line = (children: ReactNode, size: number) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

// Built-in types are stored as emoji, so existing tasks keep working. Only the drawing changes.
const BUILT_IN: Record<string, ReactNode> = {
  '📌': <path d="M6 2h4M6.5 2v4L4.5 9h7l-2-3V2M8 9v5" />,
  '❗': <><circle cx="8" cy="8" r="6" /><path d="M8 5v3.5M8 11v.01" /></>,
  '🔔': <path d="M4 14V2.5h8L10 5.5l2 3H4" />,
  '⭐': <path d="m8 2 1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z" />,
};

/** A line icon for built-in types, or the emoji someone chose for their own type. */
export function TaskTypeIcon({ emoji, size = 16 }: { emoji?: string; size?: number }) {
  if (!emoji) return null;
  return <span className="task-type-icon" aria-hidden="true">{BUILT_IN[emoji] ? line(BUILT_IN[emoji], size) : emoji}</span>;
}
