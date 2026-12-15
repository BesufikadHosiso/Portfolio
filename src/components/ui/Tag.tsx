import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex rounded-full border border-border bg-surface-muted px-3 py-1 font-mono text-xs text-text-secondary">
      {children}
    </span>
  );
}
