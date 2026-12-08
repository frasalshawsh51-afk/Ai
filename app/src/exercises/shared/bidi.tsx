import type { ReactNode } from 'react';

/** `code` runs, and runs of Latin words such as «Claude Code», «@AGENTS.md» or «claude --permission-mode default». */
const LTR_RUN = /(`[^`\n]+`|@?[A-Za-z][A-Za-z0-9._\-/@+]*(?: -{0,2}[A-Za-z][A-Za-z0-9._\-/@+]*)*)/g;

/**
 * Isolate left-to-right runs inside Arabic lines so file names, commands and
 * English words keep their order (CONTENT_GUIDELINES.md §9). The text itself
 * is unchanged: copying it gives exactly the same characters.
 */
export function isolateLtr(text: string, className?: string): ReactNode[] {
  return text.split(LTR_RUN).map((part, index) =>
    index % 2 === 1 ? (
      <bdi key={index} dir="ltr" className={className}>
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}
